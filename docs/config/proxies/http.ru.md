# HTTP

Только TCP.

```{.yaml linenums="1"}
proxies:
- name: "http"
  type: http
  server: server
  port: 443
  # username: username
  # password: "password"
  # tls: true # https
  # sni: custom.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # headers:
  #   User-Agent: "example"
```

[Общие поля](./index.md)

## username / password

Имя пользователя и пароль аутентификации прокси.

## tls

Включает TLS (HTTPS-прокси). По умолчанию отключено.

Поля TLS см. в разделе [Конфигурация TLS](./tls.md): `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`.

## headers

Заголовки запроса, добавляемые при подключении к прокси; ключи — имена заголовков, значения — строки.
