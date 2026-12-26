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

必填，VMess 用户 ID。

## alterId

取值不为 `0` 时启用旧版协议，默认 `0`。

## cipher

必填，指定加密算法。支持 `auto`、`none`、`zero`、`aes-128-gcm`、`aes-128-cfb`、`chacha20-poly1305`；其中 `auto` 会根据运行平台在 `aes-128-gcm` 与 `chacha20-poly1305` 之间选择。

## packet-encoding

UDP 包的编码方式，可选 `packetaddr`、`packet`（packet-addr 编码）、`xudp`；不填写时保持原始编码。

## packet-addr

是否采用 packet-addr 作为 UDP 编码（若同时开启了 `xudp`，以 `xudp` 为准），默认关闭。

## xudp

是否使用 XUDP 编码，优先级高于 `packet-addr` 和 `packet-encoding: packetaddr`，默认关闭。

## global-padding

协议参数，开启后会在流量中随机填充数据，默认关闭。它只在 AEAD 加密（`cipher` 为 `auto`、`aes-128-gcm` 或 `chacha20-poly1305`）时有效，`none`、`zero`、`aes-128-cfb` 下会被忽略。

## authenticated-length

协议参数，开启后对长度字段做加密，默认关闭。和上一项一样，仅 AEAD 加密（`cipher` 为 `auto`、`aes-128-gcm`、`chacha20-poly1305`）时生效，`none`、`zero`、`aes-128-cfb` 下无效。

## network

指定传输层，默认 `tcp`，可选 `tcp`、`ws`、`httpupgrade`、`http`、`h2`、`grpc`、`xhttp`，详见[传输层配置](./transport.md)。
