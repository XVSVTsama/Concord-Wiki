# Hysteria2 Realm

Hysteria2 Realm 会合（rendezvous）服务，供 Hysteria2 入站和出站 `realm-opts` 的 `server-url` 指向。
经 HTTP/1.1 提供服务。配置 TLS 时为 HTTPS，否则为明文 HTTP。

```{.yaml linenums="1"}
listeners:
  - name: hysteria2-realm-in-1
    type: hysteria2-realm
    port: 10820
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    token: public
    max-realms: 65536 # Realm 总数上限，0 表示不限
    max-realms-per-ip: 4 # 单个客户端 IP 的 Realm 上限，0 表示不限
    trusted-proxy-header: "" # 读取真实客户端 IP 的请求头，如 X-Forwarded-For
    realm-name-pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$" # Realm 名称须匹配的正则
    # certificate: ./server.crt # 证书 PEM 文本，或主目录内的证书路径
    # private-key: ./server.key # 私钥 PEM 文本，或主目录内的私钥路径
    # client-auth-type: "" # mTLS，见通用字段「TLS 字段」
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
```

## [通用字段](./index.md)

TLS 字段见[通用字段](./index.md#tls)。

## 协议配置

### token

访问令牌，必填。`realm-opts` 一侧填写相同的 `token`。

### max-realms

Realm 总数上限，默认 `65536`，`0` 表示不限。

### max-realms-per-ip

单个客户端 IP 可注册的 Realm 上限，默认 `4`，`0` 表示不限。

### trusted-proxy-header

读取真实客户端 IP 的请求头，如 `X-Forwarded-For`。留空时使用连接来源 IP。只有在可信反向代理会覆盖并清理该请求头时才应启用；读取到的 IP 用于计算每个 IP 的 Realm 配额。


### realm-name-pattern

Realm 名称须匹配的正则表达式，默认 `^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`。
