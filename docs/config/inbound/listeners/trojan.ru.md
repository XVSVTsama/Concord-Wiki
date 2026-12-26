# Trojan

```{.yaml linenums="1"}
listeners:
  - name: trojan-in-1
    type: trojan
    port: 10819
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: 1
        password: password1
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
    # reality-config: # взаимоисключающе с certificate / private-key
    #   dest: test.com:443
    #   private-key: jNXHt1yRo0vDuchQlIP6Z0ZvjT3KtzVI-T4E7RoLJS0
    #   short-id:
    #     - 0123456789abcdef
    #   server-names:
    #     - test.com
    #   # max-time-difference: 0 # в микросекундах
    #   # proxy: "" # через какой исходящий подключаться к резервной цели
    #   limit-fallback-upload:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
    #   limit-fallback-download:
    #     after-bytes: 0
    #     bytes-per-sec: 0
    #     burst-bytes-per-sec: 0
    # ss-option: # обернуть Trojan дополнительным слоем Shadowsocks
    #   enabled: false
    #   method: aes-128-gcm
    #   password: "example"
    # allow-insecure: false # разрешить работу без шифрования TLS (только когда перед сервером стоят nginx или Caddy)
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls).
Обычный TLS, `reality-config`, `shadow-tls` и `jls-config` взаимоисключающи — включить можно только одно; полный список полей см. в [общих полях](./index.md#security).

Если `allow-insecure` не равен `true`, должно быть указано хотя бы одно из: `certificate` вместе с `private-key`, `shadow-tls`, `jls-config`, `reality-config` или `ss-option`, иначе входящее подключение пропускается.

## Настройки протокола

### users

Список пользователей, обязателен. Каждая запись должна содержать `password`; `username` можно опустить. Имя пользователя, прошедшее аутентификацию, можно использовать в правилах `IN-USER`.

### ss-option

Оборачивает Trojan дополнительным слоем Shadowsocks; действует только при `enabled: true`, и в этом случае `password` обязательно должен быть заполнен.
#### ss-option.method

`method` может быть `aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305` и т. п.; поддерживаются также записи вида `AEAD_AES_128_GCM`. Пустое значение трактуется как `aes-128-gcm`.

### ws-path

Поля настройки транспорта WebSocket; см. [общие поля](./index.md#carriers).

### grpc-service-name

Поля настройки транспорта gRPC; см. [общие поля](./index.md#carriers).

### allow-insecure

При значении `true` разрешает предоставлять службу без TLS или другой защитной обёртки; по умолчанию `false`.
