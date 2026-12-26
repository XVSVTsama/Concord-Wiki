# ShadowQUIC

ShadowQUIC is carried over QUIC, with UDP enabled by default.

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

[Common Fields](./index.md)

## username

Username used for authentication; may be left empty.

## password

Password used for authentication; may be left empty.

## sni

The SNI name sent during the TLS handshake.

## alpn

ALPN negotiation list; default `h3`.

## quic-versions

String array of QUIC versions; available values include `v1`, default `[v1]`; the list must contain `v1`.

## udp-over-stream

Whether to carry UDP over streams (UDP over stream); disabled by default.

## keep-alive-interval

How often keepalive heartbeat packets are sent, in milliseconds.

## congestion-controller

Congestion control algorithm; can be `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, or `bbr_meta_v2`, default `cubic`.

## up

Upload speed declared by the client. When set together with `down`, Brutal rate control is negotiated, and the actual sending rate is capped by the receive rate reported back by the server; if the peer responds asking to use automatic rate, it falls back to BBR.

## down

Download speed requested by the client from the server, reported as the receive rate; the server uses it to limit its sending rate to no more than its own `up`. When only `down` is specified, Brutal is not enabled in the local sending direction, and BBR is used instead.

## cwnd

Initial BBR congestion window size in packets; default `32`. It is used only by BBR-family algorithms (`bbr`, `bbr_meta_v1`, `bbr_meta_v2`, and the BBR used after falling back from Brutal).

## bbr-profile

How aggressive BBR is; can be `standard`, `conservative`, or `aggressive`. It takes effect when the congestion control is a BBR variant (`bbr`, `bbr_meta_v1`, `bbr_meta_v2`) or when Brutal falls back to BBR.

## max-datagram-frame-size

Maximum datagram frame size, in bytes; default `1400`.

## max-open-streams

Maximum number of streams allowed to be open simultaneously; default `1024`.

## recv-window-conn

Receive window for a single stream; when set to `0`, the core's internal default is used.

## recv-window

Connection-level receive window; when set to `0`, the core's internal default is used.

## disable-mtu-discovery

Disables path MTU discovery; default false. When enabled, packets are sent with a fixed MTU value.
