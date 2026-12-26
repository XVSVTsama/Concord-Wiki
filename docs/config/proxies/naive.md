# NaiveProxy {#naiveproxy}

NAIVE 通过 HTTP/2 CONNECT 建立隧道；将 `quic` 设为 `true` 后改用 HTTP/3，TLS 始终启用。

```{.yaml linenums="1"}
proxies:
- name: "naive"
  type: naive
  server: server
  port: 443
  username: username
  password: "password"
  # quic: false
  # udp: true
  # udp-over-tcp: true
  # udp-over-tcp-version: 2
  # insecure-concurrency: 1
  # headers:
  #   X-Foo: bar
  # stream-receive-window: 1048576
  # quic-session-receive-window: 2097152
  # quic-congestion-control: bbr
  # sni: example.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # ech-opts:
  #   enable: true
```

[通用字段](./index.md)

## username

用于 NaiveProxy 认证的用户名。

## password

用于 NaiveProxy 认证的密码。

## quic

是否使用 HTTP/3（QUIC）。开启时走 QUIC，否则使用 HTTP/2，默认关闭。

## udp

只有把通用字段 `udp` 设为 `true`，同时再设置 `udp-over-tcp: true`，节点才支持 UDP。

## udp-over-tcp

同样需要与 `udp: true` 搭配；两者都打开后，UDP 流量经 UDP-over-TCP 承载。

## udp-over-tcp-version

UDP-over-TCP 使用的协议版本，可选 `1` 或 `2`，默认 `2`。

## insecure-concurrency

同时维持的并行连接数量，默认 `1`；新隧道会依次分配给这些连接，取值小于 `1` 时按 `1` 计算。

## headers

发送 CONNECT 请求时附加的头，键是头名，值是字符串。

## stream-receive-window

HTTP/2 下每条流的接收窗口大小（字节）。填写 `0` 或省略时采用默认值 128 MiB。

## quic-session-receive-window

QUIC 会话的接收窗口大小（字节）。`0` 或未配置时使用默认值；仅在 `quic: true` 时生效。

## quic-congestion-control

QUIC 使用的拥塞控制算法，可选 `bbr`、`cubic`、`reno`。留空时采用默认算法；仅在 `quic: true` 时有效。

## TLS 字段

`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`ech-opts` 等 TLS 选项见 [TLS 配置](./tls.md)。
