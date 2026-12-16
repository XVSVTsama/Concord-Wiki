# Mieru

```{.yaml linenums="1"}
proxies:
  - name: mieru
    type: mieru
    server: server
    port: 2999
    # port-range: 2090-2099
    transport: TCP
    username: user
    password: password
    multiplexing: MULTIPLEXING_LOW
    handshake-mode: HANDSHAKE_STANDARD
    traffic-pattern: ""
```

[通用字段](./index.md)

## username / password

必须，认证用户名与密码。

## port-range

端口范围，如 `2090-2099`。`port` 与 `port-range` 恰好填写一项。

## transport

必须，传输协议，可选值 `TCP`/`UDP`。

## multiplexing

多路复用等级，可选值 `MULTIPLEXING_OFF`/`MULTIPLEXING_DEFAULT`/`MULTIPLEXING_LOW`/`MULTIPLEXING_MIDDLE`/`MULTIPLEXING_HIGH`，默认 `MULTIPLEXING_LOW`（`MULTIPLEXING_DEFAULT` 同）。`MULTIPLEXING_OFF` 关闭多路复用。

## handshake-mode

握手模式，可选值 `HANDSHAKE_DEFAULT`/`HANDSHAKE_STANDARD`/`HANDSHAKE_NO_WAIT`。`HANDSHAKE_DEFAULT` 与 `HANDSHAKE_STANDARD`（默认）等待握手完成；`HANDSHAKE_NO_WAIT` 启用 0-RTT 握手。

## traffic-pattern

base64 字符串，用于微调网络行为，空字符串为默认行为。格式见 [mieru 官方文档](https://github.com/enfein/mieru/blob/main/docs/traffic-pattern.md)。
