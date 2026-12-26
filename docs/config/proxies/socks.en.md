# SOCKS5

```{.yaml linenums="1"}
proxies:
- name: "socks"
  type: socks5
  server: server
  port: 443
  # username: username
  # password: "password"
  # tls: true
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # udp: true
```

[Common Fields](./index.md)

## username

Username used for SOCKS5 authentication.

## password

Password used for SOCKS5 authentication.

## tls

Whether to additionally enable TLS on top of the SOCKS5 connection; disabled by default.

The TLS fields involved are `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, and `private-key`; see [TLS Configuration](./tls.md) for details.

## udp

Carries UDP through UDP ASSOCIATE; disabled by default.
