# Hysteria

基于 QUIC，UDP 默认开启。TLS 强制启用。

```{.yaml linenums="1"}
proxies:
- name: "hysteria"
  type: hysteria
  server: server.com
  port: 443
  # ports: 1000,2000-3000,4000 # 端口跳跃范围，与 port 至少填一项
  # hop-interval: 10
  auth-str: yourpassword
  # auth: base64-token
  # obfs: obfs_str
  protocol: udp # udp 或 wechat-video
  # obfs-protocol: wechat-video
  up: "30 Mbps" # 不写单位默认为 Mbps
  down: "200 Mbps"
  # up-speed: 30
  # down-speed: 200
  # sni: server.com
  # alpn: [h3]
  # skip-cert-verify: false
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # recv-window-conn: 12582912
  # recv-window: 52428800
  # disable-mtu-discovery: false
  # fast-open: true
```

[通用字段](./index.md)

[TLS 字段](./tls.md)

## port / ports

`port` 为整数端口，`ports` 为端口跳跃范围字符串，如 `1000,2000-3000,4000`。两者至少填写一项。

填写 `ports` 后按间隔在范围内跳跃端口。`protocol: wechat-video` 时 `ports` 忽略，只填 `ports` 而无 `port` 时无可用端口。

## hop-interval

端口跳跃间隔，默认 `10` 秒。

## auth-str

认证字符串。

## auth

base64 编码的认证令牌；填写后优先于 `auth-str`。

## obfs

混淆密钥。`protocol: udp` 时启用 XPlus 混淆，`wechat-video` 时作为其密钥。

## protocol

可选值 `udp`/`wechat-video`，默认 `udp`。

## obfs-protocol

与 `protocol` 同义，填写时优先于 `protocol`。

## up / down

必须，上传/下载带宽，如 `"30 Mbps"`。不写单位时为 Mbps。

即使填写 `up-speed`/`down-speed`，对应方向的 `up`/`down` 仍须填写。

## up-speed / down-speed

填写非零值后覆盖 `up`/`down` 对应方向的带宽，单位为 Mbps。不填或为 `0` 时使用 `up`/`down`。

## recv-window-conn / recv-window

`recv-window-conn` 为单条流的接收窗口，`recv-window` 为连接级接收窗口，单位为字节。组合语义：`recv-window` 为 `0` 或不填时两者都用默认值（单流 `15728640`、连接 `67108864`），单填 `recv-window-conn` 无效；只填 `recv-window` 时单流窗口为 `6291456`；两者都填时各按填写值。

## disable-mtu-discovery

禁用路径 MTU 发现，默认关闭。

## fast-open

启用 Fast Open，降低连接建立延迟，默认关闭。
