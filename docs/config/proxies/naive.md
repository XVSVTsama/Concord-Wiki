# NaiveProxy

基于 HTTP/2 CONNECT。`quic: true` 时改走 HTTP/3，TLS 强制启用。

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

## username / password

NaiveProxy 认证的用户名与密码。

## quic

启用后使用 HTTP/3（QUIC），否则使用 HTTP/2，默认关闭。

## udp / udp-over-tcp

同时设置通用字段 `udp: true` 与 `udp-over-tcp: true` 后才支持 UDP，经 UDP-over-TCP 传输。

## udp-over-tcp-version

UDP-over-TCP 协议版本，可选值 `1`/`2`，默认 `2`。

## insecure-concurrency

并行维护的连接数，默认 `1`。新隧道在这些连接之间轮流分配，小于 `1` 时按 `1` 处理。

## headers

CONNECT 请求附加的请求头，键为头名、值为字符串。

## stream-receive-window

HTTP/2 每条流的接收窗口，单位为字节。`0` 或不填时使用默认值（128 MiB）。

## quic-session-receive-window

QUIC 会话接收窗口，单位为字节。`0` 或不填时使用默认值，仅 `quic: true` 时生效。

## quic-congestion-control

QUIC 拥塞控制算法，可选值 `bbr`/`cubic`/`reno`。不填时使用默认算法，仅 `quic: true` 时生效。

## TLS 字段

`sni`、`skip-cert-verify`、`name-cert-verify`、`fingerprint`、`ech-opts` 见 [TLS 配置](./tls.md)。
