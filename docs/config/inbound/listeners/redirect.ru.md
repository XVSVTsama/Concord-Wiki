# Redirect

`redir` — входящее подключение прозрачного прокси, обрабатывающее только TCP и не проксирующее UDP.
Оно доступно в Linux, Android и macOS (в Windows `redir` нет); исходный адрес назначения соединения определяется запросом к системе, причём в macOS исходный адрес читается и для IPv6-соединений.

```{.yaml linenums="1"}
listeners:
  - name: redir-in
    type: redir
    port: 7893
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
```

## [Общие поля](./index.md)
