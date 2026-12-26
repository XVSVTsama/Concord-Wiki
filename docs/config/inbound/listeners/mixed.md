# Mixed

`mixed` 入站让同一个端口同时提供 HTTP 代理（包括 HTTPS 的 CONNECT 隧道）和 SOCKS5；因此只支持 HTTP 或只支持 SOCKS 的程序都能直接连接。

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

是否监听 UDP（按 SOCKS5 UDP ASSOCIATE 处理），默认 `true`。

### users

用户验证列表，每项需要 `username` 与 `password`。
没有这个字段时使用全局的[用户验证](../port.md#authentication)；写成列表后以本处为准，其中 `users: []` 表示不验证。
匹配到的用户名可用于 `IN-USER` 规则。
