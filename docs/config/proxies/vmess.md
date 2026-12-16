# VMess

```{.yaml linenums="1"}
proxies:
- name: "vmess"
  type: vmess
  server: server
  port: 443
  udp: true
  uuid: uuid
  alterId: 0
  cipher: auto
  # packet-encoding: packetaddr
  # packet-addr: false
  # xudp: false
  # global-padding: false
  # authenticated-length: false

  tls: true
  servername: example.com
  alpn:
  - h2
  - http/1.1
  # fingerprint: xxxx
  # client-fingerprint: chrome
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # reality-opts:
  #   public-key: xxxx
  #   short-id: xxxx
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"

  network: tcp

  smux:
    enabled: false
```

[通用字段](./index.md)

[TLS 字段](./tls.md)

## uuid

必须，VMess 用户 ID。

## alterId

不为 `0` 时启用旧协议，默认 `0`。

## cipher

必须，加密方法。可选值 `auto`/`none`/`zero`/`aes-128-gcm`/`aes-128-cfb`/`chacha20-poly1305`。`auto` 按平台选择 `aes-128-gcm` 或 `chacha20-poly1305`。

## packet-encoding

UDP 包编码，可选值 `packetaddr`/`packet`（packet-addr 编码）/`xudp`。不填则使用原始编码。

## packet-addr

使用 packet-addr UDP 编码（`xudp` 优先），默认关闭。

## xudp

使用 XUDP 编码，优先于 `packet-addr` 与 `packet-encoding: packetaddr`，默认关闭。

## global-padding

协议参数，启用后随机填充流量，默认关闭。仅 AEAD（`cipher: auto`/`aes-128-gcm`/`chacha20-poly1305`）时生效，`none`/`zero`/`aes-128-cfb` 时忽略。

## authenticated-length

协议参数，启用长度块加密，默认关闭。仅 AEAD（`cipher: auto`/`aes-128-gcm`/`chacha20-poly1305`）时生效，`none`/`zero`/`aes-128-cfb` 时忽略。

## network

传输层，默认 `tcp`。可选值 `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`，见[传输层配置](./transport.md)。
