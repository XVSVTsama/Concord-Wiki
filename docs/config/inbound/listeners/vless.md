# VLESS

```{.yaml linenums="1"}
listeners:
  - name: vless-in-1
    type: vless
    port: 10817
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        uuid: 9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68
        flow: xtls-rprx-vision
    # ws-path: "/" # 不为空时开启 WebSocket 传输层
    # grpc-service-name: "GunService" # 不为空时开启 gRPC 传输层
    # xhttp-config: # 不为空时开启 XHTTP 传输层
    #   path: "/"
    #   host: ""
    #   mode: auto # auto / stream-one / stream-up / packet-up
    #   no-sse-header: false
    #   x-padding-bytes: "100-1000"
    #   x-padding-obfs-mode: false
    #   x-padding-key: x_padding
    #   x-padding-header: Referer
    #   x-padding-placement: queryInHeader # queryInHeader / cookie / header / query
    #   x-padding-method: repeat-x # repeat-x / tokenish
    #   session-placement: path # path / query / cookie / header
    #   session-key: ""
    #   seq-placement: path # path / query / cookie / header
    #   seq-key: ""
    #   uplink-data-placement: body # body / cookie / header
    #   uplink-data-key: ""
    #   sc-max-buffered-posts: 30
    #   sc-stream-up-server-secs: "20-80"
    #   sc-max-each-post-bytes: 1000000
    # decryption: "mlkem768x25519plus.native.600s.<X25519 私钥>.<ML-KEM-768 种子>" # VLESS Encryption 服务端配置
    # certificate: ./server.crt # 证书 PEM 文本，或主目录内的证书路径
    # private-key: ./server.key # 私钥 PEM 文本，或主目录内的私钥路径
    # client-auth-type: "" # mTLS，见通用字段「TLS 字段」
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
    reality-config:
      dest: test.com:443
      private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
      short-id:
        - 0123456789abcdef
      server-names:
        - test.com
      # max-time-difference: 0 # 单位微秒
      # proxy: "" # 回落目标经哪个出站连接
      limit-fallback-upload: # 未通过验证的回落连接限速
        after-bytes: 0 # 传输指定字节后开始限速
        bytes-per-sec: 0 # 基准速率（字节/秒），0 表示不启用
        burst-bytes-per-sec: 0 # 突发速率（字节/秒）
      limit-fallback-download:
        after-bytes: 0
        bytes-per-sec: 0
        burst-bytes-per-sec: 0
    # shadow-tls: # 见通用字段「安全封装」
    #   enable: true
    #   version: 3
    #   users:
    #     - name: shadow-tls-user
    #       password: shadow-tls-password
    #   handshake:
    #     dest: www.example.com:443
    # jls-config: # 见通用字段「安全封装」
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: www.example.com:443
    # allow-insecure: false # 允许不开启 TLS 加密（仅用于有 nginx、Caddy 前置的情况）
    # mux-option: # 见通用字段「mux-option」
    #   padding: true
```

## [通用字段](./index.md)

TLS 字段见[通用字段](./index.md#tls)。
`reality-config`、`shadow-tls`、`jls-config` 与普通 TLS 互斥，只能启用一种，完整字段见[通用字段](./index.md#security)。

`allow-insecure` 不为 `true` 时，至少需要填写 `certificate` 和 `private-key`、`shadow-tls`、`jls-config`、`reality-config`、`decryption` 中的一项。

## 协议配置

### users

用户列表，必填。每项含 `uuid` 和可选的 `flow`（如 `xtls-rprx-vision`），`username` 可缺省。
匹配到的用户名可用于 `IN-USER` 规则。

`flow: xtls-rprx-vision` 的用户在 Listener 自身 TLS、`reality-config` 或 `jls-config` 的 TLS 1.3 record layer 之上，或 `decryption` 之上使用 Vision；不带 flow 的请求同样接受。
配置 `ws-path`、`grpc-service-name` 或 `xhttp-config` 传输层时，Vision 只在 `decryption` 之上成立；`shadow-tls` 之上同样只经 `decryption`。

### decryption

VLESS Encryption 服务端配置，以 `mlkem768x25519plus` 开头。
含外观模式（`native`/`xorpub`/`random`）、ticket 有效期、可选 padding 及 X25519 私钥与 ML-KEM-768 种子（可串联多个）。

可单独使用，也可与 TLS、`reality-config`、`shadow-tls`、`ws-path`、`grpc-service-name` 组合。
`none` 或留空表示不启用。

### xhttp-config

XHTTP 传输层配置，`path`、`host`、`mode` 均为空时不开启。
`mode` 可选值 `auto`/`stream-one`/`stream-up`/`packet-up`，支持 HTTP/1.1 和 HTTP/2。
其余字段为填充与会话放置选项，取值见示例注释。

### ws-path / grpc-service-name

传输层字段，见[通用字段](./index.md#carriers)。

### allow-insecure

允许在没有 TLS 或其他安全封装时提供服务，默认 `false`。
