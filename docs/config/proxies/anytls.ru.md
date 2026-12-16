# AnyTLS

TLS принудительно включён.

```{.yaml linenums="1"}
proxies:
- name: anytls
  type: anytls
  server: 1.2.3.4
  port: 443
  password: "password"
  client-fingerprint: chrome
  udp: true
  # client-metadata: ""
  # disable-reuse: false
  idle-session-check-interval: 30
  idle-session-timeout: 30
  min-idle-session: 0
  sni: "example.com"
  alpn:
    - h2
    - http/1.1
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"
```

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## password

Обязательно. Пароль AnyTLS.

## client-metadata

Метаданные клиента, отправляемые серверу с соединением как `client=<значение>`; если не заданы, всё равно отправляется `client=` (пустое значение).

## disable-reuse

При включении существующие сессии не используются повторно, и каждое соединение создаёт новую сессию. По умолчанию отключено.

## idle-session-check-interval

Интервал проверки простаивающих сессий. По умолчанию: `30` секунд.

## idle-session-timeout

При проверке закрываются сессии, простаивающие дольше этого значения. По умолчанию: `30` секунд.

## min-idle-session

Минимальное число простаивающих сессий, остающихся открытыми при проверке. По умолчанию: `0`.
