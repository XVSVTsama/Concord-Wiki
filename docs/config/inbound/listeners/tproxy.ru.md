# TProxy

Входящее подключение прозрачного прокси TProxy; может проксировать TCP- и UDP-трафик.
Работает в Linux и Android. Системный брандмауэр и политическая маршрутизация должны направлять трафик на этот порт.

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
