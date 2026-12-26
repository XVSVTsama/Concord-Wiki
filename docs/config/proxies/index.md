---
description: "Concord 出站代理通用字段：节点通用选项与各协议（Shadowsocks、VMess、VLESS、Trojan、Hysteria2、WireGuard 等）页面入口。"
---

# 通用字段

`proxies` 是节点数组。本节列出所有节点共用的选项；各协议自有字段见对应页面，协议页对某项另有解释时以协议页为准。

```{.yaml linenums="1"}
proxies:
- name: "ss"
  type: ss
  server: server
  port: 443
  cipher: aes-128-gcm
  password: "password"
  ip-version: ipv4
  udp: true
  interface-name: eth0
  routing-mark: 1234
  tfo: false
  mptcp: false
  dialer-proxy: ss1
  smux:
    enabled: true
    protocol: smux
    max-connections: 4
    min-streams: 4
    max-streams: 0
    statistic: false
    only-tcp: false
    padding: true
    brutal-opts:
      enabled: true
      up: 50
      down: 100
```

## 节点类型 {#节点类型}

### `direct`

[直连](./direct.md)

### `reject`

拒绝连接；相关说明见[预置出站](./built-in.md)。

### `dns`

[DNS 出站](./dns.md)

### `rematch`

[重新匹配规则](./rematch.md)

### `ss`

[Shadowsocks](./ss.md)

### `ssr`

[ShadowsocksR](./ssr.md)

### `vmess`

[VMess](./vmess.md)

### `vless`

[VLESS](./vless.md)

### `trojan`

[Trojan](./trojan.md)

### `anytls`

[AnyTLS](./anytls.md)

### `snell`

[Snell](./snell.md)

### `mieru`

[mieru](./mieru.md)

### `hysteria`

[Hysteria](./hysteria.md)

### `hysteria2`

[Hysteria2](./hysteria2.md)

### `tuic`

[TUIC](./tuic.md)

### `shadowquic`

[ShadowQUIC](./shadowquic.md)

### `wireguard`

[WireGuard](./wg.md)

### `masque`

[MASQUE](./masque.md)

### `openvpn`

[OpenVPN](./openvpn.md)

### `ssh`

[SSH](./ssh.md)

### `socks5`

[SOCKS5](./socks.md)

### `http`

[HTTP](./http.md)

### `naive`

[NaiveProxy](./naive.md)

### `gost-relay`

[Gost relay](./gost-relay.md)

### `easytier`

EasyTier 以覆盖网络的方式提供代理，通过 `network-name`、`peers`、`listeners` 等选项描述网络拓扑，不采用通用的 `server`、`port` 写法。

与本页节点相关的 TLS 设置见 [TLS 配置](./tls.md)，传输层的 `network` 等选项见[传输层配置](./transport.md)。

## name

必填项，节点名称；同一 profile 中不得出现重名节点。

## type

必填项，指定节点协议类型，可选取值如上所列。

## server

节点服务器地址，可以是域名或 IP。除 `direct`、`reject`、`dns`、`rematch` 以及 `easytier` 之外，各类节点都要给出 `server`。

当 `wireguard` 使用 `peers` 写法时，服务器地址改由各个 peer 自己填写。

## port

节点服务器端口。除 `direct`、`reject`、`dns`、`rematch` 以及 `easytier` 外，各协议都需要端口。

`hysteria` 和 `hysteria2` 允许改用 `ports` 指定端口跳跃范围，`mieru` 则可用 `port-range` 代替；若 `wireguard` 采用 `peers` 写法，端口在对应 peer 中给出。

`easytier` 通过网络名称、节点列表和监听器等信息完成配置，不读取此处通用的 `server` 与 `port`。

## ip-version

决定出站使用哪一类 IP 地址；当节点服务器写的是域名时，它同时约束解析该域名时采用的地址族。

可选项为 `dual`、`ipv4`、`ipv6`、`ipv4-prefer`、`ipv6-prefer`，默认 `dual`。

* `ipv4`：只允许 IPv4 地址。
* `ipv6`：只允许 IPv6 地址。
* `ipv4-prefer`：偏好 IPv4：TCP 会对双栈地址并发建连并优先选用 IPv4；UDP 在双栈解析结果中取第一个 IPv4 地址。
* `ipv6-prefer`：偏好 IPv6：TCP 会对双栈地址并发建连并优先选用 IPv6；UDP 在双栈解析结果中取第一个 IPv6 地址。

## udp

控制该节点是否承载 UDP 流量，默认关闭。

`direct`、`hysteria`、`hysteria2`、`tuic`、`shadowquic`、`openvpn` 这几类节点默认启用 UDP。



## interface-name

让节点把连接绑定到指定的出站网卡，从该接口发出。此选项在 Linux、Android、macOS、iOS 和 Windows 上有效，并且只对全局单播目标生效。

## routing-mark

为节点发起的连接设置路由标记。该功能只在 Linux 与 Android 上生效，其他平台会忽略；同样仅适用于全局单播目标。

## tfo

开启 TCP Fast Open。支持平台为 Linux、Android、macOS 和 iOS，Windows 上无效；只影响 TCP 连接，默认关闭。

## mptcp

开启 Multipath TCP。只有 Linux 支持（Android 除外），其余平台按普通 TCP 处理；仅作用于 TCP 连接，默认关闭。

## dialer-proxy

让当前节点先经由另一个节点建立网络连接，取值为[策略组](../proxy-groups/index.md)或出站代理的 `name`。见 [dialer-proxy](./dialer-proxy.md)。

## smux

用 sing-mux 为出站叠加多路复用。除了 `rematch`，各种出站类型都能被 `smux` 包装，其底层连接仍建立在该出站自己的 TCP 连接上。

### smux.enabled

开启多路复用，默认关闭。

### smux.protocol

选择多路复用协议，支持 `smux`、`yamux`、`h2mux`，默认 `h2mux`。

### smux.max-connections

底层连接数的上限。设为非零时，是否新建连接由该上限和 `min-streams` 共同决定，`max-streams` 不参与判断。

### smux.min-streams

新建连接前要求已有连接至少承载的多路复用流数。当 `max-connections` 和 `max-streams` 都是 `0` 时，本项转而表示每条连接的流数上限；若这三项全部为 `0`，则上限为 `8`。

### smux.max-streams

限制单条连接承载的流数量。`max-connections` 非零时本项不生效；当 `max-connections` 为 `0` 时，它优先于 `min-streams`。

### smux.statistic

只做配置解析，不会改变连接方式或统计结果，默认关闭。

### smux.only-tcp

限定多路复用只处理 TCP。开启后，UDP 不再经过 smux，而由节点自身的 UDP 承载，默认关闭。

### smux.padding

开启填充，默认关闭。

### smux.brutal-opts

TCP Brutal 相关参数。

#### smux.brutal-opts.enabled

是否与服务端协商 TCP Brutal 拥塞控制；协商成功后由服务端控制发送速率。默认关闭。

#### smux.brutal-opts.up

上行带宽，默认单位是 Mbps。

#### smux.brutal-opts.down

下行带宽，默认单位是 Mbps。
