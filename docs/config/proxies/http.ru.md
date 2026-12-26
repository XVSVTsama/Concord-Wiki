# HTTP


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

## username

Имя пользователя для аутентификации при подключении к HTTP-прокси.

## password

Пароль для аутентификации при подключении к HTTP-прокси.

## tls

При включении подключение к прокси идёт по TLS, то есть используется HTTPS-прокси; по умолчанию выключено.

Связанные поля TLS: `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`; подробнее см. в разделе [Конфигурация TLS](./tls.md).

## headers

Дополнительные заголовки запроса, отправляемые при подключении к прокси: ключ — имя заголовка, значение — строка.
