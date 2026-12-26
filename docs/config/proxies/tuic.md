# TUIC

TUIC 建立在 QUIC 之上，UDP 默认开启，且必须使用 TLS。

```{.yaml linenums="1"}
proxies:
- name: tuic
  server: www.example.com
  port: 10443
  type: tuic
  # token: token # TUIC v4
  uuid: 00000000-0000-0000-0000-000000000001 # TUIC v5
  password: "password" # TUIC v5
  # ip: 127.0.0.1
  # heartbeat-interval: 10000
  # alpn: [h3]
  # sni: example.com
  # disable-sni: false
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # request-timeout: 8000
  # udp-relay-mode: native
  # udp-over-stream: false
  # udp-over-stream-version: 2
  # congestion-controller: bbr
  # bbr-profile: standard
  # cwnd: 32
  # max-udp-relay-packet-size: 1500
  # max-datagram-frame-size: 1400
  # recv-window-conn: 0
  # recv-window: 0
  # disable-mtu-discovery: false
  # fast-open: false
  # max-open-streams: 20
```

[通用字段](./index.md)

[TLS 字段](./tls.md)

## token

TUIC v4 的用户标识。只要填写了 `token`，连接就按 v4 处理。

## uuid

TUIC v5 的用户 ID。没有填写 `token` 时，本项与 `password` 都是必填项，连接按 v5 处理。

## password

TUIC v5 的密码。未配置 `token` 时必须和 `uuid` 一起填写，此时按 v5 连接。

## ip

直接指定服务器 IP，用来覆盖对 `server` 域名的解析结果。

## heartbeat-interval

保活心跳包的发送周期，默认 `10000` 毫秒。

## disable-sni

在 TLS 握手中不发送 SNI，默认关闭；启用后证书验证也会一并跳过。

## request-timeout

发送建连请求时的超时时间，默认 `8000` 毫秒。

## udp-relay-mode

UDP 的中继方式，可选 `native`（使用 QUIC 数据报）或 `quic`（使用 QUIC 流），默认 `native`。

## udp-over-stream

把 UDP 放到流上传输，默认关闭。

## udp-over-stream-version

UDP-over-stream 的协议版本，可选 `1` 或 `2`，默认 `1`。

## congestion-controller

拥塞控制算法，可选 `cubic`、`new_reno`、`bbr`、`bbr_meta_v1`、`bbr_meta_v2`；留空时使用默认的 Cubic。

## bbr-profile

BBR 的激进程度，可选 `standard`、`conservative`、`aggressive`，默认 `standard`；只在 BBR 系拥塞控制下生效。

## cwnd

BBR 初始拥塞窗口（按数据包数计），默认 `32`。

## max-udp-relay-packet-size

UDP 中继包的最大尺寸，单位为字节；填 `0` 或省略时采用默认值。

## max-datagram-frame-size

QUIC 数据报帧的最大尺寸，单位为字节；为 `0` 或未配置时由 `max-udp-relay-packet-size` 推导得出。

## recv-window-conn

单条流的接收窗口，单位为字节；填 `0` 或省略时使用默认值。

## recv-window

连接级接收窗口，单位为字节；填 `0` 或省略时使用默认值。

## disable-mtu-discovery

是否禁用路径 MTU 发现，默认关闭。

## fast-open

是否启用 Fast Open 以缩短建连时间，默认关闭。

## max-open-streams

允许同时打开的流数量上限；填 `0` 或省略时使用默认值。
