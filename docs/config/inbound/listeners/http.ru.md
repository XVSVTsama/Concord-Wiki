# HTTP

```{.yaml linenums="1"}
listeners:
  - name: http-in
    type: http
    port: 7890
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    users:
      - username: username1
        password: password1
```

## [Общие поля](./index.md)

## Настройки протокола

### users

Список аутентификации пользователей; каждая запись содержит `username` и `password`.
Если не указано, применяется глобальная [аутентификация пользователей](../port.md#authentication). Если указано, действует этот список; `users: []` означает отсутствие аутентификации.
Совпавшее имя пользователя можно использовать в правилах `IN-USER`.
