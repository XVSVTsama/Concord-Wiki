# TUIC

Основан на QUIC; UDP включён по умолчанию. TLS включён всегда.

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

Идентификатор пользователя TUIC v4. Указание `token` означает подключение по v4.

## uuid / password

ID пользователя и пароль TUIC v5. Если `token` не указан, оба поля обязательны, и подключение выполняется по v5.

## ip

IP сервера, переопределяющий результат разрешения домена `server`.

## heartbeat-interval

Интервал отправки пакетов поддержания активности (heartbeat). По умолчанию: `10000` миллисекунд.

## disable-sni

Отключает SNI в рукопожатии TLS. По умолчанию отключено. При включении также пропускается проверка сертификата.

## request-timeout

Тайм-аут запроса на установление соединения. По умолчанию: `8000` миллисекунд.

## udp-relay-mode

Режим ретранслятора (relay) UDP: `native` (датаграммы QUIC) или `quic` (потоки QUIC). По умолчанию: `native`.

## udp-over-stream

Передаёт UDP через потоки. По умолчанию отключено.

## udp-over-stream-version

Версия протокола UDP-over-stream: `1` или `2`. По умолчанию: `1`.

## congestion-controller

Алгоритм контроля перегрузки: `cubic`, `new_reno`, `bbr`, `bbr_meta_v1` или `bbr_meta_v2`. Если поле не указано, используется Cubic по умолчанию.

## bbr-profile

Агрессивность BBR: `standard`, `conservative` или `aggressive`. По умолчанию: `standard`. Действует, когда контроль перегрузки относится к семейству BBR.

## cwnd

Начальное окно перегрузки BBR (в пакетах). По умолчанию: `32`.

## max-udp-relay-packet-size

Максимальный размер пакетов ретрансляции UDP, в байтах. Значение `0` или отсутствие поля означает значение по умолчанию.

## max-datagram-frame-size

Максимальный размер кадров датаграмм QUIC, в байтах. Значение `0` или отсутствие поля означает вывод из `max-udp-relay-packet-size`.

## recv-window-conn / recv-window

Окно приёма для одного потока / уровня соединения, в байтах. Значение `0` или отсутствие поля означает значение по умолчанию.

## disable-mtu-discovery

Отключает обнаружение MTU пути. По умолчанию отключено.

## fast-open

Включает Fast Open, сокращая время установления соединения. По умолчанию отключено.

## max-open-streams

Максимальное количество одновременно открытых потоков. Значение `0` или отсутствие поля означает значение по умолчанию.
