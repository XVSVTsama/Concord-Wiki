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

## username / password

The username and password for SOCKS5 authentication.

## tls

Enables TLS on the outside of the SOCKS5 connection. Disabled by default.

For TLS fields, see [TLS Configuration](./tls.md): `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`.

## udp

Transports UDP via UDP ASSOCIATE. Disabled by default.
