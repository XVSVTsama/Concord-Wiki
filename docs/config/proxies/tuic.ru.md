# TUIC

TUIC работает поверх QUIC: UDP включён по умолчанию, а TLS обязателен.

```{.yaml linenums="1"}
proxies:
- name: tuic
  server: www.example.com
  port: 10443
  type: tuic
  # token: token # TUIC v4
  uuid: 00000000-0000-0000-0000-000000000001 # TUIC v5
  password: "password" # TUIC v5
  # ip: 127.0.0.1
  # heartbeat-interval: 10000
  # alpn: [h3]
  # sni: example.com
  # disable-sni: false
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # request-timeout: 8000
  # udp-relay-mode: native
  # udp-over-stream: false
  # udp-over-stream-version: 2
  # congestion-controller: bbr
  # bbr-profile: standard
  # cwnd: 32
  # max-udp-relay-packet-size: 1500
  # max-datagram-frame-size: 1400
  # recv-window-conn: 0
  # recv-window: 0
  # disable-mtu-discovery: false
  # fast-open: false
  # max-open-streams: 20
```

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## token

Идентификатор пользователя TUIC v4. Если указан `token`, соединение устанавливается по v4.

## uuid

ID пользователя TUIC v5. Если `token` не указан, это поле и `password` обязательны, а соединение устанавливается по v5.

## password

Пароль TUIC v5. Если `token` не задан, его необходимо указать вместе с `uuid`; в этом случае соединение устанавливается по v5.

## ip

Прямо задаёт IP-адрес сервера, переопределяя результат разрешения доменного имени из `server`.

## heartbeat-interval

Период отправки heartbeat-пакетов для поддержания соединения, по умолчанию `10000` миллисекунд.

## disable-sni

Не отправляет SNI в TLS-рукопожатии, по умолчанию отключено; при включении проверка сертификата также пропускается.

## request-timeout

Тайм-аут отправки запроса на установку соединения, по умолчанию `8000` миллисекунд.

## udp-relay-mode

Способ ретрансляции UDP: допустимые значения `native` (QUIC-датаграммы) или `quic` (QUIC-потоки), по умолчанию `native`.

## udp-over-stream

Передаёт UDP поверх потоков; по умолчанию отключено.

## udp-over-stream-version

Версия протокола UDP-over-stream: допустимые значения `1` или `2`, по умолчанию `1`.

## congestion-controller

Алгоритм управления перегрузкой: допустимые значения `cubic`, `new_reno`, `bbr`, `bbr_meta_v1`, `bbr_meta_v2`; если оставить пустым, используется Cubic по умолчанию.

## bbr-profile

Агрессивность BBR: допустимые значения `standard`, `conservative`, `aggressive`, по умолчанию `standard`; действует только при управлении перегрузкой семейства BBR.

## cwnd

Начальное окно перегрузки BBR (в пакетах), по умолчанию `32`.

## max-udp-relay-packet-size

Максимальный размер пакета ретрансляции UDP в байтах; при `0` или отсутствии поля используется значение по умолчанию.

## max-datagram-frame-size

Максимальный размер кадра QUIC-датаграммы в байтах; при `0` или отсутствии поля вычисляется из `max-udp-relay-packet-size`.

## recv-window-conn

Окно приёма одного потока в байтах; при `0` или отсутствии поля используется значение по умолчанию.

## recv-window

Окно приёма на уровне соединения в байтах; при `0` или отсутствии поля используется значение по умолчанию.

## disable-mtu-discovery

Определяет, отключать ли обнаружение MTU пути; по умолчанию отключено.

## fast-open

Определяет, включать ли Fast Open для сокращения времени установки соединения; по умолчанию отключено.

## max-open-streams

Верхний предел одновременно открытых потоков; при `0` или отсутствии поля используется значение по умолчанию.
