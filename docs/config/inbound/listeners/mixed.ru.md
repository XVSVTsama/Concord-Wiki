# Mixed

Смешанное входящее подключение: на одном порту поддерживаются пересылка HTTP, туннель CONNECT для HTTPS и SOCKS5.
К этому порту может подключаться любая программа, поддерживающая HTTP- или SOCKS-прокси.

```{.yaml linenums="1"}
listeners:
  - name: mixed-in
    type: mixed
    port: 7892
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    udp: true
    users:
      - username: username1
        password: password1
```

## [Общие поля](./index.md)

## Настройки протокола

### udp

Прослушивать ли UDP (SOCKS5 UDP ASSOCIATE); по умолчанию `true`.

### users

Список аутентификации пользователей; каждая запись содержит `username` и `password`.
Если не указано, применяется глобальная [аутентификация пользователей](../port.md#authentication). Если указано, действует этот список; `users: []` означает отсутствие аутентификации.
Совпавшее имя пользователя можно использовать в правилах `IN-USER`.
