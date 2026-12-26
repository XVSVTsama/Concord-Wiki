# TUIC v4

```{.yaml linenums="1"}
listeners:
  - name: tuicv4-in
    type: tuic
    port: 10003
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    token:
      - TOKEN
    # users: # TUIC v5，可与 token 同时配置
    #   00000000-0000-0000-0000-000000000000: PASSWORD-0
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

TLS 字段见[通用字段](./index.md#tls)。如果 `certificate` 和 `private-key` 都没填写，入站会自动生成一张自签证书，并在重载之间保持不变。

同一个 `tuic` 入站可以同时配置 `token`（v4）与 `users`（v5），这样两种版本的客户端都能接入。顶层快捷方式见[入站配置](../index.md#shortcuts)。

## 协议配置

### token

TUIC v4 使用的认证令牌数组。

### congestion-controller

拥塞控制算法，可填 `cubic`、`new_reno` 或 `bbr`，默认 `cubic`。
`bbr_meta_v1`、`bbr_meta_v2` 都按 `bbr` 处理。

### cwnd

BBR 的初始拥塞窗口（以包计）；写 `0` 时采用默认值 `32`。

### bbr-profile

BBR 调优档位，可填 `standard`、`conservative`、`aggressive`，默认 `standard`。

### max-idle-time

连接的最大空闲时长，单位毫秒，默认 `15000`。

### authentication-timeout

等待客户端认证完成的超时时间，单位毫秒，默认 `1000`。

### alpn

TLS 的 ALPN 列表，默认 `h3`。

### max-udp-relay-packet-size

UDP 中继包的目标最大尺寸，单位字节，默认 `1500`。构造 datagram frame 时会加上协议开销，总长上限为 `1400` 字节，因此超出的部分会被截到该上限。
