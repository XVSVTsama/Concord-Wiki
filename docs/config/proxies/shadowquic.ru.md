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

## username

Имя пользователя для аутентификации; может быть пустым.

## password

Пароль для аутентификации; может быть пустым.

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

Скорость загрузки клиента. При совместном указании с `down` согласовывается контроль скорости Brutal, ограниченный скоростью приёма, сообщаемой сервером; ответ согласования с запросом автоматической скорости даёт откат к BBR.

## down

Запрашиваемая клиентом скорость скачивания, отправляемая серверу как запрос скорости приёма; скорость отправки сервера не превышает его `up`. При указанном только `down` отправка этой стороны не переходит в Brutal и откатывается к BBR.

## cwnd

Размер начального окна перегрузки BBR (в пакетах). По умолчанию: `32`. Используется только семейством BBR (`bbr`/`bbr_meta_v1`/`bbr_meta_v2` и BBR, к которому откатывается Brutal).

## bbr-profile

Агрессивность BBR: `standard`, `conservative` или `aggressive`. Действует при контроле перегрузки семейства BBR (`bbr`/`bbr_meta_v1`/`bbr_meta_v2`) или при откате Brutal к BBR.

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
