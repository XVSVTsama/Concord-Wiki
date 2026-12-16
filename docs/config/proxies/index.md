# 通用字段

`proxies` 为出站代理节点数组。每个节点以 `name` 标识、以 `type` 选择协议，其余字段见各协议页；本页字段适用于所有节点（个别协议另有说明时以协议页为准）。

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

## 节点类型

| `type` | 说明 |
|---|---|
| `direct` | [直连](./direct.md) |
| `reject` | 拒绝连接，见[预置出站](./built-in.md) |
| `dns` | [DNS 出站](./dns.md) |
| `rematch` | [重新匹配规则](./rematch.md) |
| `ss` | [Shadowsocks](./ss.md) |
| `ssr` | [ShadowsocksR](./ssr.md) |
| `vmess` | [VMess](./vmess.md) |
| `vless` | [VLESS](./vless.md) |
| `trojan` | [Trojan](./trojan.md) |
| `anytls` | [AnyTLS](./anytls.md) |
| `snell` | [Snell](./snell.md) |
| `mieru` | [mieru](./mieru.md) |
| `hysteria` | [Hysteria](./hysteria.md) |
| `hysteria2` | [Hysteria2](./hysteria2.md) |
| `tuic` | [TUIC](./tuic.md) |
| `shadowquic` | [ShadowQUIC](./shadowquic.md) |
| `wireguard` | [WireGuard](./wg.md) |
| `masque` | [MASQUE](./masque.md) |
| `openvpn` | [OpenVPN](./openvpn.md) |
| `ssh` | [SSH](./ssh.md) |
| `socks5` | [SOCKS5](./socks.md) |
| `http` | [HTTP](./http.md) |
| `naive` | [NaiveProxy](./naive.md) |
| `gost-relay` | [Gost relay](./gost-relay.md) |

TLS 相关字段见 [TLS 配置](./tls.md)，`network` 传输层字段见[传输层配置](./transport.md)。

## name

必须，字符串。代理名称，不可重复。

## type

必须，字符串。代理节点类型，取值见上表。

## server

字符串。代理节点服务器（域名或 IP）。除 `direct`、`reject`、`dns`、`rematch` 外，各协议均须填写；`wireguard` 使用 `peers` 写法时改在每个 peer 中填写。

## port

整数。代理节点端口。除 `direct`、`reject`、`dns`、`rematch` 外，各协议均须填写；`hysteria`、`hysteria2` 可改用 `ports` 端口跳跃范围，`mieru` 可改用 `port-range`，`wireguard` 使用 `peers` 写法时改在每个 peer 中填写。

## ip-version

字符串，默认 `dual`。出站使用的 IP 版本；节点为域名服务器时，影响解析服务器地址所用的 IP 版本。

可选：`dual`/`ipv4`/`ipv6`/`ipv4-prefer`/`ipv6-prefer`。

* `ipv4`：仅使用 IPv4
* `ipv6`：仅使用 IPv6
* `ipv4-prefer`：优先使用 IPv4。TCP 双栈解析并发连接、优先 IPv4；UDP 双栈解析取第一个 IPv4
* `ipv6-prefer`：优先使用 IPv6。TCP 双栈解析并发连接、优先 IPv6；UDP 双栈解析取第一个 IPv6

## udp

布尔，默认 `false`。是否允许 UDP 通过该节点。

`direct`、`hysteria`、`hysteria2`、`tuic`、`shadowquic`、`openvpn` 始终承载 UDP，无需填写。`http`、`ssh` 仅承载 TCP。

## interface-name

字符串。指定节点绑定的出站接口，从此接口发起连接。

## routing-mark

整数。节点发起连接时附加的路由标记。

## tfo

布尔，默认 `false`。启用 TCP Fast Open，仅对 TCP 连接生效。Windows 上填写后无效果。

## mptcp

布尔，默认 `false`。启用 Multipath TCP，仅对 TCP 连接生效。

## dialer-proxy

字符串。指定当前节点通过另一个出站建立网络连接，值为[策略组](../proxy-groups/index.md)或出站代理的 `name`。用法见 [dialer-proxy](./dialer-proxy.md)。

## smux

sing-mux 多路复用，映射。仅对使用 TCP 传输的协议生效。

### smux.enabled

布尔，默认 `false`。是否启用多路复用。

### smux.protocol

字符串，默认 `h2mux`。多路复用协议，可选 `smux`/`yamux`/`h2mux`。

### smux.max-connections

整数。最大底层连接数量。与 `max-streams` 冲突，二选一。

### smux.min-streams

整数。打开新连接之前，单条连接中的最小多路复用流数量。与 `max-streams` 冲突。

### smux.max-streams

整数。打开新连接之前，单条连接中的最大多路复用流数量。与 `max-connections`、`min-streams` 冲突。

### smux.statistic

布尔，默认 `false`。是否将底层连接显示在面板中，以便打断底层连接。

### smux.only-tcp

布尔，默认 `false`。为 `true` 时多路复用只作用于 TCP，UDP 走节点自身的 UDP 传输。

### smux.padding

布尔，默认 `false`。启用填充。

### smux.brutal-opts

TCP Brutal 设置，映射。

#### smux.brutal-opts.enabled

布尔，默认 `false`。启用 TCP Brutal 拥塞控制协商，服务端据此控制发送速率。

#### smux.brutal-opts.up/down

上传和下载带宽，默认单位为 Mbps。
