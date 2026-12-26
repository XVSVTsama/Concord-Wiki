# Trojan

Trojan 必须使用 TLS，无法关闭。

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

必填，Trojan 服务端的认证密码。

## ss-opts

为 Trojan 外层叠加 trojan-go 的 Shadowsocks 加密层。

### ss-opts.enabled

是否启用这一层加密，默认关闭。

### ss-opts.method

指定加密算法；留空时使用 `aes-128-gcm`。可用值为 `dummy`、`aes-128-gcm`、`aes-256-gcm`、`aes-128-ccm`、`aes-256-ccm`、`chacha20-ietf-poly1305`、`xchacha20-ietf-poly1305`、`rc4-md5`、`aes-128-ctr`、`aes-192-ctr`、`aes-256-ctr`、`aes-128-cfb`、`aes-192-cfb`、`aes-256-cfb`、`chacha20-ietf`、`chacha20`、`xchacha20`；AEAD 算法也可以换成 `aead_aes_128_gcm` 这类 `aead_...` 写法，大小写不敏感。

`AES-192-GCM`、`AES-192-CCM`、`CHACHA8-IETF-POLY1305` 与 `XCHACHA8-IETF-POLY1305` 不受支持，比较时不区分大小写。

### ss-opts.password

Shadowsocks 加密层使用的密码。

## network

指定传输层，默认 `tcp`，可填 `tcp`、`ws`、`httpupgrade`、`grpc`、`xhttp`，详见[传输层配置](./transport.md)。

当 `network` 为 `ws`，且配置了非 `none` 的 `client-fingerprint`、`jls-opts` 或 `shadow-tls-opts` 时，客户端 TLS ClientHello 的 ALPN 会固定包含 `http/1.1`，即使填写了 `alpn`。
