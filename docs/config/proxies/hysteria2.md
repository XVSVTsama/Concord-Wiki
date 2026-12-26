# Hysteria2

Hysteria2 同样基于 QUIC，默认启用 UDP，且强制使用 TLS。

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
  fingerprint: xxxx # 服务端证书指纹，配置后启用证书指纹校验
  alpn:
    - h3
  # realm-opts:
  #   enable: true # 默认 false
  #   server-url: https://realm.hy2.io
  #   token: public
  #   realm-id: my-cabin-1f3a8c2e9b
  #   stun-servers:
  #     - stun.nextcloud.com:3478
  #     - stun.sip.us:3478
  #     - global.stun.twilio.com:3478
  #   # 针对 server-url 的 TLS 配置（sni, skip-cert-verify, name-cert-verify, fingerprint, certificate, private-key）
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

设置后启用端口跳跃，格式是用逗号分隔的端口或端口区间，例如 `443,20000-30000`。`port` 与 `ports` 至少要给出一个。

## hop-interval

端口切换的间隔，可写字符串或整数，默认 `30` 秒，下限为 `5` 秒。

也可以写成 `"15-30"`，这样每次都会在该区间内随机决定下一次切换间隔。

## password

账号认证所用密码。

## up

本地 Brutal 的上行速率上限。只有在服务端未返回 `auto` 且 `up` 不为零时才会启用 Brutal；此时实际速率取服务端返回的速率与本项中的较小值，若服务端返回 `0` 或未返回速率，则直接采用 `up`。服务端返回 `auto` 或本项为 `0` 时改用 BBR。省略单位时按 Mbps 计算。

## down

作为期望的接收速率上报给服务端。未标单位时单位是 Mbps。

## obfs

QUIC 流量的混淆器类型，支持 `salamander` 和 `gecko`；留空表示不混淆。

## obfs-password

供 QUIC 混淆器使用的密码。

## obfs-min-packet-size

线路上数据包的最小尺寸（字节），仅在混淆器为 `gecko` 时需要设置。

## obfs-max-packet-size

线路上数据包的最大尺寸（字节），仅在混淆器为 `gecko` 时需要设置。

## bbr-profile

BBR 的激进程度，可取 `standard`、`conservative` 或 `aggressive`，默认 `standard`。Brutal 的启用条件参见前文 `up` 与 `down` 的说明。

## cwnd

拥塞窗口的初始值，按数据包个数计，默认 `32`。

## udp-mtu

单个 UDP 数据报可达到的最大字节数；为 `0` 或省略时采用内置默认值。

## realm-opts

借助 realm 控制服务器完成与服务端的连接建立，用于 NAT 穿透。此项开启期间，不能同时使用 `ports` 端口跳跃或 `dialer-proxy`。

### realm-opts.enable

需要显式打开，默认处于关闭状态。

### realm-opts.server-url

启用 realm 时必填，指向 realm 控制服务器的 URL；连接以 HTTP/1.1 发起。

### realm-opts.token

向控制服务器表明身份的认证令牌。

### realm-opts.realm-id

本次接入使用的 realm 标识。

### realm-opts.stun-servers

一组 STUN 服务器地址（字符串数组），例如 `stun.nextcloud.com:3478`。

### realm-opts TLS

`server-url` 对应的 TLS 选项：`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`certificate`、`private-key`，各字段含义参见 [TLS 配置](./tls.md)。

### realm-opts.alpn

本项会被忽略，realm 连接的 ALPN 固定使用 `http/1.1`。

## initial-stream-receive-window

单条流接收窗口的起始值（字节）。最终窗口取本项与 `max-stream-receive-window` 中的较大值；填 `0` 或留空则按默认值处理。

## max-stream-receive-window

单条流接收窗口的上限（字节）。最终窗口取 `initial-stream-receive-window` 与本项中较大者；填 `0` 或留空则使用默认值。

## initial-connection-receive-window

连接级接收窗口的起始值（字节）。最终窗口取本项与 `max-connection-receive-window` 中较大者；`0` 或省略时采用默认值。

## max-connection-receive-window

连接级接收窗口的上限（字节）。最终窗口取 `initial-connection-receive-window` 与本项中的较大值；为 `0` 或省略时采用默认值。

## handshake-timeout

握手等待超时，单位为秒，默认 `0`。

单次拨号最多等待本项给出的时间，同时也不能超过外层连接的剩余时间；设为 `0` 时仅受外层连接的超时约束。
