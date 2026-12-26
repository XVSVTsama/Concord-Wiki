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

Список учётных записей для аутентификации этого Listener; каждая запись требует и `username`, и `password`.
Если поле опущено, используется глобальная [аутентификация пользователей](../port.md#authentication); если задан список, аутентификация полностью определяется им, причём `users: []` означает отсутствие проверки.
Имя пользователя, успешно прошедшее аутентификацию, можно использовать в правилах `IN-USER`.
