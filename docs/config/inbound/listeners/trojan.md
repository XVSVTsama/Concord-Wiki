# Trojan

```{.yaml linenums="1"}
listeners:
  - name: trojan-in-1
    type: trojan
    port: 10819
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        password: password1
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
    # reality-config: # 与 certificate / private-key 互斥
    #   dest: test.com:443
    #   private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
    #   short-id:
    #     - 0123456789abcdef
    #   server-names:
    #     - test.com
    #   # max-time-difference: 0 # 单位微秒
    #   # proxy: "" # 回落目标经哪个出站连接
    #   limit-fallback-upload:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
    #   limit-fallback-download:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
    # ss-option: # 在 Trojan 之外再套一层 Shadowsocks
    #   enabled: false
    #   method: aes-128-gcm
    #   password: "example"
    # allow-insecure: false # 允许不开启 TLS 加密（仅用于有 nginx、Caddy 前置的情况）
    # mux-option: # 见通用字段「mux-option」
    #   padding: true
```

## [通用字段](./index.md)

TLS 字段见[通用字段](./index.md#tls)。
普通 TLS、`reality-config`、`shadow-tls`、`jls-config` 四者互斥，只能启用一种；完整字段见[通用字段](./index.md#security)。

如果 `allow-insecure` 不是 `true`，那么 `certificate` 与 `private-key`、`shadow-tls`、`jls-config`、`reality-config`、`ss-option` 至少要有一项配置，否则入站会被跳过。

## 协议配置

### users

用户列表，必填。每项必须有 `password`，`username` 可以省略；认证通过的用户名可用于 `IN-USER` 规则。

### ss-option

在 Trojan 之外多套一层 Shadowsocks；只有 `enabled: true` 才生效，并且此时 `password` 必须填写。
#### ss-option.method

`method` 可填 `aes-128-gcm`、`aes-256-gcm`、`aes-128-ccm`、`aes-256-ccm`、`chacha20-ietf-poly1305`、`xchacha20-ietf-poly1305` 等，也支持 `AEAD_AES_128_GCM` 这种写法。留空按 `aes-128-gcm` 处理。

### ws-path

WebSocket 传输的配置字段，见[通用字段](./index.md#carriers)。

### grpc-service-name

gRPC 传输的配置字段，见[通用字段](./index.md#carriers)。

### allow-insecure

设为 `true` 时，允许在没有 TLS 或其他安全封装的情况下提供服务；默认 `false`。
