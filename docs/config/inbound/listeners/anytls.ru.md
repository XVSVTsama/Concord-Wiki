# AnyTLS

```{.yaml linenums="1"}
listeners:
  - name: anytls-in-1
    type: anytls
    port: 10818
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    users:
      username1: password1
      username2: password2
    certificate: ./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    private-key: ./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
    # shadow-tls: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   version: 3
    #   users:
    #     - name: shadow-tls-user
    #       password: shadow-tls-password
    #   handshake:
    #     dest: www.example.com:443
    # jls-config: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: www.example.com:443
    # allow-insecure: false # разрешить работу без шифрования TLS (только когда перед сервером стоят nginx или Caddy)
    padding-scheme: ""
```

## [Общие поля](./index.md)

Полное описание полей TLS см. в [общих полях](./index.md#tls). `shadow-tls` и `jls-config` взаимоисключающи с обычным TLS; из трёх можно включить только одно; список полей см. в [общих полях](./index.md#security).

Если `allow-insecure` не равен `true`, необходимо настроить хотя бы одно из: `certificate` вместе с `private-key`, `shadow-tls` или `jls-config`.

## Настройки протокола

### users

Таблица пользователей, записывается как `имя пользователя: пароль`. Имя пользователя, прошедшее аутентификацию, можно использовать в правилах `IN-USER`.

### padding-scheme

Строка схемы заполнения; если не указана, используется схема по умолчанию.
Описание формата см. в [документации протокола AnyTLS](https://github.com/anytls/anytls-go/blob/main/docs/protocol.md#cmdupdatepaddingscheme).

### allow-insecure

При значении `true` разрешает предоставлять службу даже без TLS или другой защитной обёртки; по умолчанию `false`.
