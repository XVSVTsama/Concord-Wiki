---
description: "Concord DNS 配置：上游服务器、fake-ip、hosts、nameserver-policy 与解析流程。"
---

# DNS

```{.yaml linenums="1"}
dns:
  enable: true
  cache-algorithm: arc
  cache-max-size: 0
  prefer-h3: false
  use-hosts: true
  use-system-hosts: true
  append-system: false
  respect-rules: false
  listen: 0.0.0.0:1053
  listen-routing-mark: 0
  ipv6: false
  ipv6-timeout: 100
  default-nameserver:
    - 223.5.5.5
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # fake-ip-range6: fdfe:dcba:9876::1/64
  fake-ip-filter-mode: blacklist
  fake-ip-filter:
    - '*.lan'
  fake-ip-ttl: 1
  nameserver-policy:
    '+.arpa': '10.0.0.1'
    'geosite:cn':
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
    'rule-set:cn':
      - https://doh.pub/dns-query
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  fallback:
    - tls://8.8.4.4
    - tls://1.1.1.1
  proxy-server-nameserver:
    - https://doh.pub/dns-query
  proxy-server-nameserver-policy:
    'www.yournode.com': '114.114.114.114'
  direct-nameserver:
    - system
  direct-nameserver-follow-policy: false
  fallback-filter:
    geoip: true
    geoip-code: CN
    geosite:
      - gfw
    ipcidr:
      - 240.0.0.0/4
      - 0.0.0.0/32
      - 127.0.0.1/32
      - 100.64.0.0/10
    domain:
      - '+.google.com'
      - '+.facebook.com'
      - '+.youtube.com'
  fallback-lazy-query: false
```

服务器列表的书写方式见 [DNS 类型](./type.md)，解析流程见 [解析流程](./diagram.md)。

## enable

是否启用内置 DNS。默认关闭，此时使用系统 DNS 解析；启用后 `nameserver`（含 `append-system` 追加的 `system://`）不能为空。

启用后，`listen` 地址（非空时）、TUN 中目标命中 `tun.dns-hijack` 的查询与 `dns` 类型出站发出的查询进入同一条处理链。关闭时不监听，后两者仍会应答，但只使用系统 DNS 与 `hosts`，不启用 fake-ip、redir-host、`nameserver-policy` 与 `fallback`。

## cache-algorithm

可选的缓存淘汰算法如下：

- `lru`：Least Recently Used，默认值；未填写或填写其他值时均按 `lru` 处理。
- `arc`：Adaptive Replacement Cache，只有写成小写 `arc` 时才会选用。

## cache-max-size

DNS 缓存容量，按条目数计算。默认 `0` 时使用内置容量 4096；填写正数时按该值设置。

## prefer-h3

对 `https://` 上游启用 HTTP/3 优先：首次查询会同时尝试 HTTP/3 与 HTTP/2，并采用先得到回答的协议处理后续查询，失败或超时后重新探测。默认关闭。

## listen

DNS 服务的监听地址，会同时开启 UDP 与 TCP，格式为 `地址:端口`。默认空，不监听。

## listen-routing-mark

设置 DNS 监听套接字的 routing mark，默认 `0` 表示不设置。

## ipv6

是否向上游解析并返回 AAAA 记录，默认关闭。要实际生效还要求顶层 `ipv6` 为 `true`；顶层 `ipv6` 默认为 `true`。

DNS 查询链中两者任一为 `false` 时，发往上游的 AAAA 查询返回空应答；`hosts` 中直接配置的应答不受影响，SVCB/HTTPS 应答会剥除 IPv6 hints。内部解析只受顶层 `ipv6` 影响。

## ipv6-timeout

同时查询 A 与 AAAA 时，A 结果返回后继续等待 AAAA 结果的时间上限，单位毫秒，默认 `100`；填 `0` 时按 100 毫秒处理。

## enhanced-mode

增强模式可取 `normal`、`fake-ip` 或 `redir-host`，默认 `redir-host`；仅在 `dns.enable: true` 时生效。

- `normal`：直接返回上游解析结果，不保存 IP 与域名的对应关系。
- `redir-host`：返回真实 IP 并记录对应关系，后续连接可以从 IP 还原域名。映射只记录全局单播 IP；由 `hosts` 直接应答的 IP 不受此限制。
- `fake-ip`：从 `fake-ip-range`（及 `fake-ip-range6`）分配地址并记录映射，连接时根据该地址还原域名。A/AAAA 查询从对应地址池分配 fake-ip，没有对应地址池或分配失败时返回空应答；SVCB/HTTPS 查询直接返回空应答，不转发给上游，其他记录类型继续真实的上游查询。被 `fake-ip-filter` 过滤、走真实查询的域名，其 SVCB/HTTPS 应答会剥除全部 IP hints。

## fake-ip-range

fake-ip 模式使用的 IPv4 地址段，必须是 IPv4 CIDR，默认 `198.18.0.1/16`。

## fake-ip-range6

