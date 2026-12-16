# AnyTLS

TLS 强制启用。

```{.yaml linenums="1"}
proxies:
- name: anytls
  type: anytls
  server: 1.2.3.4
  port: 443
  password: "password"
  client-fingerprint: chrome
  udp: true
  # client-metadata: ""
  # disable-reuse: false
  idle-session-check-interval: 30
  idle-session-timeout: 30
  min-idle-session: 0
  sni: "example.com"
  alpn:
    - h2
    - http/1.1
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"
```

[通用字段](./index.md)

[TLS 字段](./tls.md)

!!! tip
    隐藏 SNI 可配合 [ECH](./tls.md#ech-opts)，或与 [ShadowTLS](./tls.md#shadow-tls-opts)、[JLS](./tls.md#jls-opts) 组合使用。

## password

必须，AnyTLS 密码。

## client-metadata

可选，发送给服务端的客户端元数据，默认不发送。填写后随连接发送，可能被服务端用于统计客户端信息。

## disable-reuse

启用后不复用已有会话，每条连接新建会话，默认关闭。

## idle-session-check-interval

检查空闲会话的时间间隔，默认 `30` 秒。

## idle-session-timeout

检查时关闭闲置超过此值的会话，默认 `30` 秒。

## min-idle-session

检查时至少保持打开的空闲会话数，默认 `0`。
