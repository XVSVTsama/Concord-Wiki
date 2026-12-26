# AnyTLS

This node always uses TLS; it does not need to be enabled through the `tls` field.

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

## password

Required; the password used for AnyTLS authentication.

## client-metadata

Client metadata sent to the server with each connection, carried as `client=<value>`. Even if this option is omitted, `client=` still appears in the request, with an empty value.

## disable-reuse

When enabled, existing sessions are no longer reused and each connection opens a new session; disabled by default.

## idle-session-check-interval

How often idle sessions are checked; default `30` seconds.

## idle-session-timeout

Sessions idle for longer than this value are cleaned up during the check; default `30` seconds.

## min-idle-session

Minimum number of idle sessions to retain after the check; default `0`.
