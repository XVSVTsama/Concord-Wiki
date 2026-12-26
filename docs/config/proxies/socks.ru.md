# SOCKS5

```{.yaml linenums="1"}
proxies:
- name: "socks"
  type: socks5
  server: server
  port: 443
  # username: username
  # password: "password"
  # tls: true
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # udp: true
```

[Общие поля](./index.md)

## username

Имя пользователя для аутентификации SOCKS5.

## password

Пароль для аутентификации SOCKS5.

## tls

Определяет, включать ли TLS поверх соединения SOCKS5; по умолчанию отключено.

Связанные поля TLS: `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`; подробнее см. в разделе [Конфигурация TLS](./tls.md).

## udp

Передаёт UDP через UDP ASSOCIATE; по умолчанию отключено.
