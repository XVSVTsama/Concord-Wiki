# TUIC

基于 QUIC，UDP 默认开启。TLS 强制启用。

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

TUIC v4 的用户标识。填写 `token` 即按 v4 连接。

## uuid / password

TUIC v5 的用户 ID 与密码。未填写 `token` 时两者必须同时填写，按 v5 连接。

## ip

覆盖 `server` 域名解析结果的服务器 IP。

## heartbeat-interval

发送保活心跳包的间隔，默认 `10000` 毫秒。

## disable-sni

在 TLS 握手中禁用 SNI，默认关闭。启用后同时跳过证书验证。

## request-timeout

建立连接请求的超时时间，默认 `8000` 毫秒。

## udp-relay-mode

UDP 中继模式，可选值 `native`（QUIC 数据报）/`quic`（QUIC 流），默认 `native`。

## udp-over-stream

通过流传输 UDP，默认关闭。

## udp-over-stream-version

UDP-over-stream 协议版本，可选值 `1`/`2`，默认 `1`。

## congestion-controller

拥塞控制算法，可选值 `cubic`/`new_reno`/`bbr`/`bbr_meta_v1`/`bbr_meta_v2`。不填时使用默认 Cubic。

## bbr-profile

BBR 激进程度，可选值 `standard`/`conservative`/`aggressive`，默认 `standard`。拥塞控制为 BBR 系时生效。

## cwnd

BBR 初始拥塞窗口（以数据包计），默认 `32`。

## max-udp-relay-packet-size

UDP 中继包的最大大小，`0` 或不填时使用默认值，单位为字节。

## max-datagram-frame-size

QUIC 数据报帧的最大大小，单位为字节。`0` 或不填时按 `max-udp-relay-packet-size` 推导。

## recv-window-conn / recv-window

单条流/连接级接收窗口，`0` 或不填时使用默认值，单位为字节。

## disable-mtu-discovery

禁用路径 MTU 发现，默认关闭。

## fast-open

启用 Fast Open，减少连接建立时间，默认关闭。

## max-open-streams

同时打开流的最大数量，`0` 或不填时使用默认值。
