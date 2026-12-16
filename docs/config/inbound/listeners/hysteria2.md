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
    #   enable: true # 必须手动开启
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

TLS 字段见[通用字段](./index.md#tls)。未填写 `certificate` 和 `private-key` 时自动生成自签证书，并跨重载保留。

## 协议配置

### users

用户以及认证密码，格式为 `用户名: 密码`。用户名不参与认证，仅用于[入站规则](../../rules/index.md#in-user)匹配。

### up / down

速率设置。裸数字单位为 Mbps，也可写 `100 Mbps`、`10 MBps` 等形式。

### ignore-client-bandwidth

启用后，服务器忽略客户端设置的带宽，使用传统的拥塞控制算法（BBR），默认 `false`。

### obfs / obfs-password

QUIC 流量混淆，可选 `salamander`、`gecko`，留空禁用。启用时 `obfs-password` 必填；`gecko` 还可设置 `obfs-min-packet-size` 和 `obfs-max-packet-size`。

!!! warning ""
    启用混淆将使服务器与标准的 QUIC 连接不兼容，失去 HTTP/3 伪装的能力。

### masquerade

伪装 HTTP/3 流量。非认证请求按此处理：留空时始终返回 404；`file://` 指向主目录内的目录时作为文件服务器；`http://` / `https://` 时作为反向代理，连接按规则出站。

| 类型 | 示例 | 描述 |
|---|---|---|
| `file` | `file:///var/www` | 作为文件服务器（目录须在主目录内） |
| `http/https` | `http://127.0.0.1:8080` | 作为反向代理 |

### realm-opts

NAT 打洞配置，配合 [Hysteria2 Realm](./hysteria2-realm.md) 服务使用。`enable: true` 时开启，`server-url`、`realm-id` 和至少一个 `stun-servers` 必填；`token` 为 Realm 服务的令牌，`proxy` 指定连接 `server-url` 时使用的出站，其余字段为针对 `server-url` 的 TLS 配置。

### alpn

TLS 应用层协议协商列表，默认 `h3`。客户端需写入服务端 alpn 列表中的一个，否则认证失败。

### udp-mtu

UDP MTU，`0` 表示使用默认值 `1197`。

### cwnd / bbr-profile

`cwnd` 为 BBR 初始拥塞窗口（包数），`0` 表示使用默认值 `32`。`bbr-profile` 可选 `standard`、`conservative`、`aggressive`，默认 `standard`。

### initial-stream-receive-window / max-stream-receive-window / initial-connection-receive-window / max-connection-receive-window

流与连接的接收窗口大小，单位字节，`0` 表示使用内部默认值。
