# HTTP

TCP only.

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

## username / password

The username and password for proxy authentication.

## tls

Enables TLS (HTTPS proxy). Disabled by default.

For TLS fields, see [TLS Configuration](./tls.md): `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`.

## headers

Request headers attached when connecting to the proxy; keys are header names and values are strings.
