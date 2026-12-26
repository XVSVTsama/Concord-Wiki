---
description: "Concord Mesh：以节点身份加入 Tailscale tailnet 或自建控制服务的组网配置。"
---

# Tailscale {#tailscale}

`mesh` 用于声明本机要加入的组网网络，目前只有 `mesh.tailscale` 一种：
本机以单个节点身份加入 Tailscale tailnet，或连接自建的控制服务；一个配置文件最多加入一个 tailnet。
加入后，tailnet 的名称、地址与路由由该网络接管，优先于运行模式和路由规则生效。

```{.yaml linenums="1"}
mesh:
  tailscale:
    enable: true
    hostname: laptop
    auth-key: tskey-auth-xxxx
    accept-routes: true
    inbound:
      tcp: [8080]
      udp: [41641]
```

只有 `enable: true` 才会加入。省略 `enable`、`mesh.tailscale:` 为空或 `enable: false` 时，
本机不加入网络，不接管名称与路由，也不会访问 `state-dir`。

节点由独立的 Tailscale Go 库运行（Linux 为 `libconcord_tsnet.so`，macOS 为
`libconcord_tsnet.dylib`，Windows 为 `concord_tsnet.dll`），文件随发布包提供，需放在可执行文件旁。
该库只在 `mesh.tailscale` 启用时加载；库文件缺失时启动会记录失败，
之后经 `TAILSCALE` 的拨号也会失败并说明原因。

## enable

是否加入 tailnet，默认关闭。

接受 `true` 或 `false`，默认 `false`。

## hostname

节点在 tailnet 中的主机名，默认空；为空时取设备的系统主机名。

## auth-key

节点登录使用的 auth key，默认空。

## control-url

控制服务地址，默认空；为空时使用 Tailscale 的默认控制服务，连接自建控制服务时填写。
URL 需以 `http://` 或 `https://` 开头并包含主机，可附带端口与路径，不接受用户名或密码。

```{.yaml linenums="1"}
mesh:
  tailscale:
    control-url: ""
```

## state-dir

节点状态目录，默认空；为空时使用主目录下的 `tailscale`。
相对主目录解析，且必须位于主目录的子目录内。

```{.yaml linenums="1"}
mesh:
  tailscale:
    state-dir: ""
```

## ephemeral

是否使用临时节点：临时节点的状态只保存在内存中。默认关闭。

接受 `true` 或 `false`，默认 `false`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    ephemeral: false
```

## accept-routes

是否接受 tailnet 通告的子网路由，默认关闭。

接受 `true` 或 `false`，默认 `false`。

## inbound

```{.yaml linenums="1"}
mesh:
  tailscale:
    inbound:
      tcp: [8080]
      udp: [41641]
```

控制 tailnet 中的对等节点可以访问设备回环地址的哪些端口。键只有 `tcp` 与 `udp`，值为端口列表；端口必须在 1–65535 之间且不能重复，`tcp` 列表中不能出现节点自身的 PeerAPI 端口。省略本项或写为空映射时不开放端口。独立运行时读取配置文件中的值；由宿主驱动运行时使用宿主请求的端口，忽略配置文件中的值。

## exit-node

出口节点，填写节点 IP、节点名称，或 `auto:any` 自动选择。默认空，表示不使用出口节点；值首尾的空白会被忽略。

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node: ""
```

## exit-node-allow-lan-access

使用出口节点时是否仍允许访问本地局域网，默认关闭。

接受 `true` 或 `false`，默认 `false`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node-allow-lan-access: false
```

## dialer-proxy

节点自身的流式连接（控制连接、DERP 等）通过此出站拨出；WireGuard 的 UDP 套接字仍在设备本地网络上。默认为空，
不能填写 `TAILSCALE`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    dialer-proxy: ""
```

## interface-name

节点自身出站连接绑定的网络接口名，默认空；为空时使用顶层 `interface-name`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    interface-name: ""
```

## routing-mark

节点自身出站连接的 routing mark，默认 `0`；为 `0` 时使用顶层 `routing-mark`。

```{.yaml linenums="1"}
mesh:
  tailscale:
    routing-mark: 0
```

## 路由与名称

### TAILSCALE

`enable: true` 时会保留内置出站 `TAILSCALE`。它不计入 `include-all`，但会加入 `GLOBAL`；
用户不能定义名为 `TAILSCALE` 的代理或策略组，规则可以直接把流量指向它。

### MagicDNS

以下目标会在运行模式（`rule`、`global`、`direct`）和规则判断之前先被 tailnet 接管：

- 由 MagicDNS 管理的名称与 split-DNS 后缀；
- tailnet 内部使用的 IP 地址；
- 开启 `accept-routes: true` 时接受的子网路由，与本机接口子网重叠的路由除外。

仅包含 tailnet 外域名的连接不会为了子网路由而预先解析。
如果 IP 规则选中的地址，或最终 `DIRECT` 实际要访问的地址落在已接受的子网路由内，
连接会改由 `TAILSCALE` 处理；规则指向远程代理的域名仍留在该代理。
入站通过 `proxy:` 指定出站的连接不会被上述检查改道。

tailnet 内部的 DNS 查询由节点当前的 DNS 快照回答，不会回退到 tailnet 的缺省解析器。
Tailscale 服务地址 `100.100.100.100` 与 `fd7a:115c:a1e0::53` 不提供解析服务，
`TAILSCALE` 出站会拒绝发往这两个地址的连接。

## 登录

没有 `auth-key` 且没有已保存的登录身份、已经登出或 key 已过期时，
节点会向控制服务索取登录 URL，期间拨号保持等待。如果 30 秒内仍未拿到 URL，或随后拨号失败，
请求按失败处理且不会自动重试；宿主可调用 `mesh.login` 再次索取新的
登录 URL（不携带配置中的 `auth-key`）。

登出（`mesh.logout`）后，或使用登录 URL 成功加入网络后，配置中的这个 `auth-key` 不再发送。
该状态会跨重载与重启保留，直到配置中的 key 换成另一个。
`ephemeral: true` 时，这份状态会随内存一起忘记。

### mesh.status {#mesh-status}

宿主可以通过 JSON-RPC 的 `mesh.status` 查看节点状态、登录状态
（`login.state` 为 `idle`、`fetching`、`ready` 时带 `url`、`failed` 时带 `error`）、
对等节点信息和流量计数。未启用时状态报告为 `stopped`。

### mesh.watch {#mesh-watch}

宿主可以通过 JSON-RPC 的 `mesh.watch` 持续观察节点状态、登录状态与对等节点。未启用时状态报告为 `stopped`。

### 控制方法 {#mesh-control}

`mesh.setExitNode`、`mesh.login`、`mesh.logout`、`mesh.ping` 用于控制运行中的节点。

## 运行行为


### reload

重载配置时，如果 `mesh.tailscale` 的设置没有变化，运行中的节点会保持原样，不会重新登录。

### network

设备网络变化或 TUN 启动时，节点会保持登录身份与地址，并在新网络上重新打开 UDP 套接字。

### dialer-proxy

节点自身的流式连接通过 `dialer-proxy` 指定的出站发送，WireGuard 的 UDP 套接字仍在设备上。
其中 4096 字节的缓冲限制只适用于 TailnetSession 数据报路径，不适用于上述经 `dialer-proxy` 的流量。

### ping

节点运行在 Concord 自身的 IP 栈上，会响应其他节点发来的 ping。
