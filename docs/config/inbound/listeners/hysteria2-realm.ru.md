# Hysteria2 Realm

Служба встреч (rendezvous) Hysteria2 Realm, на которую указывает `server-url` в `realm-opts` входящих и исходящих подключений Hysteria2.
Обслуживается по HTTP/1.1: HTTPS при настроенном TLS, иначе открытый HTTP.

```{.yaml linenums="1"}
listeners:
  - name: hysteria2-realm-in-1
    type: hysteria2-realm
    port: 10820
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    token: public
    max-realms: 65536 # максимальное общее число Realm, 0 — без ограничения
    max-realms-per-ip: 4 # лимит Realm на один IP клиента, 0 — без ограничения
    trusted-proxy-header: "" # заголовок запроса, из которого читается настоящий IP клиента, например X-Forwarded-For
    realm-name-pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$" # регулярное выражение, которому должно соответствовать имя Realm
    # certificate: ./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    # private-key: ./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #...
    #   -----END ECH KEYS-----
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls).

## Настройки протокола

### token

Токен доступа, обязательно. На стороне `realm-opts` указывается тот же `token`.

### max-realms

Максимальное общее число Realm; по умолчанию `65536`, `0` — без ограничения.

### max-realms-per-ip

Максимальное число Realm, которое может зарегистрировать один IP клиента; по умолчанию `4`, `0` — без ограничения.

### trusted-proxy-header

Заголовок запроса, из которого читается настоящий IP клиента, например `X-Forwarded-For`. При пустом значении используется IP источника соединения.
Указывайте только тогда, когда служба находится за доверенным обратным прокси.

### realm-name-pattern

Регулярное выражение, которому должно соответствовать имя Realm; по умолчанию `^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`.
