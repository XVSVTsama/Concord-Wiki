# AnyTLS

该节点始终使用 TLS，无需通过 `tls` 字段开启。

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

## password

必填，用于 AnyTLS 认证的密码。

## client-metadata

随每条连接发往服务端的客户端元数据，以 `client=<值>` 的形式携带。即使省略本项，请求中也会出现 `client=`，只是值为空。

## disable-reuse

设为开启后不再复用既有会话，每次连接都另开会话；默认关闭。

## idle-session-check-interval

巡检空闲会话的周期，默认 `30` 秒。

## idle-session-timeout

巡检时清理闲置时长超过本值的会话，默认 `30` 秒。

## min-idle-session

巡检后至少要保留的空闲会话数量，默认 `0`。
