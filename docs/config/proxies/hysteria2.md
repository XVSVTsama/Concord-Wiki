# Hysteria2

基于 QUIC，UDP 默认开启。TLS 强制启用。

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
  #   # 下面支持填写针对server-url的TLS配置(sni, skip-cert-verify, name-cert-verify, fingerprint, certificate, private-key)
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

配置后启用端口跳跃。格式为逗号分隔的端口与范围，如 `443,20000-30000`。`port` 与 `ports` 至少填写一项。

## hop-interval

端口跳跃间隔（字符串或整数），默认 `30` 秒，最小 `5`。

可填写 `"15-30"`，每次在范围内随机选取切换间隔。

## password

认证密码。

## up/down

`down` 作为期望接收速率告知服务端，`up` 为本地 Brutal 上行速率上限。服务端未回复 `auto` 且 `up` 非零时启用 Brutal，实际速率取服务端回复速率与 `up` 的较小者，回复为 `0` 或缺失时取 `up`；服务端回复 `auto` 或 `up` 为 `0` 时使用 BBR。不写单位时为 Mbps。

## obfs

QUIC 流量混淆器类型，可选值 `salamander`/`gecko`。为空则禁用。

## obfs-password

QUIC 流量混淆器密码。

## obfs-min-packet-size

最小线上数据包大小，单位为字节。仅 `gecko` 时填写。

## obfs-max-packet-size

最大线上数据包大小，单位为字节。仅 `gecko` 时填写。

## bbr-profile

BBR 激进程度，可选值 `standard`/`conservative`/`aggressive`，默认 `standard`。Brutal 启用条件见 `up`/`down`。

## cwnd

初始拥塞窗口（以数据包计），默认 `32`。

## udp-mtu

UDP 数据报的最大大小，`0` 或不填时使用默认值，单位为字节。

## realm-opts

通过 realm 控制服务器与服务端建立连接（NAT 穿透）。启用时不能同时设置 `ports` 端口跳跃或 `dialer-proxy`。

### realm-opts.enable

必须手动开启，默认关闭。

### realm-opts.server-url

启用时必须，realm 控制服务器 URL，以 HTTP/1.1 访问。

### realm-opts.token

控制服务器认证令牌。

### realm-opts.realm-id

realm 标识。

### realm-opts.stun-servers

STUN 服务器列表（字符串数组），如 `stun.nextcloud.com:3478`。

### realm-opts TLS

`server-url` 的 TLS 配置：`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`，含义见 [TLS 配置](./tls.md)。

### realm-opts.alpn

忽略，ALPN 固定为 `http/1.1`。

## initial-stream-receive-window / max-stream-receive-window

单条流接收窗口的初始值与最大值，单位为字节。实际窗口取两者较大者，`0` 或不填时使用默认值。

## initial-connection-receive-window / max-connection-receive-window

连接级接收窗口的初始值与最大值，单位为字节。实际窗口取两者较大者，`0` 或不填时使用默认值。

## handshake-timeout

握手超时时间，单位为秒，默认 `0`。

单次拨号的等待以本值与外层连接剩余时间的较小者为限。`0` 表示仅使用外层连接超时。
