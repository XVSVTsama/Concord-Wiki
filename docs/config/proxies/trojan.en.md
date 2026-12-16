# Trojan

TLS is forced on.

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

Required. The Trojan server password.

## ss-opts

The Shadowsocks AEAD encryption layer of trojan-go.

### ss-opts.enabled

Enables this encryption layer. Disabled by default.

### ss-opts.method

The encryption method. Possible values: `aes-128-gcm`/`aes-256-gcm`/`chacha20-ietf-poly1305`.

### ss-opts.password

The password for this encryption layer.

## network

The transport layer. Default: `tcp`. Possible values: `tcp`/`ws`/`httpupgrade`/`grpc`/`xhttp`; see [Transport Layer Configuration](./transport.md).
