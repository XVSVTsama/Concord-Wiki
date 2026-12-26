# NaiveProxy {#naiveproxy}

NaiveProxy establishes a tunnel through HTTP/2 CONNECT; setting `quic` to `true` switches to HTTP/3, and TLS is always enabled.

```{.yaml linenums="1"}
proxies:
- name: "naive"
  type: naive
  server: server
  port: 443
  username: username
  password: "password"
  # quic: false
  # udp: true
  # udp-over-tcp: true
  # udp-over-tcp-version: 2
  # insecure-concurrency: 1
  # headers:
  #   X-Foo: bar
  # stream-receive-window: 1048576
  # quic-session-receive-window: 2097152
  # quic-congestion-control: bbr
  # sni: example.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # ech-opts:
  #   enable: true
```

[Common Fields](./index.md)

## username

Username used for NaiveProxy authentication.

## password

Password used for NaiveProxy authentication.

## quic

Whether to use HTTP/3 (QUIC). When enabled, QUIC is used; otherwise HTTP/2 is used. Disabled by default.

## udp

The node supports UDP only when the common `udp` field is set to `true` and `udp-over-tcp: true` is also set.

## udp-over-tcp

Likewise needs to be paired with `udp: true`; once both are enabled, UDP traffic is carried over UDP-over-TCP.

## udp-over-tcp-version

Protocol version used by UDP-over-TCP; can be `1` or `2`, default `2`.

## insecure-concurrency

Number of parallel connections maintained simultaneously; default `1`. New tunnels are assigned to these connections in turn, and values less than `1` are treated as `1`.

## headers

Extra headers added when sending the CONNECT request, with header names as keys and strings as values.

## stream-receive-window

Receive window size per stream under HTTP/2, in bytes. When set to `0` or omitted, the default value of 128 MiB is used.

## quic-session-receive-window

Receive window size of the QUIC session, in bytes. The default is used when `0` or not configured; effective only when `quic: true`.

## quic-congestion-control

Congestion control algorithm used by QUIC; can be `bbr`, `cubic`, or `reno`. The default algorithm is used when left empty; effective only when `quic: true`.

## TLS Fields

TLS options such as `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, and `ech-opts` are described in [TLS Configuration](./tls.md).
