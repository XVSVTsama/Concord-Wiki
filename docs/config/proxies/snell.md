# Snell

```{.yaml linenums="1"}
proxies:
- name: "snell"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # userkey: per-user-client-id # v6 only; sent as the Snell ClientID
  # version: 4 # support 1/2/3/4/5/6
  # udp: true # support UDP on version 3/4/5/6
  # reuse: false # v4/5/6 only
  # mode: default # v6 only, default / unshaped / unsafe-raw, must match the server
  # obfs-opts:
  #   mode: http # http/tls/shadow-tls/jls（v6 不可用 http/tls）
  #   host: bing.com

- name: "snell-shadow-tls"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # version: 4
  # udp: true
  # reuse: false
  # client-fingerprint: chrome
  obfs-opts:
     mode: shadow-tls
     host: bing.com
     password: "shadow_tls_password"
     version: 2
     alpn: ["h2"]

- name: "snell-jls"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # version: 4
  # client-fingerprint: chrome
  obfs-opts:
    mode: jls
    host: bing.com
    username: jls-user
    password: "jls_password"

```

[通用字段](./index.md)

## psk

必须，Snell 预共享密钥；v6 时长度须为 12–255 字节

## userkey

v6 专属，Snell 客户端标识（ClientID），最长 255 字节，随连接发送，用于服务端区分用户

## version

Snell 版本，支持 `1`/`2`/`3`/`4`/`5`/`6`，仅 v3/4/5/6 支持 UDP（需同时设置通用字段 `udp: true`），默认 `1`

## reuse

v4/5/6 可选，启用 CONNECT_V2 连接复用帧格式，默认关闭。每条连接仍新建。

## mode

v6 专属，可选 `default`/`unshaped`/`unsafe-raw`，需与服务端一致，默认 `default`

## client-fingerprint

`shadow-tls`/`jls` 混淆握手使用的客户端 TLS 指纹，取值见 [TLS 配置](./tls.md#client-fingerprint)

## obfs-opts

Snell 混淆设置

### obfs-opts.mode

Snell 混淆模式，可选 `http`/`tls`/`shadow-tls`/`jls`（v6 不可用 `http`/`tls`）；不填则无混淆

### obfs-opts.host

混淆域名，默认 `bing.com`。`shadow-tls`/`jls` 时为握手目标域名，必须填写。

### obfs-opts.password

混淆密码，`mode: shadow-tls` 时为 ShadowTLS 密码，`mode: jls` 时为 JLS 密码（与 `obfs-opts.username` 配合）；仅这两种模式时填写

### obfs-opts.version

ShadowTLS 版本，支持 `1`/`2`/`3`，仅 `mode: shadow-tls` 时填写，默认 `2`

### obfs-opts.alpn

握手 ALPN（字符串数组），默认 `[h2, http/1.1]`，仅 `mode: shadow-tls`/`jls` 时填写

### obfs-opts.username

JLS 用户名，仅 `mode: jls` 时填写；密码填在 `obfs-opts.password`
