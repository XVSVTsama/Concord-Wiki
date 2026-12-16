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
    certificate:./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    private-key:./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert:./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #...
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
    # allow-insecure: false # разрешить работу без шифрования TLS (только за nginx/Caddy)
    padding-scheme: ""
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls).
`shadow-tls` и `jls-config` взаимоисключающи с обычным TLS; включить можно только одно. Полный список полей см. в [общих полях](./index.md#security).

!!! warning ""
    Если `allow-insecure` не равен `true`, должно быть указано хотя бы одно из: `certificate` с `private-key`, `shadow-tls` или `jls-config`.

## Настройки протокола

### users

Настройки пользователей в формате `имя пользователя: пароль`.Совпавшее имя пользователя можно использовать в правилах `IN-USER`.

### padding-scheme

Строка схемы заполнения; пустое значение использует схему по умолчанию.
Формат см. в [документации протокола AnyTLS](https://github.com/anytls/anytls-go/blob/main/docs/protocol.md#cmdupdatepaddingscheme).

### allow-insecure

Разрешить обслуживание без TLS или другой защитной обёртки; по умолчанию `false`. Только для случаев, когда TLS терминирует фронтенд-прокси, например nginx или Caddy.
