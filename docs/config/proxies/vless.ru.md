# VLESS

```{.yaml linenums="1"}
proxies:
- name: "vless"
  type: vless
  server: server
  port: 443
  udp: true
  uuid: uuid
  flow: xtls-rprx-vision
  # packet-encoding: xudp
  # packet-addr: false
  # xudp: false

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
  # encryption: ""

  network: tcp

  smux:
    enabled: false
```

!!! note
    Управление потоком `xtls-rprx-vision` эквивалентно `xtls-*-udp443` в Xray-core. Чтобы блокировать UDP-трафик на порту 443, используйте логическое правило: `AND,((NETWORK,UDP),(DST-PORT,443)),REJECT`

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## uuid

Обязательно. Идентификатор пользователя VLESS.

## flow

Подпротокол VLESS; доступное значение — `xtls-rprx-vision`. Если не задано, управление потоком не используется.

## packet-encoding

Кодирование пакетов UDP. Возможные значения: `packetaddr`/`packet` (кодирование packet-addr)/`xudp`. Если не задано, по умолчанию используется XUDP.

## packet-addr

При значении `true` и отключённом `xudp` используется кодирование UDP packet-addr. По умолчанию отключено.

## xudp

Использует кодирование XUDP. По умолчанию отключено.

## encryption

Клиентская конфигурация vless encryption:

`encryption: "mlkem768x25519plus.native/xorpub/random.1rtt/0rtt.(padding len).(padding gap).(X25519 Password).(ML-KEM-768 Client)..."`

(XTLS Vision у native/xorpub может выполнять Splice. `1rtt` использует только полное рукопожатие 1-RTT; `0rtt` повторно использует ticket для 0-RTT, когда число секунд в выданном сервером ticket не равно нулю и он не истёк, а в противном случае всё равно выполняет полное рукопожатие 1-RTT.)

`/` означает, что можно выбрать только одно; после него следует как минимум одно значение base64, сцепляемое без ограничения, генерируемое сервером. При подстановке скобки нужно убрать.

Дополнение (padding) необязательно и действует только на полное рукопожатие 1-RTT; при повторном использовании 0-RTT не отправляется и служит устранению характеристик длины рукопожатия. Значение по умолчанию на обоих концах — "100-111-1111.75-0-111.50-0-3333":

* После client/server hello 1-RTT с вероятностью 100% добавляет случайное дополнение от 111 до 1111 байт

* С вероятностью 75% ждёт случайные 0–111 миллисекунд ("probability-from-to")

* Снова с вероятностью 50% отправляет случайное дополнение от 0 до 3333 байт (при 0 Write() не выполняется)

* Сервер и клиент могут задавать разные параметры дополнения, сцепляемые без ограничения в порядке len, gap; первое дополнение должно иметь вероятность 100% и не менее 35 байт

## network

Транспортный уровень. По умолчанию: `tcp`. Возможные значения: `tcp`/`ws`/`httpupgrade`/`http`/`h2`/`grpc`/`xhttp`; см. [Конфигурация транспортного уровня](./transport.md).
