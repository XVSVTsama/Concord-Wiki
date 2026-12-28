---
description: "Concord 配置配方：用 compose 将来源配置、脚本与 JSON Pointer 补丁组合成最终 profile。"
---

# 配置配方

配置配方（`compose`）以一份来源配置（例如订阅文件）为来源，依次经过可选脚本和补丁，生成交给核心的 profile。

只含 `compose` 一个顶层键的 YAML 文件称为配方。配方生成 profile 时不会覆盖它所读取的来源文件。

## 文件结构

`compose` 必须是配方文件唯一的顶层键；在同一文件里把 `compose` 与其他键写在一起会被拒绝。配方中的相对路径都从配方文件所在目录读取；通过控制连接传入的配方则从主目录读取相对路径。

## source

来源配置及其允许设置的范围。权限在脚本（如有）输出之后统一应用一次；未配置脚本时直接应用于来源配置。

```{.yaml linenums="1"}
compose:
  source:
    path: subscription.yaml   # 来源配置文件路径
    inbounds: true            # 默认值
    system: true              # 默认值
```

### source.path

必填，来源配置文件路径。0 字节（空文件）的来源会导致配方失败。

### source.inbounds

默认 `true`。设为 `false` 时，关闭脚本输出（无脚本时为来源）中会接受连接的入口：`listeners` 与 `tunnels` 置为空列表，`ss-config` 与 `vmess-config` 置为空字符串，`tuic-server` 置为 `{"enable": false}`（仅在写有该键时），并删除 `mesh.tailscale.inbound`。`port`、`socks-port`、`mixed-port`、`redir-port`、`tproxy-port`、`dns.listen` 与 `external-controller` 保持原值。补丁在其后应用，写入的值不受这一限制。

### source.system

默认 `true`。设为 `false` 时，`iptables` 置为 `{"enable": false}`，`ntp.write-to-system` 置为 `false`，并删除 `tls.custom-certificates` 与 `tls.custom-certifactes`；`tls` 段因此为空映射时连同该段一并移除。补丁在其后应用，写入的值同样保留。

## script

可选，指向一段在来源上运行的脚本。

```{.yaml linenums="1"}
compose:
  script: rename.js
```

脚本在来源权限应用之前运行。`main(config)` 收到来源原始内容转换成的 JSON：`rules` 是字符串列表；未写或为 `null` 的 `proxies`、`proxy-groups`、`rules` 补为空列表，`proxy-providers`、`rule-providers`、`dns`、`tun`、`sniffer`、`ntp`、`hosts`、`profile` 补为空映射，其余配置段不自动补齐。返回值是新的 profile；返回空值则沿用来源。脚本只有 `console`，不能访问文件或网络。脚本输出之后统一应用一次 `source` 中的 `inbounds` 与 `system` 权限。

## providers

可选，目录路径。

```{.yaml linenums="1"}
compose:
  providers: providers/example
```

设为某个目录后，来源中每个从 URL 或文件读取的代理集合与规则集合都会在该目录下获得自己的文件，来源不能自行决定核心把文件写到哪里。

## patch

补丁条目列表，按顺序应用。每个条目用 JSON Pointer（RFC 6901）指定位置：例如 `/dns/nameserver-policy/+.lan`，键里的 `/` 写作 `~1`、`~` 写作 `~0`，列表第一项写作 `/proxies/0`。空指针表示整个 profile，只有 `replace` 与 `merge` 接受。列表下标必须是不带前导零的数字，且指向已经存在的项；RFC 6902 中表示列表末尾的 `-` 不被接受；追加用 `append`。

```{.yaml linenums="1"}
compose:
  patch:
    - { op: replace, path: /mode, value: rule }
    - { op: merge, path: /dns, value: { ipv6: false } }
    - { op: prepend, path: /rules, value: ["DOMAIN-SUFFIX,example.com,DIRECT"] }
```

