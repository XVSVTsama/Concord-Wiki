# TUIC v5

```{.yaml linenums="1"}
listeners:
  - name: tuicv5-in
    type: tuic
    port: 10004
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    users:
      00000000-0000-0000-0000-000000000000: PASSWORD-0
      00000000-0000-0000-0000-000000000001: PASSWORD-1
    # token: # TUIC v4，可与 users 同时配置
    #   - TOKEN
    certificate: ./server.crt # 证书 PEM 文本，或主目录内的证书路径
    private-key: ./server.key # 私钥 PEM 文本，或主目录内的私钥路径
    # client-auth-type: "" # mTLS，见通用字段「TLS 字段」
    # client-auth-cert: ./client-ca.crt
    congestion-controller: bbr # cubic / new_reno / bbr
    # cwnd: 0 # BBR 初始拥塞窗口（包数），0 表示使用默认值 32
    # bbr-profile: "" # standard / conservative / aggressive，默认 standard
    max-idle-time: 15000
    authentication-timeout: 1000
    alpn:
      - h3
    max-udp-relay-packet-size: 1500
    # mux-option: # 见通用字段「mux-option」
    #   padding: true
```

## [通用字段](./index.md)

TLS 字段见[通用字段](./index.md#tls)。未填写 `certificate` 和 `private-key` 时自动生成自签证书，跨重载保留。

同一 `tuic` 入站可同时配置 `users`（v5）与 `token`（v4），两种客户端均可接入。顶层快捷入口见[入站配置](../index.md#shortcuts)。

## 协议配置

### users

TUIC v5 用户配置，格式为 `UUID: 密码`，键须为合法 UUID。
匹配到的 UUID 可用于 `IN-USER` 规则。

### congestion-controller

拥塞控制算法，可选值 `cubic`/`new_reno`/`bbr`，默认 `cubic`。
`bbr_meta_v1`、`bbr_meta_v2` 同 `bbr`。

### cwnd / bbr-profile

`cwnd` 为 BBR 初始拥塞窗口（包数），`0` 表示使用默认值 `32`。
`bbr-profile` 可选值 `standard`/`conservative`/`aggressive`，默认 `standard`。

### max-idle-time

最大空闲时间，单位毫秒，默认 `15000`。

### authentication-timeout

认证超时时间，单位毫秒，默认 `1000`。

### alpn

TLS 应用层协议协商列表，默认 `h3`。

### max-udp-relay-packet-size

UDP 中继包的最大大小，单位字节，默认 `1500`；含协议开销的 datagram frame 上限为 `1400` 字节，超出部分按 `1400` 计。
