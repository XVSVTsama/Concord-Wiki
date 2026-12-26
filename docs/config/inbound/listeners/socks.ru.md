# SOCKS

```{.yaml linenums="1"}
listeners:
  - name: socks-in
    type: socks
    port: 7891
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

Включать ли UDP (SOCKS5 UDP ASSOCIATE); по умолчанию `true`.

### users

Список аутентификации пользователей; каждая запись содержит `username` и `password`.
Если поле не указано, используется глобальная [аутентификация пользователей](../port.md#authentication); если задан список, действует список этого Listener, причём `users: []` означает отсутствие проверки.
Имя пользователя, прошедшее аутентификацию, можно использовать в правилах `IN-USER`.
