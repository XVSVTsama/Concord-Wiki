# Hysteria2 Realm

Hysteria2 Realm — это служба встречи (rendezvous), на которую ссылается `realm-opts.server-url` входящих или исходящих подключений Hysteria2.
Она использует HTTP/1.1: при настроенном TLS предоставляет HTTPS, иначе — открытый HTTP.

```{.yaml linenums="1"}
listeners:
  - name: hysteria2-realm-in-1
    type: hysteria2-realm
    port: 10820
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    token: public
    max-realms: 65536 # верхний предел общего числа Realm, 0 — без ограничения
    max-realms-per-ip: 4 # предел числа Realm на один IP клиента, 0 — без ограничения
    trusted-proxy-header: "" # заголовок запроса для чтения настоящего IP клиента, например X-Forwarded-For
    realm-name-pattern: "^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$" # регулярное выражение, которому должно соответствовать имя Realm
    # certificate: ./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    # private-key: ./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
```

## [Общие поля](./index.md)

Поля TLS, включая сертификаты, описаны в [общих полях](./index.md#tls).

## Настройки протокола

### token

Токен доступа, обязателен; на стороне `realm-opts` нужно указать тот же `token`.

### max-realms

Верхний предел общего числа Realm; по умолчанию `65536`, `0` означает отсутствие ограничения.

### max-realms-per-ip

Верхний предел числа Realm, которые может зарегистрировать один IP клиента; по умолчанию `4`, `0` означает без ограничения.

### trusted-proxy-header

Из какого заголовка запроса (например, `X-Forwarded-For`) читать настоящий IP клиента; если пусто, используется адрес источника TCP-соединения. Прочитанный IP участвует в расчёте квоты Realm на каждый IP.


### realm-name-pattern

Регулярное выражение, которому должны соответствовать имена Realm; по умолчанию `^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$`.