fake-ip 模式使用的 IPv6 地址段，必须是 IPv6 CIDR，默认空。顶层 `ipv6` 为 `false` 时不会读取本项；分配 IPv6 fake-ip 还需要 `dns.ipv6: true`。

fake-ip 模式下两个地址段不能同时为空；当 `fake-ip-range6` 被顶层 `ipv6` 关闭时按空值计算。

## fake-ip-filter

fake-ip 过滤列表，默认包含 `dns.msftncsi.com`、`www.msftncsi.com`、`www.msftconnecttest.com`。

`blacklist` 与 `whitelist` 模式下支持域名通配：`*.example.com` 匹配一级子域名，`+.example.com` 匹配域名本身及所有子域名，`.example.com` 匹配所有子域名，`*` 也可以放在中间一级，例如 `test.*.example.com`。

还可以引用域名集合 `geosite:<集合名>` 与 `rule-set:<规则集名>`，名称可用逗号分隔多个。

## fake-ip-filter-mode

过滤模式可取 `blacklist`、`whitelist` 或 `rule`，默认 `blacklist`。

- `blacklist`：命中 `fake-ip-filter` 的域名返回真实 IP，其余返回 fake-ip。
- `whitelist`：只有命中 `fake-ip-filter` 的域名返回 fake-ip，其余返回真实 IP。
- `rule`：`fake-ip-filter` 按规则逐行书写，自上而下匹配，第一条命中的规则决定结果，全部未命中时返回 fake-ip。规则类型只允许 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-REGEX`、`DOMAIN-WILDCARD`、`GEOSITE`、`RULE-SET`、`MATCH`，目标只能是 `fake-ip` 或 `real-ip`。

```{.yaml linenums="1"}
dns:
  enhanced-mode: fake-ip
  fake-ip-filter-mode: rule
  fake-ip-filter:
    - RULE-SET,reject-domain,real-ip
    - GEOSITE,gfw,fake-ip
    - DOMAIN,www.baidu.com,real-ip
    - DOMAIN-SUFFIX,qq.com,real-ip
    - DOMAIN-SUFFIX,jd.com,fake-ip
    - MATCH,fake-ip
```

## fake-ip-ttl

配置 fake-ip 查询返回的 TTL（秒），默认 `1`；小于 1 的值按 1 处理。

## use-hosts

是否在 DNS 应答中使用配置中的 [hosts](./hosts.md)，默认开启。此项只控制 DNS 查询链中的 `hosts` 阶段；内部域名解析会先查询 `hosts`，但不分配 fake-ip，也不记录 IP 与域名的映射，不受此项控制。

## use-system-hosts

是否查询系统的 hosts 文件，默认开启；只在启用 `dns` 时生效。

## append-system

在 `nameserver` 末尾追加 `system://`，默认关闭；如果列表中已有 `system` 或 `system://`，则不会重复添加。

## respect-rules

`nameserver`、`nameserver-policy` 与 `fallback` 使用的 DNS 服务器连接是否遵循[路由规则](../rules/index.md)，默认关闭。启用时必须配置 `proxy-server-nameserver`。

## default-nameserver

用于解析其他 DNS 服务器域名的引导服务器，至少需要一个条目。

每项可以是纯 IP 或 `system`，可以附带端口，也可以使用加密 DNS 写法，但主机部分仍必须是 IP，例如 `tls://223.5.5.5:853`。

若未填写，则使用 `114.114.114.114`、`223.5.5.5`、`8.8.8.8` 与 `1.0.0.1` 这四个地址。

