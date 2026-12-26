# ShadowQUIC

ShadowQUIC 承载于 QUIC 协议之上，UDP 默认已经启用。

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

认证用的用户名，允许留空。

## password

认证用的密码，允许留空。

## sni

TLS 握手时发送的 SNI 名称。

## alpn

ALPN 协商列表，默认值为 `h3`。

## quic-versions

QUIC 版本组成的字符串数组，可选项包含 `v1`，默认 `[v1]`；列表里必须包含 `v1`。

## udp-over-stream

是否把 UDP 放到流上传送（UDP over stream），默认关闭。

## keep-alive-interval

保活心跳包相隔多久发送一次，单位为毫秒。

## congestion-controller

拥塞控制算法，可取 `cubic`、`new_reno`、`bbr`、`bbr_meta_v1`、`bbr_meta_v2`，默认 `cubic`。

## up

客户端声明的上传速度。与 `down` 一起设置时会协商 Brutal 速率控制，实际发送速率以服务端回告的接收速率为上限；如果对端回应要求使用自动速率，则退回 BBR。

## down

客户端向服务端请求的下载速度，会作为接收速率上报，服务端据此限制其发送速率不超过自己的 `up`。只填写 `down` 时，本端发送方向不启用 Brutal，而使用 BBR。

## cwnd

BBR 的初始拥塞窗口大小，以数据包个数计，默认 `32`。仅 BBR 系算法（`bbr`、`bbr_meta_v1`、`bbr_meta_v2`，以及 Brutal 回退后使用的 BBR）会使用它。

## bbr-profile

BBR 的激进程度，可选 `standard`、`conservative`、`aggressive`。当拥塞控制为 BBR 系（`bbr`、`bbr_meta_v1`、`bbr_meta_v2`）或 Brutal 回退至 BBR 时生效。

## max-datagram-frame-size

数据报帧的最大尺寸，单位为字节，默认 `1400`。

## max-open-streams

允许同时打开的最大流数量，默认 `1024`。

## recv-window-conn

单条流的接收窗口；设为 `0` 时改用内核内部的默认值。

## recv-window

连接级的接收窗口；设为 `0` 时改用内核内部的默认值。

## disable-mtu-discovery

关闭路径 MTU 发现，默认不关闭；开启后会以固定 MTU 值发送。
