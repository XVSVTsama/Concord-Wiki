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

Слой шифрования Shadowsocks из trojan-go.

### ss-opts.enabled

Включает этот слой шифрования. По умолчанию отключено.

### ss-opts.method

Метод шифрования; пустое значение означает `aes-128-gcm`. Возможные значения: `dummy`/`aes-128-gcm`/`aes-256-gcm`/`aes-128-ccm`/`aes-256-ccm`/`chacha20-ietf-poly1305`/`xchacha20-ietf-poly1305`/`rc4-md5`/`aes-128-ctr`/`aes-192-ctr`/`aes-256-ctr`/`aes-128-cfb`/`aes-192-cfb`/`aes-256-cfb`/`chacha20-ietf`/`chacha20`/`xchacha20`. Методы AEAD можно также писать в форме `aead_...`, например `aead_aes_128_gcm`. Регистр не учитывается.

### ss-opts.password

Пароль этого слоя шифрования.

## network

Транспортный уровень. По умолчанию: `tcp`. Возможные значения: `tcp`/`ws`/`httpupgrade`/`grpc`/`xhttp`; см. [Конфигурация транспортного уровня](./transport.md).
