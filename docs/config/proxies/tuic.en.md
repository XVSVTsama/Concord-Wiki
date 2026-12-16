# TUIC

Based on QUIC; UDP is enabled by default. TLS is always enabled.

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

[Common fields](./index.md)

[TLS fields](./tls.md)

## token

User identifier for TUIC v4. Setting `token` connects as v4.

## uuid / password

User ID and password for TUIC v5. When `token` is not set, both must be set, and the connection uses v5.

## ip

Server IP overriding the DNS resolution result for `server`.

## heartbeat-interval

Interval for sending keepalive heartbeat packets. Default: `10000` milliseconds.

## disable-sni

Disables SNI in the TLS handshake. Disabled by default. When enabled, certificate verification is also skipped.

## request-timeout

Timeout for establishing a connection request. Default: `8000` milliseconds.

## udp-relay-mode

UDP relay mode: `native` (QUIC datagrams) or `quic` (QUIC streams). Default: `native`.

## udp-over-stream

Carries UDP over streams. Disabled by default.

## udp-over-stream-version

UDP-over-stream protocol version: `1` or `2`. Default: `1`.

## congestion-controller

Congestion control algorithm: `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, or `bbr_meta_v2`. If unset, the default Cubic is used.

## bbr-profile

BBR aggressiveness: `standard`, `conservative`, or `aggressive`. Default: `standard`. Effective when congestion control is a BBR variant.

## cwnd

Initial BBR congestion window (in packets). Default: `32`.

## max-udp-relay-packet-size

Maximum size of UDP relay packets, in bytes. `0` or unset uses the default.

## max-datagram-frame-size

Maximum size of QUIC datagram frames, in bytes. `0` or unset derives it from `max-udp-relay-packet-size`.

## recv-window-conn / recv-window

Per-stream / connection-level receive window, in bytes. `0` or unset uses the default.

## disable-mtu-discovery

Disables path MTU discovery. Disabled by default.

## fast-open

Enables Fast Open, reducing connection setup time. Disabled by default.

## max-open-streams

Maximum number of simultaneously open streams. `0` or unset uses the default.
