# ShadowQUIC

ShadowQUIC 入站运行在 QUIC 之上，认证由 JLS 完成。
没有通过 JLS 认证的流量会被转发到 `jls-upstream` 配置的伪装上游。

```{.yaml linenums="1"}
listeners:
  - name: shadowquic-in-1
    type: shadowquic
    port: 10822
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: username
        password: password
    jls-upstream:
      addr: www.example.com:443
      # sni: example.com # 留空时从 addr 推导
      # proxy: proxy # 伪装上游经哪个出站连接
      # rate-limit: 0 # 转发限速，单位 bit/s，0 表示不限速
    # alpn:
    #   - h3
    # quic-versions: [v1]
    # congestion-controller: bbr # cubic / new_reno / bbr，默认 cubic
    # up: 100 Mbps
    # down: 100 Mbps
    # ignore-client-bandwidth: false
    # cwnd: 0 # BBR 初始拥塞窗口（包数），0 表示使用默认值 32
    # bbr-profile: "" # standard / conservative / aggressive，默认 standard
    # max-idle-time: 30000
    # max-datagram-frame-size: 1400
    # recv-window-conn: 0
    # recv-window: 0
    # disable-mtu-discovery: false
    # mux-option: # 见通用字段「mux-option」
    #   padding: true
```

## [通用字段](./index.md)

## 协议配置

### users

认证用户数组，必须填写且不能为空。每个元素都要有 `username` 和 `password`，两者都不可为空字符串。
认证通过后的用户名可用于 `IN-USER` 规则。

### jls-upstream

JLS 认证未通过时连接要去的 QUIC 伪装上游；`addr` 必填。

#### jls-upstream.addr

伪装上游的地址，写作 `主机:端口`。

#### jls-upstream.sni

向上游伪装目标使用的 SNI；留空时由 `addr` 里的主机名推导。

#### jls-upstream.proxy

连接伪装上游所用的出站；留空时按规则选择。

#### jls-upstream.rate-limit

向伪装上游转发时的速率上限，单位 bit/s；写 `0` 表示不限制。

### alpn

QUIC/TLS 的 ALPN 列表，默认 `h3`。

### quic-versions

服务端只提供 QUIC v1。`quic-versions` 可以留空（等同只开 v1）、写 `v1`，或写 `[v1, v2]`；写 v2 后，收到的 QUIC v2 报文会转给 `jls-upstream`。只写 `[v2]` 会在加载配置时被拒绝。

### congestion-controller

拥塞控制算法的可选值为 `cubic`、`new_reno`、`bbr`，默认 `cubic`。
`bbr_meta_v1` 与 `bbr_meta_v2` 等同于 `bbr`。

### up

Brutal 带宽协商中服务端上传方向（即客户端下载方向）的速度上限。裸数字按 Mbps 解释，也可以写 `100 Mbps` 这类形式。

### down

Brutal 带宽协商中服务端下载方向（即客户端上传方向）的速度。裸数字按 Mbps 解释，也接受 `100 Mbps` 这样的写法。

### ignore-client-bandwidth

默认 `false`。这里的 `down` 只用于门控，不决定 Brutal 速率。设客户端申报的接收速率为 `rx`：`down` 非零、本项为 `true` 且 `rx` 为 `0` 时，不返回 Brutal 协商响应；`down` 为 `0` 且本项为 `true`，或者 `rx` 为 `0` 时，使用 BBR；其余情况下 Brutal 速率为 `min(rx, up)`，若 `up` 为 `0` 则为 `rx`。

### cwnd

BBR 的初始拥塞窗口（以包计）；`0` 时使用默认值 `32`。

### bbr-profile

BBR 调优档位，可选 `standard`、`conservative`、`aggressive`，默认 `standard`。

### max-idle-time

连接的最大空闲时间，单位毫秒，默认 `30000`。

### max-datagram-frame-size

UDP datagram frame 的最大尺寸，单位字节，默认 `1400`。

### recv-window-conn

单条流的接收窗口，单位字节；写 `0` 时采用内部默认值。

### recv-window

连接级接收窗口，单位字节；写 `0` 时采用内部默认值。

### disable-mtu-discovery

设为 `true` 时禁用路径 MTU 发现；默认 `false`。