| `op` | 作用 |
|---|---|
| `replace` | 设置该值，并创建路径上缺失的映射 |
| `merge` | 取一个映射并按 RFC 7386 合并：`null` 删除键，映射继续合并，其他值直接替换（包括出站引用） |
| `fill` | 取该路径在核心默认表中的默认值，仅在位置缺失时写入；已有值（含显式 `null`）保持不变。不接受 `value`。路径不在默认表中时报错（先检查路径是否有默认值，与该位置是否已有值无关）；根指针 `""` 仍只接受 `replace` 与 `merge` |
| `delete` | 删除该值；位置不存在时不做任何事 |
| `prepend`、`append` | 把 `value` 中的项加到列表开头或末尾 |

`compose.inbounds` 报告脚本之后被 `source.inbounds: false` 抑制的入站数量；补丁替换或删除相应设置（含其父级）会把对应项从计数中移除，向列表追加项不影响计数。`host-effects: false` 的关闭项单独记入 `hostEffects`。

每个条目可以带 `if` 条件，按在此之前的条目处理后的文档求值：

```yaml
    - op: replace
      path: /dns
      value: { enable: true, enhanced-mode: fake-ip, nameserver: [223.5.5.5, "system://"] }
      if: { path: /dns/enable, is-not: true }
```

`if` 由 `path` 与 `is` 或 `is-not` 之一组成；不存在的位置按 `null` 判断，且不支持组合条件。补丁写入的出站引用按书写形式读取。

### 出站引用

补丁写入的规则或字段可以用候选列表引用出站，引用在整个补丁运行完后统一解析：

```yaml
    - op: prepend
      path: /rules
      value:
        - { rule: "DOMAIN-SUFFIX,video.example", outbound: [Streaming, Proxy], otherwise: match }
    - op: replace
      path: /mesh/tailscale/dialer-proxy
      value: { outbound: [Relay] }
```

`outbound` 按顺序取 profile 最终定义的第一个可用节点、策略组或内置出站；开启 Tailscale 时 `TAILSCALE` 也算可用。`otherwise` 指定候选都不存在时使用的出站：`match` 取来源最后一条 `MATCH` 规则的目标（来源没有 `MATCH` 时取 `DIRECT`）；未写 `otherwise` 时，该规则或字段会被丢弃。引用只能作为键的值或 `/rules` 中的条目出现，不能写进其他列表。只有补丁条目写入的值会被当作引用；来源或脚本输出中形状相同的映射只是普通值。引用可以合并或继续改写其下方路径（例如 `/rules/0/outbound/0`）。每处理完一个条目，被编辑位置在整体上构成引用，就会按引用处理：带 `rule` 与非空 `outbound` 的 `/rules` 条目，或带非空 `outbound` 的键值；留下 `otherwise` 却没有 `outbound`，或 `/rules` 条目只有 `outbound` 没有 `rule`，都会在该条目处报错。

## host-effects

默认 `true`。设为 `false` 时，无论来源、脚本还是补丁怎样设置，profile 都会关闭 TUN、外部控制器、`listeners`、`tunnels`、`ss-config`、`vmess-config`、`tuic-server`、Tailscale 入站、`iptables`、`ntp.write-to-system` 与 `dns.listen`。普通代理端口仍然保留，`tls` 信任的证书也仍然有效（`source.system: false` 会丢弃来源自带的证书）。

## 配置来源

`-c` 指向配方文件时，核心运行它生成的 profile；`--compose <file>` 把文件中的配方字段覆盖到 `-c` 指定的配方上，`-c` 指向普通 profile 时，该 profile 作为来源。`-t -c <recipe>` 只检查配方生成的 profile，加 `--document` 时同时输出生成的 profile 与 `digest`。

宿主用 `config.apply` 设置整份配方，用 `config.compose` 修改其中一部分：给出的字段覆盖当前值，`patch` 整体替换列表。这样设置的配方优先于文件与 `--compose`，在 SIGHUP 重新读取时继续生效；配方关闭的设置与丢弃的引用不会保留到下一次应用。`profile.preview` 显示配方生成的结果而不应用，并给出与 `config.apply` 一致的 `digest`；`document: true` 时还以 YAML 按合成顺序返回 profile（`rules` 排在最后）。

配方生成不出内容或 profile 无法加载时，错误会指明出错的步骤与位置；重载时当前运行配置不变，启动时核心使用内置默认配置，之后可由控制器替换。
