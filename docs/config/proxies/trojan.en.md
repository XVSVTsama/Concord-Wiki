# Trojan

Trojan must use TLS and cannot have it disabled.

```{.yaml linenums="1"}
proxies:
- name: "trojan"
  type: trojan
  server: server
  port: 443
  password: "password"
  udp: true

  sni: example.com
  alpn:
  - h2
  - http/1.1
  # client-fingerprint: random
  # fingerprint: xxxx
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
  # ss-opts:
  #   enabled: false
  #   method: aes-128-gcm
  #   password: "password"

  network: tcp

  smux:
    enabled: false
```

[Common Fields](./index.md)

[TLS Fields](./tls.md)

## password

Required; the authentication password for the Trojan server.

## ss-opts

Adds trojan-go's Shadowsocks encryption layer on top of Trojan.

### ss-opts.enabled

Whether to enable this encryption layer; disabled by default.

### ss-opts.method

Specifies the encryption algorithm; when left empty, `aes-128-gcm` is used. Allowed values are `dummy`, `aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`, `rc4-md5`, `aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20-ietf`, `chacha20`, `xchacha20`; AEAD algorithms can also be written in forms such as `aead_aes_128_gcm` using the `aead_...` form, case-insensitively.

`AES-192-GCM`, `AES-192-CCM`, `CHACHA8-IETF-POLY1305` and `XCHACHA8-IETF-POLY1305` are not supported, compared case-insensitively.

### ss-opts.password

Password used by the Shadowsocks encryption layer.

## network

Specifies the transport layer; default `tcp`. Can be `tcp`, `ws`, `httpupgrade`, `grpc`, or `xhttp`; see [Transport Configuration](./transport.md) for details.

When `network` is `ws` and a `client-fingerprint` other than `none`, `jls-opts`, or `shadow-tls-opts` is set, the client's TLS ClientHello always includes `http/1.1` in ALPN even when `alpn` is set.
