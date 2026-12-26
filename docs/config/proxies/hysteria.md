# Hysteria

Hysteria 运行在 QUIC 之上，UDP 能力默认已启用，TLS 也始终生效。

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

## port

以整数形式给出端口；`port` 和 `ports` 至少要提供一个。

## ports

端口跳跃范围，写法如 `1000,2000-3000,4000`；它与 `port` 同样至少需要一个。

配置 `ports` 后，客户端会按间隔在所列范围内切换端口。若 `protocol` 为 `wechat-video`，该范围不会生效；此时只写 `ports` 而不给 `port`，就没有端口可用。

## hop-interval

端口跳跃的间隔时间，默认 `10` 秒。

## auth-str

用于认证的字符串。

## auth

Base64 编码的认证令牌；一旦提供，其优先级高于 `auth-str`。

## obfs

混淆用的密钥。当 `protocol: udp` 时它开启 XPlus 混淆；当协议为 `wechat-video` 时，则作为该模式的密钥使用。

## protocol

可取 `udp` 或 `wechat-video`，默认 `udp`。

## obfs-protocol

写法与 `protocol` 含义相同；同时出现时以本项为准。

## up

上传带宽，必填，例如 `"30 Mbps"`；省略单位时按 Mbps 解释。即便另外设置了 `up-speed`，`up` 也不能省去。

## down

下载带宽，必填，例如 `"30 Mbps"`；未写单位则视为 Mbps。即使已经配置 `down-speed`，本项仍然必填。

## up-speed

以 Mbps 为单位覆盖 `up` 的上传带宽。仅当取值为非零时生效，未填或为 `0` 时仍采用 `up`。

## down-speed

以 Mbps 为单位覆盖 `down` 的下载带宽。取值为非零时有效，留空或为 `0` 则回到 `down`。

## recv-window-conn

单流接收窗口的大小（字节）。若 `recv-window` 为 `0` 或未配置，则本项与 `recv-window` 一起回落默认值（单流 `15728640`、连接 `67108864`），只设置本项不会生效；两项均已配置时，各按各自给出的数值使用。

## recv-window

连接级接收窗口的大小（字节）。本项为 `0` 或未配置时，两项都采用默认值（单流 `15728640`、连接 `67108864`）；只配置本项时，单流窗口取 `6291456`；两项都存在时分别按填写值处理。

## disable-mtu-discovery

关闭路径 MTU 发现，默认不关闭。

## fast-open

开启 Fast Open 以缩短建连耗时，默认关闭。
