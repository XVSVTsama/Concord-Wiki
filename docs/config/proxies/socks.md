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
  # sni: custom.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # udp: true
```

[通用字段](./index.md)

## username / password

SOCKS5 认证的用户名与密码。

## tls

在 SOCKS5 连接外层启用 TLS，默认关闭。TLS 字段见 [TLS 配置](./tls.md)：`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`。

## udp

通过 UDP ASSOCIATE 传输 UDP，默认关闭。