在 Linux 上，如果 systemd-resolved 的 stub 将查询转发到本核 TUN，`system://` 会改用其列出的非 TUN 上游；只有系统 DNS 全部是本核 TUN 自己的地址时，才回退使用本项解析。具体说明见 [system 类型](./type.md#system)。

## nameserver-policy

为指定域名单独指定解析服务器。命中后只使用该条目的服务器，优先于 `nameserver` 与 `fallback`。

键可以是域名通配、`geosite:<集合名>` 或 `rule-set:<规则集名>`，都可以用逗号写多个，例如 `geosite:cn,private`、`a.com,b.com`。

域名通配中，完整域名优先于 `*` 通配，`*` 通配优先于 `+` 通配，`*` 也可以位于中间一级。不同类型的键按书写顺序匹配，首个命中的条目生效。

值可以是单个字符串，也可以是数组。

## proxy-server-nameserver

专门用于解析代理节点域名的服务器；未配置时遵循 `nameserver-policy`、`nameserver` 与 `fallback`。配置后该组不使用 `fallback`，可配合 `proxy-server-nameserver-policy`。

## proxy-server-nameserver-policy

格式与 `nameserver-policy` 相同，只用于代理节点域名解析；只有当 `proxy-server-nameserver` 不为空时才生效，单独配置本项而该列表为空会导致加载失败。

## direct-nameserver

解析 direct 出口目标域名时使用的 DNS 服务器；未配置时遵循 `nameserver-policy`、`nameserver` 与 `fallback`。配置后该组不使用 `fallback`。

## direct-nameserver-follow-policy

direct 解析是否遵循 `nameserver-policy`，默认关闭；只有配置了 `direct-nameserver` 时才生效。

## nameserver

默认的域名解析服务器，未填写时使用下面的内置值：

```{.yaml linenums="1"}
dns:
  nameserver:
    - https://doh.pub/dns-query
    - tls://223.5.5.5:853
```

同一列表内的服务器会并发查询，采用最先得到的可用结果；错误、SERVFAIL 与 REFUSED 不算可用结果，NXDOMAIN 与空应答算可用结果。

各类型的结果按 TTL 缓存，`_acme-challenge` 的 TXT 查询除外；缓存 TTL 取应答各段的最小值，TTL 为 0 时不缓存。每个解析组拥有独立缓存；过期条目以 TTL 1 应答，同时在后台刷新。

## fallback

备用域名解析服务器，只对 IN 类的 A/AAAA/CNAME 查询生效，具体判定方式由 `fallback-filter` 决定。

## fallback-filter

控制何种情况下使用 `fallback`；仅在配置了 `fallback` 时实际生效。命中的查询会采用 `fallback` 的结果，或只向 `fallback` 查询。

域名类条件（`geosite`、`domain`）命中的查询只向 `fallback` 请求。其他查询若 `nameserver` 返回的地址命中 IP 类条件（`geoip`、`ipcidr`），或 `nameserver` 查询失败、没有返回地址，则改用 `fallback` 的结果。

默认 `geoip: false`、`geoip-code` 为空，且 `geosite`/`ipcidr`/`domain` 均为空，因此默认不做筛选。

### geoip

是否启用 geoip 判断，默认关闭。启用但 `geoip-code` 为空时只会给出警告并跳过 geoip 判断，其余条件照常生效。

### geoip-code

填写国家或地区代码，例如 `CN`。

`nameserver` 返回的公网地址只要不属于 `geoip-code` 指定的国家/地区（包括数据库里查不到记录的情况）就会采用 `fallback` 的结果；局域网地址不会触发。填写 `lan` 时，所有非局域网地址都会触发。

### geosite

填写 GeoSite 集合名；查询域名属于集合时只向 `fallback` 解析，不询问 `nameserver`。

### ipcidr

书写内容为 IP 或 `IP/掩码`；`nameserver` 返回的地址命中这些网段时，采用 `fallback` 的解析结果。

### domain

域名通配列表。命中这些域名的查询直接使用 `fallback` 解析，不再使用 `nameserver`。

## fallback-lazy-query

默认 `false`，`nameserver` 与 `fallback` 会并发查询，再按 `fallback-filter` 取舍。设为 `true` 时先检查 `nameserver` 的结果是否满足 `fallback-filter`，只有需要时才发起 `fallback` 查询。

## 附加参数 {#additional-params}

以下参数可以附加在任意 DNS 服务器地址的 `#` 之后，多个参数用 `&` 连接，参数内容会先进行百分号解码。

除指定出站、`ecs` 与 `name-cert-verify` 外，其余参数的值都为布尔值（`true`/`false`），只有 `true` 生效。

### 示例

```{.yaml linenums="1"}
dns:
  nameserver:
    - 'https://8.8.8.8/dns-query#proxy&ecs=1.1.1.1/24&ecs-override=true'
```

示例中的 `proxy` 是出站名称，表示通过该出站连接这台 DNS 服务器。

### DNS 指定代理/接口进行连接

`#` 后的单独名称优先按已有出站（代理或代理组）解析；如果不存在同名出站，则将其作为网络接口名称绑定套接字。

`#RULES` 表示让该服务器的连接遵守路由规则，等同于单独为它开启 [respect-rules](#respect-rules)。

### h3

强制使用 HTTP/3，仅对 `https://` 服务器有效，会直接以 HTTP/3 建立 DoH 连接。

### skip-cert-verify

跳过 TLS 证书验证，适用于 `tls://`、`https://` 与 `quic://` 服务器。

### name-cert-verify

只修改证书 DNSName 校验使用的名称，不改变 SNI，适用于 `tls://`、`https://` 与 `quic://` 服务器。

### ecs

指定 DNS 查询携带的 subnet 地址，可写 IP 或 `IP/掩码`。

### ecs-override

为 `true` 时强制覆盖查询已有的 subnet 地址；不填写时只在原查询没有携带 subnet 时添加。

### disable-ipv4

丢弃 A 记录：A 查询直接得到空应答，其他应答中的 A 记录也会被移除。

### disable-ipv6

丢弃 AAAA 记录：AAAA 查询直接得到空应答，其他应答中的 AAAA 记录也会被移除。

### disable-qtype-\<int\>

屏蔽指定 DNS 类型的应答，例如 `disable-qtype-65=true` 可以屏蔽 HTTPS（TYPE65）解析：该类型查询直接返回空应答，其他应答中的该类型记录也会被移除。未知的类型号会被忽略。

### disable-reuse

对 `tls://` 服务器生效：每次查询都新建连接，不复用已有连接。
