---
description: "Concord Mesh：以节点身份加入 Tailscale tailnet 或自建控制服务的组网配置。"
---

# <span class="concord-new-title">Mesh</span> <span class="concord-new-badge">✦ Concord 架构</span> {#mesh}

`mesh` 声明本机加入的组网网络。目前只有 `mesh.tailscale`：
本机以一个节点加入 Tailscale tailnet（或自建控制服务）。
一个配置至多加入一个 tailnet。加入后 tailnet 的名称、地址与路由由该网络接管，
优先于运行模式与路由规则判断。

```{.yaml linenums="1"}
mesh:
  tailscale:
    enable: true
    hostname: laptop
    auth-key: tskey-auth-xxxx
    accept-routes: true
```

`enable: true` 才加入。省略 `enable`、`mesh.tailscale:` 为空或 `enable: false` 时
不加入，不接管名称与路由，也不触碰 `state-dir`。

节点由独立的 Tailscale 库运行（`libconcord_tsnet.so` / `libconcord_tsnet.dylib` /
`concord_tsnet.dll`，随发布归档提供，放在可执行文件旁）。
只在 `mesh.tailscale` 运行时加载。库缺失时启动记录失败，
经 `TAILSCALE` 的拨号失败并说明原因。

## <span class="concord-new-field">字段</span>

### <span class="concord-new-field">enable</span>

加入 tailnet，默认关闭。

可选值 `true/false`，默认 `false`

### <span class="concord-new-field">hostname</span>

节点在 tailnet 中的主机名，默认为空。空时用设备系统主机名。

### <span class="concord-new-field">auth-key</span>

登录用的 auth key，默认为空。

### <span class="concord-new-field">control-url</span>

控制服务地址，默认为空。空时用 Tailscale 的控制服务，自建控制服务时填写。
须为 `http://` 或 `https://` 开头的 URL，只写协议、主机与可选端口、路径；带用户名密码的 URL 不接受。

```{.yaml linenums="1"}
mesh:
  tailscale:
    control-url: ""
```

### <span class="concord-new-field">state-dir</span>

节点状态目录，默认为空。空时用主目录下的 `tailscale`。
相对主目录解析，须位于主目录的子目录内。

```{.yaml linenums="1"}
mesh:
  tailscale:
    state-dir: ""
```

### <span class="concord-new-field">ephemeral</span>

临时节点，状态只保存在内存中。默认关闭。

可选值 `true/false`，默认 `false`

```{.yaml linenums="1"}
mesh:
  tailscale:
    ephemeral: false
```

### <span class="concord-new-field">accept-routes</span>

接受 tailnet 的子网路由，默认关闭。

可选值 `true/false`，默认 `false`

### <span class="concord-new-field">exit-node</span>

出口节点，填节点 IP 或名称，或 `auto:any` 自动选择。默认为空，空为不用出口节点。首尾空白忽略。

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node: ""
```

### <span class="concord-new-field">exit-node-allow-lan-access</span>

使用出口节点时仍允许访问本地局域网，默认关闭。

可选值 `true/false`，默认 `false`

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node-allow-lan-access: false
```

### <span class="concord-new-field">dialer-proxy</span>

节点自身流量（控制、DERP 与 WireGuard UDP）经此出站拨出，默认为空。
不能填 `TAILSCALE`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    dialer-proxy: ""
```

### <span class="concord-new-field">interface-name</span>

节点自身出站绑定的网络接口名，默认为空。空时用顶层 `interface-name`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    interface-name: ""
```

### <span class="concord-new-field">routing-mark</span>

节点自身出站的路由标记，默认值为 `0`。`0` 时用顶层 `routing-mark`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    routing-mark: 0
```

字段类型或取值不合要求时配置加载失败，例如 `control-url` 缺 `http://`/`https://` 前缀、
`dialer-proxy` 填 `TAILSCALE`。即使 `enable: false`，已写的字段也照样校验。

## <span class="concord-new-field">路由与名称</span>

`enable: true` 时保留内置出站 `TAILSCALE`。它不计入 `include-all`，计入 `GLOBAL`。
用户代理或策略组不能取这个名字。规则也可以直接把流量指向 `TAILSCALE`。

以下目标在模式（`rule`/`global`/`direct`）与规则之前被 tailnet 接管：

- MagicDNS 名称与 split-DNS 后缀；
- tailnet 内的 IP 地址；
- `accept-routes: true` 时接受的子网路由，与本机接口子网重叠的路由除外。

只带 tailnet 外域名的连接不会为子网路由预先解析。
IP 规则查找选中的地址、或 `DIRECT` 尝试实际发往的地址落入已接受子网路由时，
连接改走 `TAILSCALE`。规则指向远程代理的域名留在该代理。
入站以 `proxy:` 指定出站的连接不被上述检查改道。

tailnet 的 DNS 查询由节点当前的 DNS 快照回答，不回退到 tailnet 的缺省解析器。
Tailscale 服务地址 `100.100.100.100` 与 `fd7a:115c:a1e0::53` 不提供服务，
`TAILSCALE` 出站拒绝发往这两个地址的连接。

## <span class="concord-new-field">登录</span>

无 `auth-key` 且无已保存登录、已登出、或 key 已过期时，
节点向控制服务索取登录 URL。期间拨号等待。超时（30 秒内未拿到 URL）
或拿到 URL 后拨号失败，并以警告日志记录。失败后不自动重试，
宿主调用 `mesh.login` 可再索取新 URL（不带配置的 `auth-key`）。

登出（`mesh.logout`）后、或登录 URL 成功入网后，该 `auth-key` 不再发送。
跨重载与重启保持，直到配置换用另一个 key。
`ephemeral: true` 时这份状态随内存一并忘记。

宿主经 JSON-RPC 的 `mesh.status` 与 `mesh.watch` 观察节点状态、登录状态
（`login.state`：`idle`、`fetching`、`ready` 带 `url`、`failed` 带 `error`）、
对等节点与流量计数，并以 `mesh.setExitNode`、`mesh.login`、`mesh.logout`、
`mesh.ping` 操控运行中的节点。未启用时状态报告为 `stopped`。

## <span class="concord-new-field">运行行为</span>

- 重载配置时 `mesh.tailscale` 设置未变，运行中的节点保持，不重新登录；
- 设备网络变化或 TUN 起来时，节点保持登录与地址，在新网络上重开 UDP 套接字；
- 节点的全部自身流量经 `dialer-proxy` 发送，UDP 关联掉线后退避重建。
  该路径上超过 4096 字节的 UDP 包被丢弃；
- 节点连接运行在 Concord 自身的 IP 栈上，会回应其他节点对它的 ping。
