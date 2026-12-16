# Mixed

混合入站，同一端口同时支持 HTTP 转发、HTTPS 的 CONNECT 隧道与 SOCKS5 协议。
可以使用任何支持 HTTP 或 SOCKS 代理的程序连接到这个端口。

```{.yaml linenums="1"}
listeners:
  - name: mixed-in
    type: mixed
    port: 7892
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    udp: true
    users:
      - username: username1
        password: password1
```

## [通用字段](./index.md)

## 协议配置

### udp

是否监听 UDP（SOCKS5 UDP ASSOCIATE），默认 `true`。

### users

用户验证列表，每项含 `username` 和 `password`。
不填写时遵循全局[用户验证](../port.md#authentication)。填写后以此处为准，`users: []` 表示不验证。
匹配到的用户名可用于 `IN-USER` 规则。
