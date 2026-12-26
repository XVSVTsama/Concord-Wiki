# VMess

```{.yaml linenums="1"}
proxies:
- name: "vmess"
  type: vmess
  server: server
  port: 443
  udp: true
  uuid: uuid
  alterId: 0
  cipher: auto
  # packet-encoding: packetaddr
  # packet-addr: false
  # xudp: false
  # global-padding: false
  # authenticated-length: false

  tls: true
  servername: example.com
  alpn:
  - h2
  - http/1.1
  # fingerprint: xxxx
  # client-fingerprint: chrome
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # certificate: cert.pem
  # private-key: key.pem
  # ech-opts:
  #   enable: true
  # reality-opts:
  #   public-key: xxxx
  #   short-id: xxxx
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"

  network: tcp

  smux:
    enabled: false
```

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## uuid

Обязательное поле: ID пользователя VMess.

## alterId

Если значение не равно `0`, включается устаревший протокол; по умолчанию `0`.

## cipher

Обязательное поле: алгоритм шифрования. Поддерживаются `auto`, `none`, `zero`, `aes-128-gcm`, `aes-128-cfb`, `chacha20-poly1305`; при `auto` выбор между `aes-128-gcm` и `chacha20-poly1305` зависит от платформы.

## packet-encoding

Способ кодирования UDP-пакетов: допустимые значения `packetaddr`, `packet` (кодирование packet-addr), `xudp`; если поле не указано, используется исходное кодирование.

## packet-addr

Определяет, использовать ли packet-addr для кодирования UDP (если одновременно включён `xudp`, приоритет у `xudp`); по умолчанию отключено.

## xudp

Определяет, использовать ли кодирование XUDP; имеет приоритет над `packet-addr` и `packet-encoding: packetaddr`; по умолчанию отключено.

## global-padding

Параметр протокола: при включении в трафик добавляются случайные заполняющие данные; по умолчанию отключено. Действует только при AEAD-шифровании (`cipher` равен `auto`, `aes-128-gcm` или `chacha20-poly1305`), а при `none`, `zero`, `aes-128-cfb` игнорируется.

## authenticated-length

Параметр протокола: при включении шифрует поле длины; по умолчанию отключено. Как и предыдущий параметр, действует только при AEAD-шифровании (`cipher` равен `auto`, `aes-128-gcm`, `chacha20-poly1305`), а при `none`, `zero`, `aes-128-cfb` не действует.

## network

Задаёт транспортный уровень, по умолчанию `tcp`; допустимые значения `tcp`, `ws`, `httpupgrade`, `http`, `h2`, `grpc`, `xhttp`; подробнее см. в разделе [Конфигурация транспортного уровня](./transport.md).
