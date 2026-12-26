# Snell

```{.yaml linenums="1"}
listeners:
  - name: snell-in-1
    type: snell
    port: 10815
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    psk: your-password
    version: 4 # 1 / 2 / 3 / 4 / 5 / 6, по умолчанию 4
    udp: true # поддерживается ли UDP, по умолчанию true
    # mode: default # только v6: default / unshaped / unsafe-raw, должно совпадать с клиентом
    # obfs-opts: # v1-v5
    #   mode: http # http / tls
    # shadow-tls: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   version: 3
    #   users:
    #     - name: 1
    #       password: password
    #   handshake:
    #     dest: test.com:443
    # jls-config: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: test.com:443
    # rule: sub-rule-name1
    # proxy: proxy
```

## [Общие поля](./index.md)

Полный список полей `shadow-tls` и `jls-config` см. в [общих полях](./index.md#security); одновременно использовать их нельзя.

## Настройки протокола

### psk

Предварительно разделённый ключ, обязателен. При использовании v6 длина `psk` должна быть от 12 до 255 байт.

### version

Версия протокола Snell; значения `1`–`6`, по умолчанию `4`.

### mode

Действует только в v6; можно указать `default`, `unshaped` или `unsafe-raw`, значение должно совпадать с клиентом.

### udp

Включать ли UDP; по умолчанию `true`.

### obfs-opts

Параметры обфускации для v1–v5; `mode` может быть `http` или `tls`. В v6 этот пункт не поддерживается.
