# ShadowQUIC

基于 QUIC，UDP 默认开启。

```{.yaml linenums="1"}
proxies:
- name: shadowquic
  server: www.example.com
  port: 10443
  type: shadowquic
  username: username
  password: password
  # sni: example.com
  # alpn: [h3]
  # quic-versions: [v1] # 默认 [v1]
  # udp-over-stream: false # UDP over stream，默认 false
  # keep-alive-interval: 10000
  # congestion-controller: cubic
  # up: 100 Mbps 
  # down: 100 Mbps
  # cwnd: 32
  # bbr-profile: "standard"
  # max-datagram-frame-size: 1400
  # max-open-streams: 1024
  # recv-window-conn: 0
  # recv-window: 0
  # disable-mtu-discovery: false

```

[通用字段](./index.md)

## username

认证用户名，可空。

## password

认证密码，可空。

## sni

TLS 握手使用的 SNI。

## alpn

应用层协议协商列表，默认 `h3`。

## quic-versions

QUIC 版本列表（字符串数组），可选值含 `v1`，默认 `[v1]`。列表须包含 `v1`。

## udp-over-stream

通过流传输 UDP（UDP over stream），默认关闭。

## keep-alive-interval

保活心跳包的发送间隔，单位为毫秒。

## congestion-controller

拥塞控制算法，可选值 `cubic`/`new_reno`/`bbr`/`bbr_meta_v1`/`bbr_meta_v2`，默认 `cubic`。

## up

客户端上传速度。与 `down` 同时填写时协商 Brutal 速率控制，实际速率不超过服务端回告的接收速率；协商回应要求自动速率时回退到 BBR。

## down

客户端请求的下载速度，作为接收速率请求发送给服务端，服务端发送速率不超过其 `up`。只填 `down` 时本端发送不进入 Brutal，回退到 BBR。

## cwnd

BBR 初始拥塞窗口大小（以数据包计），默认 `32`。仅用于 BBR 系（`bbr`/`bbr_meta_v1`/`bbr_meta_v2` 及 Brutal 回退的 BBR）。

## bbr-profile

BBR 激进程度，可选值 `standard`/`conservative`/`aggressive`。拥塞控制为 BBR 系（`bbr`/`bbr_meta_v1`/`bbr_meta_v2`）或 Brutal 回退到 BBR 时生效。

## max-datagram-frame-size

最大数据报帧大小，单位为字节，默认 `1400`。

## max-open-streams

同时打开流的最大数量，默认 `1024`。

## recv-window-conn

单条流的接收窗口，设为 `0` 时使用内部默认值。

## recv-window

连接级接收窗口，设为 `0` 时使用内部默认值。

## disable-mtu-discovery

禁用路径 MTU 发现，默认关闭。启用后使用固定的 MTU 大小。
