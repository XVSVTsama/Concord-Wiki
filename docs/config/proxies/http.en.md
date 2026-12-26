# HTTP


```{.yaml linenums="1"}
proxies:
- name: "http"
  type: http
  server: server
  port: 443
  # username: username
  # password: "password"
  # tls: true # https
  # sni: custom.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # headers:
  #   User-Agent: "example"
```

[Common Fields](./index.md)

## username

Username used for authentication when connecting to the HTTP proxy.

## password

Password used for authentication when connecting to the HTTP proxy.

## tls

When enabled, connects to the proxy over TLS, i.e. an HTTPS proxy; disabled by default.

The related TLS fields are `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, and `private-key`; see [TLS Configuration](./tls.md) for details.

## headers

Additional request headers sent when initiating the proxy connection, with header names as keys and strings as values.
