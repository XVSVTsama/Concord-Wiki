# VMess

```{.yaml linenums="1"}
listeners:
  - name: vmess-in-1
    type: vmess
    port: 10814
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        uuid: 9d0cb9d0-964f-4ef6-897d-6c6b3ccf9e68
    # ws-path: "/" # непустое значение включает транспорт WebSocket
    # grpc-service-name: "GunService" # непустое значение включает транспорт gRPC
    certificate: ./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    private-key: ./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert: ./client-ca.crt
    # ech-key: |
    #   -----BEGIN ECH KEYS-----
    #   ...
    #   -----END ECH KEYS-----
    # reality-config: # взаимоисключающе с certificate / private-key
    #   dest: test.com:443
    #   private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
    #   short-id:
    #     - 0123456789abcdef
    #   server-names:
    #     - test.com
    #   # max-time-difference: 0 # в микросекундах
    #   # proxy: "" # через какой исходящий подключаться к резервной цели
    #   limit-fallback-upload: # ограничение скорости резервных соединений, не прошедших проверку
    #     after-bytes: 0 # начинать ограничение после передачи указанного числа байт
    #     bytes-per-sec: 0 # базовая скорость (байт/с), 0 — отключено
    #     burst-bytes-per-sec: 0 # пиковая скорость (байт/с)
    #   limit-fallback-download:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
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
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls).
`reality-config`, `shadow-tls`, `jls-config` и обычный TLS взаимоисключающи — выбрать можно только одно; полный список полей см. в [общих полях](./index.md#security).

## Настройки протокола

### users

Список пользователей, обязателен; каждая запись должна содержать `uuid`, а `username` можно опустить.
Совпавшее имя пользователя можно использовать в правилах `IN-USER`.

Серверная сторона проверяет запросы методом AEAD.

### ws-path

Описание полей транспорта WebSocket см. в [общих полях](./index.md#carriers).

### grpc-service-name

Описание полей транспорта gRPC см. в [общих полях](./index.md#carriers).
