# Hysteria2

```{.yaml linenums="1"}
listeners:
  - name: hy-in
    type: hysteria2
    port: 8443
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    users:
      user1: password1
      user2: password2
    up: 1000 # по умолчанию Мбит/с; также принимается "100 Mbps" и т. п.
    down: 1000
    ignore-client-bandwidth: false
    obfs: salamander # salamander / gecko, пустое значение отключает
    obfs-password: obfs-password
    # obfs-min-packet-size: 0 # минимальная длина пакета для обфускации gecko
    # obfs-max-packet-size: 0 # максимальная длина пакета для обфускации gecko
    masquerade: ""
    # udp-mtu: 0 # 0 — значение по умолчанию 1197
    # cwnd: 0 # начальное окно перегрузки BBR (пакеты), 0 — значение по умолчанию 32
    # bbr-profile: "" # standard / conservative / aggressive, по умолчанию standard
    # initial-stream-receive-window: 0
    # max-stream-receive-window: 0
    # initial-connection-receive-window: 0
    # max-connection-receive-window: 0
    # realm-opts:
    #   enable: true # нужно включить вручную
    #   server-url: https://realm.example.com
    #   token: public
    #   realm-id: my-cabin-1f3a8c2e9b
    #   stun-servers:
    #     - stun.nextcloud.com:3478
    #     - stun.sip.us:3478
    #   # proxy: DIRECT # через какой исходящий подключаться к server-url
    #   # настройки TLS для server-url: sni, skip-cert-verify, name-cert-verify,
    #   # fingerprint, certificate, private-key, alpn
    alpn:
      - h3
    certificate:./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    private-key:./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert:./client-ca.crt
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls). Если `certificate` и `private-key` не указаны, самоподписанный сертификат генерируется автоматически и сохраняется при перезагрузках.

## Настройки протокола

### users

Пользователи и их пароли аутентификации в формате `имя пользователя: пароль`.
Имя пользователя не участвует в аутентификации; оно используется только для сопоставления во [входящих правилах](../../rules/inbound-process.md#in-user).

### up / down

Настройки скорости; голые числа — в Мбит/с, также принимаются формы вроде `100 Mbps` или `10 MBps`. `up` — скорость отправки сервера, `down` — скорость его приёма.

### ignore-client-bandwidth

По умолчанию `false`. Если заявленная клиентом скорость приёма — `rx`: при ненулевом `down`, `ignore-client-bandwidth: true` и `rx`, равном `0`, успешный ответ аутентификации не возвращается; при `down`, равном `0`, и `ignore-client-bandwidth: true` используется BBR; в остальных случаях ненулевой `rx` даёт скорость Brutal `min(rx, up)` (при `up`, равном `0`, — `rx`), а `rx`, равный `0`, — BBR.

### obfs / obfs-password

Обфускация трафика QUIC; одно из `salamander`/`gecko`, пустое значение отключает.
При включении `obfs-password` обязателен. Для `gecko` также можно задать `obfs-min-packet-size` и `obfs-max-packet-size`.

Включение обфускации делает сервер несовместимым со стандартными соединениями QUIC и лишает возможности маскироваться под HTTP/3.

### masquerade

Маскировка под трафик HTTP/3. Неаутентифицированные запросы обрабатываются таким образом; при пустом значении всегда возвращается 404.

#### `file`

``file:///home/user/.config/concord/www``

Работать как файловый сервер (каталог должен находиться внутри домашнего каталога)

#### `http/https`

``http://127.0.0.1:8080``

Работать как обратный прокси; соединения выходят согласно правилам

### realm-opts

Настройки прохождения NAT, используются вместе с [Hysteria2 Realm](./hysteria2-realm.md).
Включается через `enable: true`; обязательны `server-url`, `realm-id` и хотя бы одна запись `stun-servers`.
#### realm-opts.token / proxy

`token` — токен службы Realm; `proxy` указывает исходящий для подключения к `server-url`.
Остальные поля — настройки TLS для `server-url`.

### alpn

Список ALPN для TLS; по умолчанию `h3`.Клиент должен отправить одну из записей списка, иначе аутентификация не пройдёт.

### udp-mtu

MTU для UDP; `0` — значение по умолчанию `1197`.

### cwnd / bbr-profile

`cwnd` — начальное окно перегрузки BBR (пакеты); `0` означает значение по умолчанию `32`.
`bbr-profile` — одно из `standard`/`conservative`/`aggressive`, по умолчанию `standard`.

### initial-stream-receive-window / max-stream-receive-window / initial-connection-receive-window / max-connection-receive-window

Окна приёма потока и соединения фиксированы и не растут с соединением: каждое равно большему из `initial-*-receive-window` и `max-*-receive-window`, где `0` считается внутренним значением по умолчанию (поток `8 MiB`, соединение `20 MiB`), в байтах.
