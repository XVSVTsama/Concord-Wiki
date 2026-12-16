# AnyTLS

TLS is forced on.

```{.yaml linenums="1"}
proxies:
- name: anytls
  type: anytls
  server: 1.2.3.4
  port: 443
  password: "password"
  client-fingerprint: chrome
  udp: true
  # client-metadata: ""
  # disable-reuse: false
  idle-session-check-interval: 30
  idle-session-timeout: 30
  min-idle-session: 0
  sni: "example.com"
  alpn:
    - h2
    - http/1.1
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"
```

[Common Fields](./index.md)

[TLS Fields](./tls.md)

!!! tip
    To hide the SNI, combine with [ECH](./tls.md#ech-opts), or use it together with [ShadowTLS](./tls.md#shadow-tls-opts) or [JLS](./tls.md#jls-opts).

## password

Required. The AnyTLS password.

## client-metadata

Client metadata sent to the server; not sent by default. When set, it is sent with the connection and may be used by the server to collect client statistics.

## disable-reuse

When enabled, existing sessions are not reused and each connection creates a new session. Disabled by default.

## idle-session-check-interval

The interval for checking idle sessions. Default: `30` seconds.

## idle-session-timeout

During a check, sessions idle for longer than this value are closed. Default: `30` seconds.

## min-idle-session

The minimum number of idle sessions kept open during a check. Default: `0`.
