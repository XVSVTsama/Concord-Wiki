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

Обязательно. Идентификатор пользователя VMess.

## alterId

При значении, отличном от `0`, включается устаревший протокол. По умолчанию: `0`.

## cipher

Обязательно. Метод шифрования. Возможные значения: `auto`/`none`/`zero`/`aes-128-gcm`/`aes-128-cfb`/`chacha20-poly1305`. `auto` выбирает `aes-128-gcm` или `chacha20-poly1305` в зависимости от платформы.

## packet-encoding

Кодирование пакетов UDP. Возможные значения: `packetaddr`/`packet` (кодирование packet-addr)/`xudp`. Если не задано, используется исходное кодирование.

## packet-addr

Использует кодирование UDP packet-addr (`xudp` имеет приоритет). По умолчанию отключено.

## xudp

Использует кодирование XUDP, имеет приоритет над `packet-addr` и `packet-encoding: packetaddr`. По умолчанию отключено.

## global-padding

Параметр протокола; при включении трафик случайно дополняется. По умолчанию отключено. Действует только с AEAD (`cipher: auto`/`aes-128-gcm`/`chacha20-poly1305`); при `none`/`zero`/`aes-128-cfb` игнорируется.

## authenticated-length

Параметр протокола; включает шифрование блока длины. По умолчанию отключено. Действует только с AEAD (`cipher: auto`/`aes-128-gcm`/`chacha20-poly1305`); при `none`/`zero`/`aes-128-cfb` игнорируется.

## network

Транспортный уровень. По умолчанию: `tcp`. Возможные значения: `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`; см. [Конфигурация транспортного уровня](./transport.md).
