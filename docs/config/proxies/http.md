# HTTP

仅支持 TCP。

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

[通用字段](./index.md)

## username / password

代理认证的用户名与密码。

## tls

启用 TLS（HTTPS 代理），默认关闭。

TLS 字段见 [TLS 配置](./tls.md)：`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`。

## headers

连接代理时附加的请求头，键为头名、值为字符串。
