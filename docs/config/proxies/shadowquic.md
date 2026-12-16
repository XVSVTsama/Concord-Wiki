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

[TLS 字段](./tls.md)

!!! tip
    ShadowQUIC 强制启用 JLS，无需单独配置 [`jls-opts`](./tls.md#jls-opts)。

## username

必须，认证用户名

## password

必须，认证密码

## sni

可选，TLS 握手使用的 SNI

## alpn

可选，应用层协议协商列表，默认 `h3`

## quic-versions

QUIC 版本列表（字符串数组），可选值含 `v1`，默认 `[v1]`，列表须包含 `v1`

## udp-over-stream

可选，通过流传输 UDP（UDP over stream），默认 `false`

## keep-alive-interval

可选，保活心跳包的发送间隔，单位为毫秒

## congestion-controller

可选，拥塞控制算法，可选值 `cubic`/`new_reno`/`bbr`/`bbr_meta_v1`/`bbr_meta_v2`，默认 `cubic`

## up

可选，客户端上传速度。填写后协商 Brutal 速率控制；对端未协商成功时回退到 `congestion-controller`

## down

可选，客户端请求的下载速度，受服务端 `up` 限制。填写后协商 Brutal 速率控制；对端未协商成功时回退到 `congestion-controller`

## cwnd

可选，初始拥塞窗口大小，默认 `32`

## bbr-profile

可选，BBR 激进程度，可选值 `standard`/`conservative`/`aggressive`，仅拥塞控制算法为 `bbr` 时有效

## max-datagram-frame-size

可选，最大数据报帧大小，单位为字节，默认 `1400`

## max-open-streams

可选，同时打开流的最大数量，默认 `1024`

## recv-window-conn

可选，单条流的接收窗口，设为 `0` 时使用内部默认值

## recv-window

可选，连接级接收窗口，设为 `0` 时使用内部默认值

## disable-mtu-discovery

可选，禁用路径 MTU 发现，设为 `true` 时使用固定的 MTU 大小
