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

## username / password

Имя пользователя и пароль аутентификации SOCKS5.

## tls

Включает TLS снаружи соединения SOCKS5. По умолчанию отключено.

Поля TLS см. в разделе [Конфигурация TLS](./tls.md): `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`.

## udp

Передаёт UDP через UDP ASSOCIATE. По умолчанию отключено.
