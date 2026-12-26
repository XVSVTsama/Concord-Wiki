# SOCKS

```{.yaml linenums="1"}
listeners:
  - name: socks-in
    type: socks
    port: 7891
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

是否启用 UDP（SOCKS5 UDP ASSOCIATE），缺省为 `true`。

### users

用户验证列表，每个条目包含 `username` 与 `password`。
不填写时沿用全局[用户验证](../port.md#authentication)；写成列表后以本 Listener 为准，其中 `users: []` 表示不验证。
认证通过的用户名可用于 `IN-USER` 规则。
