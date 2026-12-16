# Trojan

TLS принудительно включён.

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

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## password

Обязательно. Пароль сервера Trojan.

## ss-opts

Слой шифрования Shadowsocks AEAD из trojan-go.

### ss-opts.enabled

Включает этот слой шифрования. По умолчанию отключено.

### ss-opts.method

Метод шифрования. Возможные значения: `aes-128-gcm`/`aes-256-gcm`/`chacha20-ietf-poly1305`.

### ss-opts.password

Пароль этого слоя шифрования.

## network

Транспортный уровень. По умолчанию: `tcp`. Возможные значения: `tcp`/`ws`/`httpupgrade`/`grpc`/`xhttp`; см. [Конфигурация транспортного уровня](./transport.md).
