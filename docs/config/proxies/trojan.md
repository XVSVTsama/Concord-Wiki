# Trojan

TLS 强制启用。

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

[通用字段](./index.md)

[TLS 字段](./tls.md)

## password

必须，Trojan 服务器密码。

## ss-opts

trojan-go 的 Shadowsocks 加密层。

### ss-opts.enabled

启用该加密层，默认关闭。

### ss-opts.method

加密方法，空时为 `aes-128-gcm`。可选值 `dummy`/`aes-128-gcm`/`aes-256-gcm`/`aes-128-ccm`/`aes-256-ccm`/`chacha20-ietf-poly1305`/`xchacha20-ietf-poly1305`/`rc4-md5`/`aes-128-ctr`/`aes-192-ctr`/`aes-256-ctr`/`aes-128-cfb`/`aes-192-cfb`/`aes-256-cfb`/`chacha20-ietf`/`chacha20`/`xchacha20`；AEAD 方法也可写 `aead_aes_128_gcm` 等 `aead_...` 形式。不区分大小写。

### ss-opts.password

该加密层的密码。

## network

传输层，默认 `tcp`。可选值 `tcp`/`ws`/`httpupgrade`/`grpc`/`xhttp`，见[传输层配置](./transport.md)。
