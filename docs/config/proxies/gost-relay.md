# Gost relay {#gost-relay}

Gost relay 可承载 TCP，也支持把 UDP 会话绑定到目标地址后传输。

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

CONNECT 请求在应用数据到达前得到回应需要服务端设置 `nodelay: true`。

客户端如果打开了 `mux`，服务端必须把 `mux.version` 设为 `1`。

## username

relay 身份认证所用的用户名。

## password

relay 身份认证所用的密码。

## forward

开启后进入转发模式（默认不开启）：连接不再附带目标地址，实际去向取决于服务端的转发配置。

## mux

在单条连接上复用 smux v1 多路流，默认不启用。

## tls

为 relay 连接套一层 TLS，默认关闭。

可用的 TLS 字段包括 `sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`、`client-fingerprint`，说明见 [TLS 配置](./tls.md)。

## udp

承载 UDP 流量（按目标建立绑定的 UDP 会话），默认关闭。
