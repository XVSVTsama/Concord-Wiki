# Mieru

```{.yaml linenums="1"}
proxies:
  - name: mieru
    type: mieru
    server: server
    port: 2999
    port-range: 2090-2099
    transport: TCP
    username: user
    password: password
    multiplexing: MULTIPLEXING_LOW
    handshake-mode: HANDSHAKE_STANDARD
    traffic-pattern: ""
```

[通用字段](./index.md)

## username / password

必须，字符串。认证用户名与密码。

## port-range

字符串，如 `2090-2099`。端口范围；`port` 与 `port-range` 至少填写一项

## transport

必须，字符串。传输协议，可选 `TCP`/`UDP`。UDP 传输不能同时设置 `dialer-proxy`

## multiplexing

字符串。多路复用等级，可选 `MULTIPLEXING_OFF`/`MULTIPLEXING_LOW`/`MULTIPLEXING_MIDDLE`/`MULTIPLEXING_HIGH`，默认 `MULTIPLEXING_LOW`；`MULTIPLEXING_OFF` 关闭多路复用

## handshake-mode

字符串。握手模式，`HANDSHAKE_STANDARD`（默认）等待握手完成；`HANDSHAKE_NO_WAIT` 启用 0-RTT 握手。

## traffic-pattern

base64 字符串，用于微调网络行为，格式参考 [mieru 官方文档](https://github.com/enfein/mieru/blob/main/docs/traffic-pattern.md)
