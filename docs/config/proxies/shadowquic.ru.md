# ShadowQUIC

Основан на QUIC; UDP включён по умолчанию.

```{.yaml linenums="1"}
proxies:
- name: shadowquic
  server: www.example.com
  port: 10443
  type: shadowquic
  username: username
  password: password
  # sni: example.com
  # alpn: [h3]
  # quic-versions: [v1] # по умолчанию [v1]
  # udp-over-stream: false # UDP over stream, по умолчанию false
  # keep-alive-interval: 10000
  # congestion-controller: cubic
  # up: 100 Mbps 
  # down: 100 Mbps
  # cwnd: 32
  # bbr-profile: "standard"
  # max-datagram-frame-size: 1400
  # max-open-streams: 1024
  # recv-window-conn: 0
  # recv-window: 0
  # disable-mtu-discovery: false

```

[Общие поля](./index.md)

!!! tip
    ShadowQUIC всегда включает JLS; отдельная настройка [`jls-opts`](./tls.md#jls-opts) не требуется.

## username

Обязательное поле. Имя пользователя для аутентификации.

## password

Обязательное поле. Пароль для аутентификации.

## sni

SNI, используемый в рукопожатии TLS.

## alpn

Список согласования протоколов прикладного уровня. По умолчанию: `h3`.

## quic-versions

Список версий QUIC (массив строк); поддерживаемые значения включают `v1`. По умолчанию: `[v1]`. Список должен содержать `v1`.

## udp-over-stream

Передаёт UDP через потоки (UDP over stream). По умолчанию отключено.

## keep-alive-interval

Интервал отправки пакетов поддержания активности, в миллисекундах.

## congestion-controller

Алгоритм контроля перегрузки: `cubic`, `new_reno`, `bbr`, `bbr_meta_v1` или `bbr_meta_v2`. По умолчанию: `cubic`.

## up

Скорость загрузки клиента. Если поле указано, согласовывается контроль скорости Brutal; если согласование с пиром (peer) не удалось, выполняется откат к `congestion-controller`.

## down

Запрашиваемая клиентом скорость скачивания, ограниченная значением `up` сервера. Если поле указано, согласовывается контроль скорости Brutal; если согласование с пиром (peer) не удалось, выполняется откат к `congestion-controller`.

## cwnd

Размер начального окна перегрузки. По умолчанию: `32`.

## bbr-profile

Агрессивность BBR: `standard`, `conservative` или `aggressive`. Действует только при алгоритме контроля перегрузки `bbr`.

## max-datagram-frame-size

Максимальный размер кадра датаграммы, в байтах. По умолчанию: `1400`.

## max-open-streams

Максимальное количество одновременно открытых потоков. По умолчанию: `1024`.

## recv-window-conn

Окно приёма для одного потока; значение `0` означает внутреннее значение по умолчанию.

## recv-window

Окно приёма уровня соединения; значение `0` означает внутреннее значение по умолчанию.

## disable-mtu-discovery

Отключает обнаружение MTU пути. По умолчанию отключено. При включении используется фиксированный размер MTU.
