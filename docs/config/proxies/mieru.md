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

## username

必填，认证使用的用户名。

## password

必填，认证使用的密码。

## port-range

端口区间，例如 `2090-2099`；`port` 与 `port-range` 必须二选一，不能同时填写或都留空。

## transport

必填，指定承载流量所用的传输协议，可为 `TCP` 或 `UDP`。

## multiplexing

多路复用级别，可取 `MULTIPLEXING_OFF`、`MULTIPLEXING_DEFAULT`、`MULTIPLEXING_LOW`、`MULTIPLEXING_MIDDLE`、`MULTIPLEXING_HIGH`，默认 `MULTIPLEXING_LOW`（`MULTIPLEXING_DEFAULT` 等价）；`MULTIPLEXING_OFF` 表示关闭多路复用。

## handshake-mode

握手模式，可选 `HANDSHAKE_DEFAULT`、`HANDSHAKE_STANDARD`、`HANDSHAKE_NO_WAIT`。`HANDSHAKE_DEFAULT` 与默认的 `HANDSHAKE_STANDARD` 都会等待握手结束，`HANDSHAKE_NO_WAIT` 则使用 0-RTT 握手。

## traffic-pattern

一个 base64 字符串，用来微调协议的网络行为，留空即采用默认表现。具体格式参见 [mieru 的 traffic-pattern 说明](https://github.com/enfein/mieru/blob/main/docs/traffic-pattern.md)。
