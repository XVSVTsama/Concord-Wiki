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
  #   mode: http # http/tls/shadow-tls/jls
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
     # fingerprint: xxxx
     # skip-cert-verify: true
     # name-cert-verify: example.com
     # certificate: cert.pem
     # private-key: key.pem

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

必填，Snell 的预共享密钥。使用 v6 时，长度必须在 12 到 255 字节之间。

## userkey

仅 v6 支持，作为 Snell 客户端标识（ClientID），最长 255 字节。它随连接一起发送，供服务端区分不同用户。

## version

Snell 协议版本，可取值 `1`、`2`、`3`、`4`、`5`、`6`，默认 `1`。只有 v3 及以后（v3/4/5/6）能承载 UDP，并且还需要把通用字段 `udp` 设为 `true`。

## reuse

可用于 v4/5/6，开启后使用 CONNECT_V2 的复用帧格式，默认关闭；开启后每条连接依然是新建的。

## mode

v6 专属，可取值 `default`、`unshaped`、`unsafe-raw`，默认 `default`；配置必须与服务端一致。

## client-fingerprint

在 `shadow-tls` 或 `jls` 混淆握手时使用的客户端 TLS 指纹，取值参见 [TLS 配置](./tls.md#client-fingerprint)。

## obfs-opts

控制 Snell 的混淆层。

### obfs-opts.mode

Snell 的混淆方式，可填 `http`、`tls`（要求 `version` 为 1–5）、`shadow-tls` 或 `jls`；不填写就不启用混淆。

### obfs-opts.host

混淆使用的域名，默认 `bing.com`。当模式为 `shadow-tls` 或 `jls` 时，它表示握手的目标域名，必须显式填写。

### obfs-opts.password

混淆层的密码，只在 `mode` 为 `shadow-tls` 或 `jls` 时使用。

`shadow-tls` 模式下它是 ShadowTLS 密码，`jls` 模式下则是 JLS 密码，后者需要搭配 `obfs-opts.username`。

### obfs-opts.version

ShadowTLS 的版本，可取 `1`、`2`、`3`，默认 `2`；仅在 `mode: shadow-tls` 时填写。

### obfs-opts.alpn

混淆握手使用的 ALPN（字符串数组），默认 `[h2, http/1.1]`；只适用于 `shadow-tls` 和 `jls` 模式。

### obfs-opts.username

JLS 认证用户名，仅 `mode: jls` 时需要；对应密码填写在 `obfs-opts.password`。

### obfs-opts.fingerprint

校验 ShadowTLS 握手证书所用的指纹，仅 `mode: shadow-tls` 时填写，含义见 [TLS 配置](./tls.md)。

### skip-cert-verify

是否让 ShadowTLS 握手跳过证书校验，仅 `mode: shadow-tls` 时填写，含义见 [TLS 配置](./tls.md)。

### name-cert-verify

ShadowTLS 握手时校验证书名称的选项，仅 `mode: shadow-tls` 时填写，含义见 [TLS 配置](./tls.md)。

### certificate

ShadowTLS 握手中使用的客户端证书，仅 `mode: shadow-tls` 时填写，含义见 [TLS 配置](./tls.md)。

### private-key

ShadowTLS 握手使用的客户端私钥，仅 `mode: shadow-tls` 时填写，含义见 [TLS 配置](./tls.md)。
