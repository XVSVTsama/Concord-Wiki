# TProxy

`tproxy` — входящее подключение прозрачного прокси, поддерживающее и TCP, и UDP.
Этот тип доступен в Linux и Android.

```{.yaml linenums="1"}
listeners:
  - name: tproxy-in
    type: tproxy
    port: 7894
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    udp: true
```

## [Общие поля](./index.md)

## Настройки протокола

### udp

Прослушивать ли UDP; по умолчанию `true`.
