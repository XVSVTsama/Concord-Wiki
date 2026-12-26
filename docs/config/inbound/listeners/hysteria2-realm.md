# Hysteria2 Realm

Hysteria2 Realm 是一个 rendezvous（会合）服务，供 Hysteria2 入站或出站的 `realm-opts.server-url` 指向。
它使用 HTTP/1.1：配置了 TLS 时对外提供 HTTPS，否则为明文 HTTP。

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

证书等 TLS 字段见[通用字段](./index.md#tls)。

## 协议配置

### token

必填的访问令牌；`realm-opts` 一侧要填写同样的 `token`。

### max-realms

Realm 总数的上限，默认 `65536`，写 `0` 表示不做限制。

### max-realms-per-ip

同一客户端 IP 能注册的 Realm 数量上限，默认 `4`，`0` 表示不限。

### trusted-proxy-header

用哪个请求头（例如 `X-Forwarded-For`）读取真实的客户端 IP；留空时采用 TCP 连接的来源地址。读到的 IP 会参与每个 IP 的 Realm 配额计算。


### realm-name-pattern

Realm 名称必须匹配的正则表达式，缺省为 `^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`。
