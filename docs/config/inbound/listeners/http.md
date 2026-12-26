# HTTP

```{.yaml linenums="1"}
listeners:
  - name: http-in
    type: http
    port: 7890
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    users:
      - username: username1
        password: password1
```

## [通用字段](./index.md)

## 协议配置

### users

本 Listener 的认证账号列表，每个元素都需要 `username` 和 `password` 两项。
如果省略这个字段，就使用全局的[用户验证](../port.md#authentication)；写成列表后，认证就完全以这里为准，其中 `users: []` 表示不做验证。
认证成功的用户名可用于 `IN-USER` 规则。
