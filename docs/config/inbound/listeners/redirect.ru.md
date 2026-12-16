# Redirect

Входящее подключение прозрачного прокси Redirect; проксирует только TCP-трафик.
Работает в Linux, Android и macOS. Системный брандмауэр должен перенаправлять трафик на этот порт; исходный адрес назначения получается запросом к системе.

```{.yaml linenums="1"}
listeners:
  - name: redir-in
    type: redir
    port: 7893
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
```

## [Общие поля](./index.md)
