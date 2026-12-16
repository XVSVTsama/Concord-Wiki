# ShadowQUIC

Based on QUIC; UDP is enabled by default.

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
  # quic-versions: [v1] # default [v1]
  # udp-over-stream: false # UDP over stream, default false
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

[Common fields](./index.md)

!!! tip
    ShadowQUIC always enables JLS; no separate [`jls-opts`](./tls.md#jls-opts) configuration is needed.

## username

Required. Authentication username.

## password

Required. Authentication password.

## sni

SNI used in the TLS handshake.

## alpn

Application-layer protocol negotiation list. Default: `h3`.

## quic-versions

List of QUIC versions (array of strings); supported values include `v1`. Default: `[v1]`. The list must contain `v1`.

## udp-over-stream

Carries UDP over streams (UDP over stream). Disabled by default.

## keep-alive-interval

Interval for sending keepalive heartbeat packets, in milliseconds.

## congestion-controller

Congestion control algorithm: `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, or `bbr_meta_v2`. Default: `cubic`.

## up

Client upload speed. When set, Brutal rate control is negotiated; if negotiation with the peer fails, it falls back to `congestion-controller`.

## down

Download speed requested by the client, limited by the server's `up`. When set, Brutal rate control is negotiated; if negotiation with the peer fails, it falls back to `congestion-controller`.

## cwnd

Initial congestion window size. Default: `32`.

## bbr-profile

BBR aggressiveness: `standard`, `conservative`, or `aggressive`. Effective only when the congestion control algorithm is `bbr`.

## max-datagram-frame-size

Maximum datagram frame size, in bytes. Default: `1400`.

## max-open-streams

Maximum number of simultaneously open streams. Default: `1024`.

## recv-window-conn

Receive window per stream; `0` uses the internal default.

## recv-window

Connection-level receive window; `0` uses the internal default.

## disable-mtu-discovery

Disables path MTU discovery. Disabled by default. When enabled, a fixed MTU size is used.
