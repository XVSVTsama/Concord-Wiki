# Hysteria

基于 QUIC，始终承载 UDP。TLS 始终启用。

```{.yaml linenums="1"}
proxies:
- name: "hysteria"
  type: hysteria
  server: server.com
  port: 443
  # ports: 1000,2000-3000,4000 # 端口跳跃范围，与 port 至少填一项
  # hop-interval: 30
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

`port` 为整数端口；`ports` 为端口跳跃范围字符串，如 `1000,2000-3000,4000`。两者至少填写一项；填写 `ports` 后按间隔在范围内跳跃端口（`protocol: wechat-video` 时不跳跃）。

## hop-interval

整数，单位为秒，默认 `30`。端口跳跃间隔。

## auth-str

字符串。认证字符串。

## auth

字符串。base64 编码的认证令牌；填写后优先于 `auth-str`。

## obfs

字符串。混淆密钥；`protocol: udp` 时启用 XPlus 混淆，`wechat-video` 时作为其密钥。

## protocol

字符串，默认 `udp`。可选 `udp`/`wechat-video`。

## obfs-protocol

字符串。与 `protocol` 同义，填写时优先于 `protocol`。

## up / down

必须，字符串。上传/下载带宽，如 `"30 Mbps"`，不写单位默认为 Mbps。

## up-speed / down-speed

整数，单位为 Mbps。填写后覆盖 `up`/`down` 对应方向的带宽。

## recv-window-conn

整数，单位为字节。单条流的接收窗口，`0` 或不填时使用默认值。

## recv-window

整数，单位为字节。连接级接收窗口，`0` 或不填时使用默认值。

## disable-mtu-discovery

布尔，默认 `false`。禁用路径 MTU 发现。

## fast-open

布尔，默认 `false`。启用 Fast Open，降低连接建立延迟。
