# AnyTLS

Этот узел всегда использует TLS; включать его через поле `tls` не нужно.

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

Обязательное поле: пароль для аутентификации AnyTLS.

## client-metadata

Клиентские метаданные, отправляемые серверу с каждым соединением, в виде `client=<значение>`. Даже если этот параметр не указан, в запросе всё равно будет `client=`, только с пустым значением.

## disable-reuse

При включении существующие сессии больше не переиспользуются, и для каждого соединения создаётся новая сессия; по умолчанию отключено.

## idle-session-check-interval

Период проверки простаивающих сессий, по умолчанию `30` секунд.

## idle-session-timeout

Во время проверки закрываются сессии, простаивающие дольше указанного значения; по умолчанию `30` секунд.

## min-idle-session

Минимальное количество простаивающих сессий, которое должно оставаться после проверки; по умолчанию `0`.
