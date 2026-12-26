# Trojan

Trojan обязательно использует TLS, отключить его нельзя.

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

Обязательное поле: пароль аутентификации сервера Trojan.

## ss-opts

Накладывает поверх Trojan слой шифрования Shadowsocks из trojan-go.

### ss-opts.enabled

Определяет, включать ли этот слой шифрования; по умолчанию отключено.

### ss-opts.method

Задаёт алгоритм шифрования; если оставить пустым, используется `aes-128-gcm`. Допустимые значения: `dummy`, `aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`, `rc4-md5`, `aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `chacha20-ietf`, `chacha20`, `xchacha20`; для AEAD-алгоритмов можно также использовать запись вида `aead_aes_128_gcm` (`aead_...`), регистр не важен.

`AES-192-GCM`, `AES-192-CCM`, `CHACHA8-IETF-POLY1305` и `XCHACHA8-IETF-POLY1305` не поддерживаются; сравнение выполняется без учёта регистра.

### ss-opts.password

Пароль для слоя шифрования Shadowsocks.

## network

Задаёт транспортный уровень, по умолчанию `tcp`; допустимые значения `tcp`, `ws`, `httpupgrade`, `grpc`, `xhttp`; подробнее см. в разделе [Конфигурация транспортного уровня](./transport.md).

Когда `network` равен `ws` и заданы `client-fingerprint` (кроме `none`), `jls-opts` или `shadow-tls-opts`, TLS ClientHello клиента всегда включает `http/1.1` в ALPN, даже если задан `alpn`.
