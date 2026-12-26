# AnyTLS

```{.yaml linenums="1"}
listeners:
  - name: anytls-in-1
    type: anytls
    port: 10818
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    users:
      username1: password1
      username2: password2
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
    # allow-insecure: false # 允许不开启 TLS 加密（仅用于有 nginx、Caddy 前置的情况）
    padding-scheme: ""
```

## [通用字段](./index.md)

TLS 字段的完整说明在[通用字段](./index.md#tls)。`shadow-tls` 和 `jls-config` 与普通 TLS 互斥，三者中只能启用一种；字段列表见[通用字段](./index.md#security)。

当 `allow-insecure` 不是 `true` 时，`certificate` 与 `private-key` 这一对、`shadow-tls`、`jls-config` 至少要配置一项。

## 协议配置

### users

用户表，采用 `用户名: 密码` 的写法。认证通过的用户名可用于 `IN-USER` 规则。

### padding-scheme

填充方案的字符串；不填写时使用默认方案。
格式说明见 [AnyTLS 协议文档](https://github.com/anytls/anytls-go/blob/main/docs/protocol.md#cmdupdatepaddingscheme)。

### allow-insecure

设为 `true` 后，即使没有 TLS 或其他安全封装也允许提供服务；缺省为 `false`。
