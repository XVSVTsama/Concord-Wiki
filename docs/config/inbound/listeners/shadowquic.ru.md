# ShadowQUIC

Входящее подключение на основе QUIC и JLS.
Трафик, не прошедший аутентификацию JLS, пересылается маскировочному апстриму `jls-upstream`.

```{.yaml linenums="1"}
listeners:
  - name: shadowquic-in-1
    type: shadowquic
    port: 10822
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    # rule: sub-rule-name1
    # proxy: proxy
    users:
      - username: username
        password: password
    jls-upstream:
      addr: www.example.com:443
      # sni: example.com # выводится из addr, если пусто
      # proxy: proxy # через какой исходящий подключаться к маскировочному апстриму
      # rate-limit: 0 # ограничение скорости пересылки в бит/с, 0 — без ограничения
    # alpn:
    #   - h3
    # quic-versions: [v1]
    # congestion-controller: bbr # cubic / new_reno / bbr, по умолчанию cubic
    # up: 100 Mbps
    # down: 100 Mbps
    # ignore-client-bandwidth: false
    # cwnd: 0 # начальное окно перегрузки BBR (пакеты), 0 — значение по умолчанию 32
    # bbr-profile: "" # standard / conservative / aggressive, по умолчанию standard
    # max-idle-time: 30000
    # max-datagram-frame-size: 1400
    # recv-window-conn: 0
    # recv-window: 0
    # disable-mtu-discovery: false
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

## Настройки протокола

### users

Список аутентифицированных пользователей, обязательно и минимум одна запись. Каждая запись содержит `username` и `password`, ни одно из них не может быть пустым.
Совпавшее имя пользователя можно использовать в правилах `IN-USER`.

### jls-upstream

Маскировочный апстрим QUIC, на который пересылаются соединения, не прошедшие аутентификацию JLS; `addr` обязателен.

#### jls-upstream.addr

адрес маскировочного апстрима в формате `хост:порт`.

#### jls-upstream.sni

SNI маскировочной цели; выводится из имени хоста в `addr`, если пусто.

#### jls-upstream.proxy

исходящий для подключения к маскировочному апстриму; если пусто, соединения выходят согласно правилам.

#### jls-upstream.rate-limit

ограничение скорости пересылки в бит/с; `0` — без ограничения.

### alpn

Список ALPN; по умолчанию `h3`.

### quic-versions

Сервер обслуживает только QUIC v1. `quic-versions` принимает `v1` или `[v1, v2]`; трафик QUIC v2 пересылается на `jls-upstream`. Только `[v2]` не принимается.

### congestion-controller

Алгоритм управления перегрузкой; одно из `cubic`/`new_reno`/`bbr`, по умолчанию `cubic`.
`bbr_meta_v1` и `bbr_meta_v2` эквивалентны `bbr`.

### up / down

Согласование полосы пропускания Brutal.
`up` — предел скорости отдачи серверной стороны (загрузки клиента); `down` — скорость загрузки серверной стороны (отдачи клиента).
Голые числа — в Мбит/с; также принимаются формы вроде `100 Mbps`.

### ignore-client-bandwidth

`down` только управляет допуском к согласованию и не задаёт скорость Brutal; по умолчанию `false`. Если заявленная клиентом скорость приёма — `rx`: при ненулевом `down`, `ignore-client-bandwidth: true` и `rx`, равном `0`, ответ согласования Brutal не возвращается; при `down`, равном `0`, и `ignore-client-bandwidth: true`, либо при `rx`, равном `0`, используется BBR; в остальных случаях скорость Brutal — `min(rx, up)`, а при `up`, равном `0`, — `rx`.

### cwnd / bbr-profile

`cwnd` — начальное окно перегрузки BBR (пакеты); `0` означает значение по умолчанию `32`.
`bbr-profile` — одно из `standard`/`conservative`/`aggressive`, по умолчанию `standard`.

### max-idle-time

Максимальное время простоя в миллисекундах; по умолчанию `30000`.

### max-datagram-frame-size

Максимальный размер кадра UDP-датаграммы в байтах; по умолчанию `1400`.

### recv-window-conn / recv-window

`recv-window-conn` — окно приёма уровня потока, `recv-window` — окно приёма уровня соединения, в байтах; `0` — внутренние значения по умолчанию.

### disable-mtu-discovery

Отключить обнаружение MTU пути; по умолчанию `false`.
