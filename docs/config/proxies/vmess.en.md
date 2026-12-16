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

[Common Fields](./index.md)

[TLS Fields](./tls.md)

## uuid

Required. The VMess user ID.

## alterId

When not `0`, the legacy protocol is enabled. Default: `0`.

## cipher

Required. The encryption method. Possible values: `auto`/`none`/`zero`/`aes-128-gcm`/`aes-128-cfb`/`chacha20-poly1305`. `auto` selects `aes-128-gcm` or `chacha20-poly1305` depending on the platform.

## packet-encoding

UDP packet encoding. Possible values: `packetaddr`/`packet` (packet-addr encoding)/`xudp`. If not set, the original encoding is used.

## packet-addr

Uses packet-addr UDP encoding (`xudp` takes precedence). Disabled by default.

## xudp

Uses XUDP encoding, taking precedence over `packet-addr` and `packet-encoding: packetaddr`. Disabled by default.

## global-padding

A protocol parameter; when enabled, traffic is randomly padded. Disabled by default. Takes effect only with AEAD (`cipher: auto`/`aes-128-gcm`/`chacha20-poly1305`); ignored with `none`/`zero`/`aes-128-cfb`.

## authenticated-length

A protocol parameter; enables length-block encryption. Disabled by default. Takes effect only with AEAD (`cipher: auto`/`aes-128-gcm`/`chacha20-poly1305`); ignored with `none`/`zero`/`aes-128-cfb`.

## network

The transport layer. Default: `tcp`. Possible values: `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`; see [Transport Layer Configuration](./transport.md).
