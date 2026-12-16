# ShadowQUIC

基于 QUIC 与 JLS 的入站。
未通过 JLS 认证的流量转发到 `jls-upstream` 伪装上游。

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
    # zero-rtt: false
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

认证用户列表，必填且至少一个。每项含 `username` 和 `password`，均不可为空。
匹配到的用户名可用于 `IN-USER` 规则。

### jls-upstream

未通过 JLS 认证的连接转发到的 QUIC 伪装上游，`addr` 必填。

* `addr`：伪装上游地址，格式为 `主机:端口`。
* `sni`：伪装目标 SNI，留空时从 `addr` 的主机名推导。
* `proxy`：连接伪装上游时使用的出站，为空时按规则出站。
* `rate-limit`：转发限速，单位 bit/s，`0` 表示不限速。

### alpn

应用层协议协商列表，默认 `h3`。

### quic-versions

QUIC 版本列表，填写 `v1`，也可填写 `[v1, v2]`（只服务 v1）。

### zero-rtt

是否启用 0-RTT。目前不生效，填写与否不改变服务行为。

### congestion-controller

拥塞控制算法，可选值 `cubic`/`new_reno`/`bbr`，默认 `cubic`。
`bbr_meta_v1`、`bbr_meta_v2` 同 `bbr`。

### up / down

Brutal 带宽协商。
`up` 为服务端上传（客户端下载）速度上限，`down` 为服务端下载（客户端上传）速度。
裸数字单位为 Mbps，也可写 `100 Mbps` 等。

### ignore-client-bandwidth

启用后忽略客户端申报的带宽，使用 `down` 或自动配置，默认 `false`。

### cwnd / bbr-profile

`cwnd` 为 BBR 初始拥塞窗口（包数），`0` 表示使用默认值 `32`。
`bbr-profile` 可选值 `standard`/`conservative`/`aggressive`，默认 `standard`。

### max-idle-time

最大空闲时间，单位毫秒，默认 `30000`。

### max-datagram-frame-size

最大 UDP datagram frame 大小，单位字节，默认 `1400`。

### recv-window-conn / recv-window

`recv-window-conn` 为流级接收窗口，`recv-window` 为连接级接收窗口，单位字节，`0` 表示使用内部默认值。

### disable-mtu-discovery

禁用路径 MTU 发现，默认 `false`。
