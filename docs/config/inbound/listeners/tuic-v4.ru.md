# TUIC v4

```{.yaml linenums="1"}
listeners:
  - name: tuicv4-in
    type: tuic
    port: 10003
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    token:
      - TOKEN
    # users: # TUIC v5; можно настраивать вместе с token
    #   00000000-0000-0000-0000-000000000000: PASSWORD-0
    certificate: ./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    private-key: ./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert: ./client-ca.crt
    congestion-controller: bbr # cubic / new_reno / bbr
    # cwnd: 0 # начальное окно перегрузки BBR (пакеты), 0 — значение по умолчанию 32
    # bbr-profile: "" # standard / conservative / aggressive, по умолчанию standard
    max-idle-time: 15000
    authentication-timeout: 1000
    alpn:
      - h3
    max-udp-relay-packet-size: 1500
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls). Если ни `certificate`, ни `private-key` не заполнены, входящее подключение автоматически генерирует самоподписанный сертификат и сохраняет его между перезагрузками.

В одном входящем подключении `tuic` можно одновременно настроить `token` (v4) и `users` (v5), так что смогут подключаться клиенты обеих версий. Быстрый верхнеуровневый вариант см. в [конфигурации входящих подключений](../index.md#shortcuts).

## Настройки протокола

### token

Массив токенов аутентификации, используемых TUIC v4.

### congestion-controller

Алгоритм управления перегрузкой; можно указать `cubic`, `new_reno` или `bbr`, по умолчанию `cubic`.
`bbr_meta_v1` и `bbr_meta_v2` оба обрабатываются как `bbr`.

### cwnd

Начальное окно перегрузки BBR (в пакетах); при значении `0` используется значение по умолчанию `32`.

### bbr-profile

Профиль настройки BBR; можно указать `standard`, `conservative` или `aggressive`, по умолчанию `standard`.

### max-idle-time

Максимальное время простоя соединения в миллисекундах, по умолчанию `15000`.

### authentication-timeout

Тайм-аут ожидания завершения аутентификации клиента в миллисекундах, по умолчанию `1000`.

### alpn

Список ALPN для TLS, по умолчанию `h3`.

### max-udp-relay-packet-size

Целевой максимальный размер ретранслируемого UDP-пакета в байтах, по умолчанию `1500`. При построении кадра датаграммы добавляются служебные данные протокола, общая длина кадра ограничена `1400` байтами, поэтому всё сверх этого предела усекается до него.
