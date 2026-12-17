# TUIC v5

```{.yaml linenums="1"}
listeners:
  - name: tuicv5-in
    type: tuic
    port: 10004
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    users:
      00000000-0000-0000-0000-000000000000: PASSWORD-0
      00000000-0000-0000-0000-000000000001: PASSWORD-1
    # token: # TUIC v4; можно настраивать вместе с users
    #   - TOKEN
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

Поля TLS см. в [общих полях](./index.md#tls). Если `certificate` и `private-key` не указаны, самоподписанный сертификат генерируется автоматически и сохраняется при перезагрузках.

В одном входящем подключении `tuic` можно настроить и `users` (v5), и `token` (v4), так что подключаться могут клиенты обоих видов. Быстрый верхнеуровневый вариант см. в [конфигурации входящих подключений](../index.md#shortcuts).

## Настройки протокола

### users

Настройки пользователей TUIC v5 в формате `UUID: пароль`; ключи должны быть допустимыми UUID.
Совпавший UUID можно использовать в правилах `IN-USER`.

### congestion-controller

Алгоритм управления перегрузкой; одно из `cubic`/`new_reno`/`bbr`, по умолчанию `cubic`.
`bbr_meta_v1` и `bbr_meta_v2` эквивалентны `bbr`.

### cwnd / bbr-profile

`cwnd` — начальное окно перегрузки BBR (пакеты); `0` означает значение по умолчанию `32`.
`bbr-profile` — одно из `standard`/`conservative`/`aggressive`, по умолчанию `standard`.

### max-idle-time

Максимальное время простоя в миллисекундах; по умолчанию `15000`.

### authentication-timeout

Тайм-аут аутентификации в миллисекундах; по умолчанию `1000`.

### alpn

Список ALPN для TLS; по умолчанию `h3`.

### max-udp-relay-packet-size

Максимальный размер ретранслируемого UDP-пакета в байтах; по умолчанию `1500`. Кадр датаграммы с учётом служебных данных протокола ограничен `1400` байтами, превышение считается как `1400`.
