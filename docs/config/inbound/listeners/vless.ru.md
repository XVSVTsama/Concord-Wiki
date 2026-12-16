# VLESS

```{.yaml linenums="1"}
listeners:
  - name: vless-in-1
    type: vless
    port: 10817
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        uuid: 9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68
        flow: xtls-rprx-vision
    # ws-path: "/" # непустое значение включает транспорт WebSocket
    # grpc-service-name: "GunService" # непустое значение включает транспорт gRPC
    # xhttp-config: # непустое значение включает транспорт XHTTP
    #   path: "/"
    #   host: ""
    #   mode: auto # auto / stream-one / stream-up / packet-up
    #   no-sse-header: false
    #   x-padding-bytes: "100-1000"
    #   x-padding-obfs-mode: false
    #   x-padding-key: x_padding
    #   x-padding-header: Referer
    #   x-padding-placement: queryInHeader # queryInHeader / cookie / header / query
    #   x-padding-method: repeat-x # repeat-x / tokenish
    #   session-placement: path # path / query / cookie / header
    #   session-key: ""
    #   seq-placement: path # path / query / cookie / header
    #   seq-key: ""
    #   uplink-data-placement: body # body / cookie / header
    #   uplink-data-key: ""
    #   sc-max-buffered-posts: 30
    #   sc-stream-up-server-secs: "20-80"
    #   sc-max-each-post-bytes: 1000000
    # decryption: "mlkem768x25519plus.native.600s.<закрытый ключ X25519>.<сид ML-KEM-768>" # настройки серверной стороны VLESS Encryption
    # certificate:./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    # private-key:./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert:./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #...
    #   -----END ECH KEYS-----
    reality-config:
      dest: test.com:443
      private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
      short-id:
        - 0123456789abcdef
      server-names:
        - test.com
      # max-time-difference: 0 # в микросекундах
      # proxy: "" # через какой исходящий подключаться к резервной цели
      limit-fallback-upload: # ограничение скорости резервных соединений, не прошедших проверку
        after-bytes: 0 # начинать ограничение после передачи указанного числа байт
        bytes-per-sec: 0 # базовая скорость (байт/с), 0 — отключено
        burst-bytes-per-sec: 0 # пиковая скорость (байт/с)
      limit-fallback-download:
        after-bytes: 0
        bytes-per-sec: 0
        burst-bytes-per-sec: 0
    # shadow-tls: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   version: 3
    #   users:
    #     - name: shadow-tls-user
    #       password: shadow-tls-password
    #   handshake:
    #     dest: www.example.com:443
    # jls-config: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: www.example.com:443
    # allow-insecure: false # разрешить работу без шифрования TLS (только за nginx/Caddy)
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls).
`reality-config`, `shadow-tls` и `jls-config` взаимоисключающи с обычным TLS; включить можно только одно. Полный список полей см. в [общих полях](./index.md#security).

Если `allow-insecure` не равен `true`, должно быть указано хотя бы одно из: `certificate` с `private-key`, `shadow-tls`, `jls-config`, `reality-config` или `decryption`.

## Настройки протокола

### users

Список пользователей, обязательно. Каждая запись содержит `uuid` и необязательный `flow` (например, `xtls-rprx-vision`); `username` можно опустить.
Совпавшее имя пользователя можно использовать в правилах `IN-USER`.

Пользователи с `flow: xtls-rprx-vision` используют Vision поверх собственного TLS Listener, record layer TLS 1.3 в `reality-config` или `jls-config`, либо поверх `decryption`; запросы без flow также принимаются.
При настроенном транспорте `ws-path`, `grpc-service-name` или `xhttp-config` Vision действует только поверх `decryption`; поверх `shadow-tls` — также только через `decryption`.

### decryption

Настройки серверной стороны VLESS Encryption, начинающиеся с `mlkem768x25519plus`.
Содержит режим внешнего вида (`native`/`xorpub`/`random`), срок действия ticket, необязательное заполнение, а также закрытый ключ X25519 и сид ML-KEM-768 (можно объединять несколько).

Можно использовать отдельно или в сочетании с TLS, `reality-config`, `shadow-tls`, `ws-path` или `grpc-service-name`.
`none` или пустое значение означает отключено.

### xhttp-config

Настройки транспорта XHTTP; не включается, если `path`, `host` и `mode` все пусты.
`mode` — одно из `auto`/`stream-one`/`stream-up`/`packet-up`; поддерживаются HTTP/1.1 и HTTP/2.
Остальные поля — параметры заполнения и размещения сессии; значения см. в комментариях примера.

### ws-path / grpc-service-name

Поля транспорта; см. [общие поля](./index.md#carriers).

### allow-insecure

Разрешить обслуживание без TLS или другой защитной обёртки; по умолчанию `false`.
