# TUIC

TUIC is built on QUIC, with UDP enabled by default and TLS mandatory.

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

[Common Fields](./index.md)

[TLS Fields](./tls.md)

## token

User identifier for TUIC v4. Whenever `token` is filled in, the connection is handled as v4.

## uuid

User ID for TUIC v5. When `token` is not filled in, both this field and `password` are required, and the connection is handled as v5.

## password

Password for TUIC v5. When `token` is not configured, it must be filled in together with `uuid`, and the connection is made as v5.

## ip

Directly specifies the server IP, used to override the resolution result of the `server` domain name.

## heartbeat-interval

Sending interval of keepalive heartbeat packets; default `10000` milliseconds.

## disable-sni

Does not send SNI in the TLS handshake; disabled by default. When enabled, certificate verification is also skipped.

## request-timeout

Timeout when sending the connection request; default `8000` milliseconds.

## udp-relay-mode

UDP relay mode; can be `native` (using QUIC datagrams) or `quic` (using QUIC streams), default `native`.

## udp-over-stream

Carries UDP over streams; disabled by default.

## udp-over-stream-version

Protocol version of UDP-over-stream; can be `1` or `2`, default `1`.

## congestion-controller

Congestion control algorithm; can be `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, or `bbr_meta_v2`; when left empty, the default Cubic is used.

## bbr-profile

How aggressive BBR is; can be `standard`, `conservative`, or `aggressive`, default `standard`; effective only under BBR-family congestion control.

## cwnd

Initial BBR congestion window (counted in packets); default `32`.

## max-udp-relay-packet-size

Maximum size of UDP relay packets, in bytes; when set to `0` or omitted, the default value is used.

## max-datagram-frame-size

Maximum size of QUIC datagram frames, in bytes; when `0` or not configured, it is derived from `max-udp-relay-packet-size`.

## recv-window-conn

Receive window of a single stream, in bytes; when set to `0` or omitted, the default value is used.

## recv-window

Connection-level receive window, in bytes; when set to `0` or omitted, the default value is used.

## disable-mtu-discovery

Whether to disable path MTU discovery; disabled by default.

## fast-open

Whether to enable Fast Open to shorten connection setup time; disabled by default.

## max-open-streams

Upper limit on the number of streams allowed to be open simultaneously; when set to `0` or omitted, the default value is used.
