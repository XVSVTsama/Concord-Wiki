# Mieru

```{.yaml linenums="1"}
listeners:
  - name: mieru-in-1
    type: mieru
    port: 10823 # 支持端口范围写法，如 200,302 或 401-429
    listen: 0.0.0.0
    # routing-mark: 0 # 为监听 socket 设置 routing-mark（仅 Linux / Android）
    transport: TCP # TCP / UDP
    users:
      username1: password1
      username2: password2
    # traffic-pattern: "" # base64 字符串，用于微调网络行为
    # user-hint-is-mandatory: false
    # tcp-idle-timeout: 1800
```

## [通用字段](./index.md)

## 协议配置

### transport

必填的底层传输方式，只能写 `TCP` 或 `UDP`。

`port` 也必须填写；端口范围同样可用。

### users

必填且至少包含一个用户的映射，采用 `用户名: 密码` 写法。
认证通过的用户名可用于 `IN-USER` 规则。

### traffic-pattern

Base64 字符串，用来微调低熵表现、TCP 分片等网络行为；留空时使用默认行为。

### user-hint-is-mandatory

设为 `true` 后，客户端没有发送用户提示就会被拒绝连接；默认 `false`。

### tcp-idle-timeout

上行和下行同时空闲达到该秒数后，底层 TCP 连接会被关闭。
默认 `0` 表示不设置；一旦设置，最小值为 `60`。
