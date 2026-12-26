# VMess

```{.yaml linenums="1"}
listeners:
  - name: vmess-in-1
    type: vmess
    port: 10814
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        uuid: 9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68
    # ws-path: "/" # 不为空时开启 WebSocket 传输层
    # grpc-service-name: "GunService" # 不为空时开启 gRPC 传输层
    certificate: ./server.crt # 证书 PEM 文本，或主目录内的证书路径
    private-key: ./server.key # 私钥 PEM 文本，或主目录内的私钥路径
    # client-auth-type: "" # mTLS，见通用字段「TLS 字段」
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
    # reality-config: # 与 certificate / private-key 互斥
    #   dest: test.com:443
    #   private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
    #   short-id:
    #     - 0123456789abcdef
    #   server-names:
    #     - test.com
    #   # max-time-difference: 0 # 单位微秒
    #   # proxy: "" # 回落目标经哪个出站连接
    #   limit-fallback-upload: # 未通过验证的回落连接限速
    #     after-bytes: 0 # 传输指定字节后开始限速
    #     bytes-per-sec: 0 # 基准速率（字节/秒），0 表示不启用
    #     burst-bytes-per-sec: 0 # 突发速率（字节/秒）
    #   limit-fallback-download:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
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
    # mux-option: # 见通用字段「mux-option」
    #   padding: true
```

## [通用字段](./index.md)

TLS 字段见[通用字段](./index.md#tls)。
`reality-config`、`shadow-tls`、`jls-config` 与普通 TLS 只能选一种；完整字段见[通用字段](./index.md#security)。

## 协议配置

### users

必填的用户列表，每项要提供 `uuid`，`username` 可以省略。
匹配到的用户名可用于 `IN-USER` 规则。

服务端在验证请求时采用 AEAD 方式。

### ws-path

WebSocket 传输的字段说明，见[通用字段](./index.md#carriers)。

### grpc-service-name

gRPC 传输的字段说明，见[通用字段](./index.md#carriers)。
