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

[通用字段](./index.md)

## username

连接 HTTP 代理时用于认证的用户名。

## password

连接 HTTP 代理时用于认证的密码。

## tls

开启后以 TLS 连接代理，即 HTTPS 代理，默认不启用。

相关 TLS 字段为 `sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`，详见 [TLS 配置](./tls.md)。

## headers

发起代理连接时额外发送的请求头，以头名为键、字符串为值。
