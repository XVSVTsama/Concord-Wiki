# Hysteria2

```{.yaml linenums="1"}
listeners:
  - name: hy-in
    type: hysteria2
    port: 8443
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    users:
      user1: password1
      user2: password2
    up: 1000 # 默认 Mbps，也可写 "100 Mbps" 等
    down: 1000
    ignore-client-bandwidth: false
    obfs: salamander # salamander / gecko，留空禁用
    obfs-password: obfs-password
    # obfs-min-packet-size: 0 # gecko 混淆的最小包长
    # obfs-max-packet-size: 0 # gecko 混淆的最大包长
    masquerade: ""
    # udp-mtu: 0 # 0 表示使用默认值 1197
    # cwnd: 0 # BBR 初始拥塞窗口（包数），0 表示使用默认值 32
    # bbr-profile: "" # standard / conservative / aggressive，默认 standard
    # initial-stream-receive-window: 0
    # max-stream-receive-window: 0
    # initial-connection-receive-window: 0
    # max-connection-receive-window: 0
    # realm-opts:
    #   enable: true # 默认 false
    #   server-url: https://realm.example.com
    #   token: public
    #   realm-id: my-cabin-1f3a8c2e9b
    #   stun-servers:
    #     - stun.nextcloud.com:3478
    #     - stun.sip.us:3478
    #   # proxy: DIRECT # server-url 经哪个出站连接
    #   # 针对 server-url 的 TLS 配置：sni、skip-cert-verify、name-cert-verify、
    #   # fingerprint、certificate、private-key、alpn
    alpn:
      - h3
    certificate: ./server.crt # 证书 PEM 文本，或主目录内的证书路径
    private-key: ./server.key # 私钥 PEM 文本，或主目录内的私钥路径
    # client-auth-type: "" # mTLS，见通用字段「TLS 字段」
    # client-auth-cert: ./client-ca.crt
    # mux-option: # 见通用字段「mux-option」
    #   padding: true
```

## [通用字段](./index.md)

TLS 字段见[通用字段](./index.md#tls)。若 `certificate` 和 `private-key` 都未填写，会自动生成一张自签证书，并在重载之间保持不变。

## 协议配置

### users

用户名到密码的映射，写作 `用户名: 密码`。
用户名不参与认证，只用于[入站规则](../../rules/index.md#in-user)的匹配。

### up

服务端发送方向的速率。只写数字时单位是 Mbps，也可以写成 `100 Mbps`、`10 MBps` 这类带单位的文本。

### down

服务端接收方向的速率。裸数字同样按 Mbps 解释，也接受 `100 Mbps`、`10 MBps` 等写法。

### ignore-client-bandwidth

默认 `false`。设客户端申报的接收速率为 `rx`，则各有以下分支：`down` 非零、`ignore-client-bandwidth: true` 且 `rx` 为 `0` 时，不返回认证成功的响应；`down` 为 `0` 且 `ignore-client-bandwidth: true` 时，使用 BBR；其他情形下，`rx` 非零时 Brutal 速率为 `min(rx, up)`（若 `up` 为 `0` 则取 `rx`），`rx` 为 `0` 时使用 BBR。

### obfs

对 QUIC 报文做混淆，可选 `salamander` 或 `gecko`，留空表示关闭。开启后服务器无法再兼容标准 QUIC 客户端，也就不再能伪装成 HTTP/3 站点。

### obfs-password

开启混淆时必须填写。选择 `gecko` 时还可以通过 `obfs-min-packet-size` 和 `obfs-max-packet-size` 设定混淆后的包长范围。

混淆会让服务端与标准 QUIC 连接不兼容，HTTP/3 伪装能力随之丧失。

### masquerade

指定未认证请求按 HTTP/3 站点的方式如何应答；留空时一律返回 404。

#### `file`

``file:///home/user/.config/concord/www``

作为静态文件服务器提供这个目录；目录必须位于主目录之内。

#### 反向代理

``http://127.0.0.1:8080``

作为反向代理使用，向目标发起的连接按规则出站。

### realm-opts

NAT 打洞所需的配置，与 [Hysteria2 Realm](./hysteria2-realm.md) 配合使用。
只有 `enable: true` 才会开启；此时 `server-url`、`realm-id` 和至少一个 `stun-servers` 都是必填。
#### realm-opts.token

访问 Realm 服务所使用的令牌。

#### proxy

指定连接 `server-url` 时从哪个出站发出。同层其余字段是访问 `server-url` 的 TLS 配置。

### alpn

TLS 的 ALPN 列表，默认 `h3`；客户端要发送列表中的某个值。

### udp-mtu

UDP 的 MTU；写 `0` 时使用默认值 `1197`。

### cwnd

BBR 的初始拥塞窗口（以包计）；`0` 时使用默认值 `32`。

### bbr-profile

BBR 调优档位，可选 `standard`、`conservative`、`aggressive`，默认 `standard`。

### initial-stream-receive-window

单条流接收窗口的初始值，单位字节。最终窗口取本项与 `max-stream-receive-window` 中的较大值；写 `0` 时按内部默认值 `8 MiB` 计算。

### max-stream-receive-window

单条流接收窗口的最大值，单位字节。最终窗口取 `initial-stream-receive-window` 与本项中的较大值；写 `0` 时按内部默认值 `8 MiB` 计算。

### initial-connection-receive-window

连接级接收窗口的初始值，单位字节。最终窗口取本项与 `max-connection-receive-window` 中的较大值；写 `0` 时按内部默认值 `20 MiB` 计算。

### max-connection-receive-window

连接级接收窗口的最大值，单位字节。最终窗口取 `initial-connection-receive-window` 与本项中的较大值；写 `0` 时按内部默认值 `20 MiB` 计算。
