# HTTP

HTTP(S) 代理入站。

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

用户验证列表，每项含 `username` 和 `password`。不填写时遵循全局[用户验证](../port.md#authentication)设置；填写后以此处为准；填写 `users: []` 表示该入站不验证。匹配到的用户名可用于 `IN-USER` 规则。
