# Gost relay

Gost relay 出站，承载 TCP 与目标绑定的 UDP。

```{.yaml linenums="1"}
proxies:
- name: "gost-relay"
  type: gost-relay
  server: server
  port: 443
  # username: username
  # password: "password"
  # forward: false
  # mux: false
  # tls: true
  # sni: example.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # client-fingerprint: chrome
  # udp: true
```

[通用字段](./index.md)

服务端需开启 `nodelay: true`，使 CONNECT 在应用数据之前得到应答；启用 `mux` 时服务端需设置 `mux.version: 1`。

## username / password

字符串。relay 认证的用户名与密码。

## forward

布尔，默认 `false`。转发模式：连接不携带目标地址，由服务端按其转发配置决定去向。

## mux

布尔，默认 `false`。在每条连接上启用 smux v1 多路复用。

## tls

布尔，默认 `false`。在 relay 连接外层启用 TLS。TLS 字段见 [TLS 配置](./tls.md)：`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`、`client-fingerprint`。

## udp

布尔，默认 `false`。为 `true` 时承载 UDP（目标绑定的 UDP 会话）。
