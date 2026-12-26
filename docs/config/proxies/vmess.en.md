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

Required; the VMess user ID.

## alterId

Enables the legacy protocol when the value is not `0`; default `0`.

## cipher

Required; specifies the encryption algorithm. Supports `auto`, `none`, `zero`, `aes-128-gcm`, `aes-128-cfb`, and `chacha20-poly1305`; `auto` chooses between `aes-128-gcm` and `chacha20-poly1305` according to the runtime platform.

## packet-encoding

Encoding method for UDP packets; can be `packetaddr`, `packet` (packet-addr encoding), or `xudp`; if not filled in, the original encoding is kept.

## packet-addr

Whether to use packet-addr as the UDP encoding (if `xudp` is also enabled, `xudp` takes precedence); disabled by default.

## xudp

Whether to use XUDP encoding; takes precedence over `packet-addr` and `packet-encoding: packetaddr`; disabled by default.

## global-padding

Protocol parameter; when enabled, data is randomly padded in traffic. Disabled by default. It is effective only with AEAD encryption (`cipher` is `auto`, `aes-128-gcm`, or `chacha20-poly1305`), and is ignored for `none`, `zero`, and `aes-128-cfb`.

## authenticated-length

Protocol parameter; when enabled, encrypts the length field. Disabled by default. Like the previous option, it is effective only with AEAD encryption (`cipher` is `auto`, `aes-128-gcm`, or `chacha20-poly1305`), and has no effect for `none`, `zero`, and `aes-128-cfb`.

## network

Specifies the transport layer; default `tcp`. Can be `tcp`, `ws`, `httpupgrade`, `http`, `h2`, `grpc`, or `xhttp`; see [Transport Configuration](./transport.md) for details.
