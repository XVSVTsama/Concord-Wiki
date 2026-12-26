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

[通用字段](./index.md)

## username

SOCKS5 认证所用的用户名。

## password

SOCKS5 认证所用的密码。

## tls

是否在 SOCKS5 连接外面额外启用 TLS，默认关闭。

涉及的 TLS 字段有 `skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`，详情见 [TLS 配置](./tls.md)。

## udp

通过 UDP ASSOCIATE 方式承载 UDP，默认关闭。
