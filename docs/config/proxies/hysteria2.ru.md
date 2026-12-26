# Hysteria2

Hysteria2 также основан на QUIC: UDP включён по умолчанию, а TLS обязателен.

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
  # bbr-profile: standard # standard/conservative/aggressive，默认 standard
  # cwnd: 32
  # udp-mtu: 1200
  obfs: salamander # 默认为空，如果填写则开启obfs，目前支持salamander和 gecko
  obfs-password: yourpassword
  # obfs-min-packet-size: 512
  # obfs-max-packet-size: 1200
  sni: server.com
  skip-cert-verify: false
  name-cert-verify: example.com
  fingerprint: xxxx # отпечаток сертификата сервера; при указании включает проверку отпечатка
  alpn:
    - h3
  # realm-opts:
  #   enable: true # по умолчанию false
  #   server-url: https://realm.hy2.io
  #   token: public
  #   realm-id: my-cabin-1f3a8c2e9b
  #   stun-servers:
  #     - stun.nextcloud.com:3478
  #     - stun.sip.us:3478
  #     - global.stun.twilio.com:3478
  #   # TLS-настройки для server-url (sni, skip-cert-verify, name-cert-verify, fingerprint, certificate, private-key)
  #   # skip-cert-verify： false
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

После настройки включает смену портов; формат — порты или диапазоны портов через запятую, например `443,20000-30000`. Необходимо указать хотя бы одно из полей `port` или `ports`.

## hop-interval

Интервал смены портов; можно задать строкой или целым числом, по умолчанию `30` секунд, минимальное значение — `5` секунд.

Можно указать `"15-30"` — тогда следующий интервал смены каждый раз выбирается случайно в этом диапазоне.

## password

Пароль для аутентификации учётной записи.

## up

Локальный верхний предел скорости отдачи для Brutal. Brutal включается только тогда, когда сервер не вернул `auto` и `up` не равно нулю; в этом случае фактическая скорость равна меньшему из скорости, возвращённой сервером, и этого значения, а если сервер вернул `0` или не вернул скорость, используется `up`. Если сервер вернул `auto` или это поле равно `0`, используется BBR. Без единицы измерения значение считается в Mbps.

## down

Передаётся серверу как желаемая скорость приёма. Без единицы измерения значение считается в Mbps.

## obfs

Тип обфускатора QUIC-трафика, поддерживаются `salamander` и `gecko`; пустое значение означает отсутствие обфускации.

## obfs-password

Пароль для обфускатора QUIC-трафика.

## obfs-min-packet-size

Минимальный размер пакета в сети (в байтах); требуется только для обфускатора `gecko`.

## obfs-max-packet-size

Максимальный размер пакета в сети (в байтах); требуется только для обфускатора `gecko`.

## bbr-profile

Агрессивность BBR: допустимые значения `standard`, `conservative` или `aggressive`, по умолчанию `standard`. Условия включения Brutal см. в описании `up` и `down` выше.

## cwnd

Начальное значение окна перегрузки в пакетах, по умолчанию `32`.

## udp-mtu

Максимальный размер одного UDP-датаграмма в байтах; при значении `0` или отсутствии поля используется встроенное значение по умолчанию.

## realm-opts

Устанавливает соединение с сервером через управляющий сервер realm для прохождения NAT. Пока этот параметр включён, нельзя одновременно использовать смену портов `ports` или `dialer-proxy`.

### realm-opts.enable

Требуется включить явно; по умолчанию отключено.

### realm-opts.server-url

Обязательно при включённом realm: URL управляющего сервера realm; подключение выполняется по HTTP/1.1.

### realm-opts.token

Токен аутентификации для идентификации на управляющем сервере.

### realm-opts.realm-id

Идентификатор realm, используемый для этого подключения.

### realm-opts.stun-servers

Список адресов STUN-серверов (массив строк), например `stun.nextcloud.com:3478`.

### realm-opts TLS

Параметры TLS для `server-url`: `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`; значения полей см. в разделе [Конфигурация TLS](./tls.md).

### realm-opts.alpn

Это поле игнорируется: для соединения realm ALPN всегда равен `http/1.1`.

## initial-stream-receive-window

Начальный размер окна приёма одного потока (в байтах). Итоговое окно равно большему из этого значения и `max-stream-receive-window`; при `0` или пустом значении используется значение по умолчанию.

## max-stream-receive-window

Верхний предел окна приёма одного потока (в байтах). Итоговое окно равно большему из `initial-stream-receive-window` и этого значения; при `0` или пустом значении используется значение по умолчанию.

## initial-connection-receive-window

Начальный размер окна приёма на уровне соединения (в байтах). Итоговое окно равно большему из этого значения и `max-connection-receive-window`; при `0` или отсутствии поля используется значение по умолчанию.

## max-connection-receive-window

Верхний предел окна приёма на уровне соединения (в байтах). Итоговое окно равно большему из `initial-connection-receive-window` и этого значения; при `0` или отсутствии поля используется значение по умолчанию.

## handshake-timeout

Тайм-аут ожидания рукопожатия в секундах, по умолчанию `0`.

При одной попытке установки соединения ожидание ограничено этим значением и не может превышать оставшееся время внешнего соединения; при `0` действует только тайм-аут внешнего соединения.
