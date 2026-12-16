# Hysteria2

基于 QUIC，始终承载 UDP。TLS 始终启用。

```{.yaml linenums="1"}
proxies:
- name: "hysteria2"
  type: hysteria2
  server: server.com
  port: 443
  ports: 443-8443
  hop-interval: 30
  password: yourpassword
  up: "30 Mbps"
  down: "200 Mbps"
  # bbr-profile: standard # standard/conservative/aggressive，默认 standard
  # cwnd: 32
  # udp-mtu: 1200
  obfs: salamander # 默认为空，如果填写则开启obfs，目前支持salamander和 gecko
  obfs-password: yourpassword
  # obfs-min-packet-size: 512
  # obfs-max-packet-size: 1200
  sni: server.com
  skip-cert-verify: false
  name-cert-verify: example.com
  fingerprint: xxxx # 配置指纹将实现 SSL Pining 效果, 可使用 openssl x509 -noout -fingerprint -sha256 -inform pem -in yourcert.pem 获取
  alpn:
    - h3
  # realm-opts:
  #   enable: true # 必须手动开启
  #   server-url: https://realm.hy2.io
  #   token: public
  #   realm-id: my-cabin-1f3a8c2e9b
  #   stun-servers:
  #     - stun.nextcloud.com:3478
  #     - stun.sip.us:3478
  #     - global.stun.twilio.com:3478
  #   # 下面支持填写针对server-url的TLS配置(sni, skip-cert-verify, name-cert-verify, fingerprint, certificate, private-key, alpn)
  #   # skip-cert-verify： false
  #   # name-cert-verify: example.com
  #   # ......
  # handshake-timeout: 30
  # initial-stream-receive-window: 8388608
  # max-stream-receive-window: 8388608
  # initial-connection-receive-window: 20971520
  # max-connection-receive-window: 20971520
```

[通用字段](./index.md)

[TLS 字段](./tls.md)

## ports

字符串。配置后启用端口跳跃，格式为逗号分隔的端口与范围，如 `443,20000-30000`。`port` 与 `ports` 至少填写一项

## hop-interval

字符串或整数，单位为秒，默认 `30`，最小 `5`。支持填写 `"15-30"`，每次在范围内随机选取切换间隔；仅支持一个范围（不允许逗号）

## password

认证密码

## up/down

brutal 速率控制，若不写单位，默认为 Mbps

## obfs

QUIC 流量混淆器类型，可设为 `salamander`或`gecko`，如果为空则禁用

## obfs-password

QUIC 流量混淆器密码

## obfs-min-packet-size

最小线上数据包大小（字节）。仅限 `gecko`。

## obfs-max-packet-size

最大线上数据包大小（字节）。仅限 `gecko`。

## bbr-profile

字符串，默认 `standard`。BBR 激进程度，可选 `standard`/`conservative`/`aggressive`。`up`/`down` 填写后使用 Brutal 速率控制。

## cwnd

整数，默认 `32`。初始拥塞窗口（以数据包计）。

## udp-mtu

整数，单位为字节。UDP 数据报的最大大小，`0` 或不填时使用默认值。

## realm-opts

通过 realm 控制服务器与服务端建立连接（NAT 穿透），映射。启用时不能同时设置 `ports` 端口跳跃或 `dialer-proxy`。

### realm-opts.enable

布尔，默认 `false`。必须手动开启。

### realm-opts.server-url

字符串，启用时必须。realm 控制服务器 URL，以 HTTP/1.1 访问。

### realm-opts.token

字符串。控制服务器认证令牌。

### realm-opts.realm-id

字符串。realm 标识。

### realm-opts.stun-servers

字符串数组。STUN 服务器列表，如 `stun.nextcloud.com:3478`。

### realm-opts 的 TLS 字段

`server-url` 的 TLS 配置：`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`、`alpn`，含义见 [TLS 配置](./tls.md)。

## initial-stream-receive-window / max-stream-receive-window

整数，单位为字节。单条流接收窗口的初始值与最大值；实际窗口取两者较大者，`0` 或不填时使用默认值。

## initial-connection-receive-window / max-connection-receive-window

整数，单位为字节。连接级接收窗口的初始值与最大值；实际窗口取两者较大者，`0` 或不填时使用默认值。

## handshake-timeout

单位为秒；配置后握手时不受外层连接超时影响；默认值为 0，表示仅使用外层连接超时
