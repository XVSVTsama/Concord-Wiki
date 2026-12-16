# AnyTLS

TLS 始终启用。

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

必须，字符串。AnyTLS 密码。

## client-metadata

字符串，默认不发送。发送给服务端的客户端元数据；填写后随连接发送，可能被服务端用于统计客户端信息。

## disable-reuse

布尔，默认 `false`。为 `true` 时不复用已有会话，每条连接新建会话。

## idle-session-check-interval

整数，单位为秒，默认 `30`。检查空闲会话的时间间隔。

## idle-session-timeout

整数，单位为秒，默认 `30`。检查时关闭闲置超过此值的会话。

## min-idle-session

整数，默认 `0`。检查时至少保持打开的空闲会话数。
