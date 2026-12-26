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
    up: 1000 # по умолчанию Мбит/с; также можно записать "100 Mbps" и т. п.
    down: 1000
    ignore-client-bandwidth: false
    obfs: salamander # salamander / gecko, пустое значение отключает
    obfs-password: obfs-password
    # obfs-min-packet-size: 0 # минимальная длина пакета для обфускации gecko
    # obfs-max-packet-size: 0 # максимальная длина пакета для обфускации gecko
    masquerade: ""
    # udp-mtu: 0 # 0 — значение по умолчанию 1197
    # cwnd: 0 # начальное окно перегрузки BBR (пакеты); 0 — значение по умолчанию 32
    # bbr-profile: "" # standard / conservative / aggressive, по умолчанию standard
    # initial-stream-receive-window: 0
    # max-stream-receive-window: 0
    # initial-connection-receive-window: 0
    # max-connection-receive-window: 0
    # realm-opts:
    #   enable: true # по умолчанию false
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
    certificate: ./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
    private-key: ./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
    # client-auth-type: "" # mTLS, см. «Поля TLS» в общих полях
    # client-auth-cert: ./client-ca.crt
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

Поля TLS см. в [общих полях](./index.md#tls). Если не указаны ни `certificate`, ни `private-key`, автоматически генерируется самоподписанный сертификат и сохраняется между перезагрузками.

## Настройки протокола

### users

Сопоставление имён пользователей с паролями, записывается как `имя пользователя: пароль`.
Имя пользователя не участвует в аутентификации и используется только для сопоставления во [входящих правилах](../../rules/index.md#in-user).

### up

Скорость сервера в направлении отправки. Если указать только число, единица измерения — Мбит/с; можно также записать текст с единицей, например `100 Mbps` или `10 MBps`.

### down

Скорость сервера в направлении приёма. Голое число также трактуется как Мбит/с; принимаются и формы вроде `100 Mbps` или `10 MBps`.

### ignore-client-bandwidth

По умолчанию `false`. Пусть заявленная клиентом скорость приёма равна `rx`; тогда действуют ветви: когда `down` не равен нулю, `ignore-client-bandwidth: true` и `rx` равен `0`, успешный ответ аутентификации не возвращается; когда `down` равен `0` и `ignore-client-bandwidth: true`, используется BBR; в остальных случаях при ненулевом `rx` скорость Brutal равна `min(rx, up)` (если `up` равен `0`, то `rx`), а при `rx`, равном `0`, используется BBR.

### obfs

Обфускация QUIC-пакетов; можно указать `salamander` или `gecko`, пустое значение отключает её. После включения сервер перестаёт быть совместимым со стандартными QUIC-клиентами и уже не может маскироваться под сайт HTTP/3.

### obfs-password

Обязательно заполняется при включении обфускации. При выборе `gecko` можно также задать диапазон длин пакетов после обфускации через `obfs-min-packet-size` и `obfs-max-packet-size`.

Обфускация делает сервер несовместимым со стандартными QUIC-соединениями, и возможность маскировки под HTTP/3 при этом теряется.

### masquerade

Задаёт, как отвечать на неаутентифицированные запросы от имени сайта HTTP/3; если пусто, всегда возвращается 404.

#### `file`

``file:///home/user/.config/concord/www``

Предоставляет этот каталог как статический файловый сервер; каталог должен находиться внутри домашнего каталога.

#### Обратный прокси

``http://127.0.0.1:8080``

Используется как обратный прокси; соединения к цели исходят согласно правилам.

### realm-opts

Настройка, необходимая для пробивания NAT; используется вместе с [Hysteria2 Realm](./hysteria2-realm.md).
Включается только при `enable: true`; в этом случае обязательны `server-url`, `realm-id` и хотя бы одна запись `stun-servers`.
#### realm-opts.token

Токен, используемый для доступа к службе Realm.

#### proxy

Указывает, через какой исходящий выполняется подключение к `server-url`. Остальные поля того же уровня — настройки TLS для подключения к `server-url`.

### alpn

Список ALPN для TLS, по умолчанию `h3`; клиент должен отправить одно из значений списка.

### udp-mtu

MTU для UDP; при значении `0` используется значение по умолчанию `1197`.

### cwnd

Начальное окно перегрузки BBR (в пакетах); при значении `0` используется значение по умолчанию `32`.

### bbr-profile

Профиль настройки BBR; можно указать `standard`, `conservative` или `aggressive`, по умолчанию `standard`.

### initial-stream-receive-window

Начальное значение окна приёма для одного потока, в байтах. Итоговое окно — большее из этого значения и `max-stream-receive-window`; при значении `0` используется внутреннее значение по умолчанию `8 MiB`.

### max-stream-receive-window

Максимальное значение окна приёма для одного потока, в байтах. Итоговое окно — большее из `initial-stream-receive-window` и этого значения; при значении `0` используется внутреннее значение по умолчанию `8 MiB`.

### initial-connection-receive-window

Начальное значение окна приёма уровня соединения, в байтах. Итоговое окно — большее из этого значения и `max-connection-receive-window`; при значении `0` используется внутреннее значение по умолчанию `20 MiB`.

### max-connection-receive-window

Максимальное значение окна приёма уровня соединения, в байтах. Итоговое окно — большее из `initial-connection-receive-window` и этого значения; при значении `0` используется внутреннее значение по умолчанию `20 MiB`.
