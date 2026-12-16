# Hysteria2

Основан на QUIC; UDP включён по умолчанию. TLS включён всегда.

```{.yaml linenums="1"}
proxies:
- name: "hysteria2"
  type: hysteria2
  server: server.com
  port: 443
  ports: 443-8443
  hop-interval: 30
  password: yourpassword
  up: "30 Mbps"
  down: "200 Mbps"
  # bbr-profile: standard # standard/conservative/aggressive, по умолчанию standard
  # cwnd: 32
  # udp-mtu: 1200
  obfs: salamander # по умолчанию пусто; указание включает obfs, сейчас поддерживаются salamander и gecko
  obfs-password: yourpassword
  # obfs-min-packet-size: 512
  # obfs-max-packet-size: 1200
  sni: server.com
  skip-cert-verify: false
  name-cert-verify: example.com
  fingerprint: xxxx # указание отпечатка включает SSL pinning; получить можно командой openssl x509 -noout -fingerprint -sha256 -inform pem -in yourcert.pem
  alpn:
    - h3
  # realm-opts:
  #   enable: true # необходимо включить вручную
  #   server-url: https://realm.hy2.io
  #   token: public
  #   realm-id: my-cabin-1f3a8c2e9b
  #   stun-servers:
  #     - stun.nextcloud.com:3478
  #     - stun.sip.us:3478
  #     - global.stun.twilio.com:3478
  #   # ниже поддерживаются настройки TLS для server-url (sni, skip-cert-verify, name-cert-verify, fingerprint, certificate, private-key)
  #   # skip-cert-verify: false
  #   # name-cert-verify: example.com
  #   # ......
  # handshake-timeout: 30
  # initial-stream-receive-window: 8388608
  # max-stream-receive-window: 8388608
  # initial-connection-receive-window: 20971520
  # max-connection-receive-window: 20971520
```

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## ports

При указании включает переключение портов (port hopping). Формат: порты и диапазоны через запятую, например `443,20000-30000`. Необходимо указать хотя бы одно из полей `port` и `ports`.

## hop-interval

Интервал переключения портов (port hopping) (строка или целое число). По умолчанию: `30` секунд; минимум `5`.

Можно указать `"15-30"`, тогда интервал переключения каждый раз выбирается случайно внутри диапазона. Поддерживается только один диапазон, запятые не допускаются.

## password

Пароль аутентификации.

## up/down

`down` сообщается серверу как желаемая скорость приёма, `up` — верхний предел локальной скорости отправки Brutal. Brutal включается, когда сервер не отвечает `auto` и `up` не равен нулю, со скоростью, равной меньшей из скорости в ответе сервера и `up` (или `up`, если ответ равен `0` или отсутствует); при ответе сервера `auto` или `up`, равном `0`, используется BBR. Без единицы измерения значение считается в Mbps.

## obfs

Тип обфускатора трафика QUIC: `salamander` или `gecko`. Пустое значение отключает его.

## obfs-password

Пароль обфускатора трафика QUIC.

## obfs-min-packet-size

Минимальный размер пакета на линии, в байтах. Указывается только для `gecko`.

## obfs-max-packet-size

Максимальный размер пакета на линии, в байтах. Указывается только для `gecko`.

## bbr-profile

Агрессивность BBR: `standard`, `conservative` или `aggressive`. По умолчанию: `standard`. Условия включения Brutal см. в `up`/`down`.

## cwnd

Начальное окно перегрузки (в пакетах). По умолчанию: `32`.

## udp-mtu

Максимальный размер датаграмм UDP, в байтах. Значение `0` или отсутствие поля означает значение по умолчанию.

## realm-opts

Подключение к серверу через управляющий сервер realm (прохождение NAT). При включении нельзя одновременно указывать переключение портов `ports` или `dialer-proxy`.

### realm-opts.enable

Необходимо включить вручную. По умолчанию отключено.

### realm-opts.server-url

Обязательно при включении. URL управляющего сервера realm, доступ по HTTP/1.1.

### realm-opts.token

Токен аутентификации управляющего сервера.

### realm-opts.realm-id

Идентификатор realm.

### realm-opts.stun-servers

Список серверов STUN (массив строк), например `stun.nextcloud.com:3478`.

### TLS в realm-opts

Настройки TLS для `server-url`: `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`. Их значения см. в разделе [Конфигурация TLS](./tls.md).

### realm-opts.alpn

Игнорируется; ALPN фиксирован как `http/1.1`.

## initial-stream-receive-window / max-stream-receive-window

Начальное и максимальное значения окна приёма для одного потока, в байтах. Фактическое окно — большее из двух; значение `0` или отсутствие поля означает значение по умолчанию.

## initial-connection-receive-window / max-connection-receive-window

Начальное и максимальное значения окна приёма уровня соединения, в байтах. Фактическое окно — большее из двух; значение `0` или отсутствие поля означает значение по умолчанию.

## handshake-timeout

Тайм-аут рукопожатия, в секундах. По умолчанию: `0`.

Одно подключение ждёт не дольше меньшего из этого значения и оставшегося времени внешнего соединения. Значение `0` означает, что применяется только внешний тайм-аут соединения.
