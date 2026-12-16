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

传输方式，必填，可选值 `TCP`/`UDP`。

`port` 必填，支持端口范围写法。

### users

用户配置，必填且不能为空，格式为 `用户名: 密码`。
匹配到的用户名可用于 `IN-USER` 规则。

### traffic-pattern

base64 字符串，用于微调网络行为（低熵与 TCP 分片等），留空使用默认行为。

### user-hint-is-mandatory

开启后，客户端不发送用户提示时拒绝连接，默认 `false`。

### tcp-idle-timeout

上行和下行同时空闲该秒数后关闭底层 TCP 连接。
默认 `0`（不设置），设置时最小值为 `60`。
