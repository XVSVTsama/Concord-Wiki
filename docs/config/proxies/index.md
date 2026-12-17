---
description: "Concord 出站代理通用字段：节点通用选项与各协议（Shadowsocks、VMess、VLESS、Trojan、Hysteria2、WireGuard 等）页面入口。"
---

# 通用字段

代理节点，内容为数组。本页为通用字段，各协议字段见对应协议页，个别协议另有说明时以协议页为准。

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

拒绝连接，见[预置出站](./built-in.md)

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

EasyTier 网络代理。使用 `network-name`、`peers`、`listeners` 等字段配置网络，不使用通用的 `server` 和 `port` 字段。

TLS 相关字段见 [TLS 配置](./tls.md)，`network` 传输层字段见[传输层配置](./transport.md)。

## name

必须，代理名称，不可重复。

## type

必须，代理节点类型，取值见上。

## server

代理节点服务器（域名或 IP）。除 `direct`、`reject`、`dns`、`rematch`、`easytier` 外，各协议均须填写。

`wireguard` 使用 `peers` 写法时，改在每个 peer 中填写。

## port

代理节点端口。除 `direct`、`reject`、`dns`、`rematch`、`easytier` 外，各协议均须填写。

`hysteria`、`hysteria2` 可改用 `ports` 端口跳跃范围，`mieru` 可改用 `port-range`。`wireguard` 使用 `peers` 写法时，改在每个 peer 中填写。

`easytier` 使用网络名称、节点列表和监听器等字段配置，不读取通用的 `server` 与 `port`。

## ip-version

出站使用的 IP 版本。节点服务器为域名时，影响解析其地址所用的 IP 版本。

可选值 `dual`/`ipv4`/`ipv6`/`ipv4-prefer`/`ipv6-prefer`，默认 `dual`。

* `ipv4`：仅使用 IPv4
* `ipv6`：仅使用 IPv6
* `ipv4-prefer`：优先使用 IPv4。TCP 双栈解析、并发连接，优先 IPv4；UDP 双栈解析，取第一个 IPv4
* `ipv6-prefer`：优先使用 IPv6。TCP 双栈解析、并发连接，优先 IPv6；UDP 双栈解析，取第一个 IPv6

## udp

是否允许 UDP 通过代理，默认关闭。

`direct`、`hysteria`、`hysteria2`、`tuic`、`shadowquic`、`openvpn` 的 UDP 默认开启，无需填写。



## interface-name

指定节点绑定的出站接口，从此接口发起连接。Linux、Android、macOS、iOS、Windows 生效，仅对全局单播目标绑定。

## routing-mark

节点发起连接时附加的路由标记。仅 Linux、Android 生效，其余平台忽略；仅对全局单播目标设置。

## tfo

启用 TCP Fast Open，Linux、Android、macOS、iOS 生效，Windows 不生效；仅对 TCP 连接生效，默认关闭。

## mptcp

启用 Multipath TCP，仅 Linux 生效（不含 Android），其余平台按普通 TCP；仅对 TCP 连接生效，默认关闭。

## dialer-proxy

指定当前节点通过 `dialer-proxy` 建立网络连接。值为[策略组](../proxy-groups/index.md)或出站代理的 `name`，用法见 [dialer-proxy](./dialer-proxy.md)。

## smux

sing-mux 多路复用。除 `rematch` 外各出站类型均可由 `smux` 包装，底层连接经该出站的 TCP 连接建立。

### smux.enabled

启用多路复用，默认关闭。

### smux.protocol

多路复用协议，可选 `smux`/`yamux`/`h2mux`，默认 `h2mux`。

### smux.max-connections

最大底层连接数量。非零时按此上限与 `min-streams` 决定是否新建连接，`max-streams` 不参与。

### smux.min-streams

打开新连接之前，连接中的最小多路复用流数量。`max-connections` 与 `max-streams` 均为 `0` 时，`min-streams` 作为每连接流数上限；三者均为 `0` 时上限为 `8`。

### smux.max-streams

每连接流数上限。`max-connections` 非零时不参与；`max-connections` 为 `0` 时优先于 `min-streams`。

### smux.statistic

仅解析，不改变连接与统计行为，默认关闭。

### smux.only-tcp

仅允许 TCP。启用后 smux 不对 UDP 生效，UDP 走节点自身的 UDP 传输，默认关闭。

### smux.padding

启用填充，默认关闭。

### smux.brutal-opts

TCP Brutal 设置。

#### smux.brutal-opts.enabled

启用 TCP Brutal 拥塞控制协商，服务端据此控制发送速率，默认关闭。

#### smux.brutal-opts.up/down

上传和下载带宽，默认以 Mbps 为单位。
