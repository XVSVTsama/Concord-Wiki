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
    `xtls-rprx-vision` по эффекту управления потоком соответствует `xtls-*-udp443` в Xray-core.

[Общие поля](./index.md)

[Поля TLS](./tls.md)

## uuid

Обязательное поле: ID пользователя VLESS.

## flow

Подпротокол VLESS. Сейчас допустимо значение `xtls-rprx-vision`; если поле не указано, управление потоком не используется.

## packet-encoding

Способ кодирования UDP-пакетов: допустимые значения `packetaddr`, `packet` (оба означают кодирование packet-addr), `xudp`. Если поле не задано, VLESS использует XUDP.

## packet-addr

При значении `true` и выключенном `xudp` для UDP используется кодирование packet-addr; по умолчанию отключено.

## xudp

Включает кодирование XUDP; по умолчанию отключено. Если `packet-encoding` не указан, VLESS и так по умолчанию использует XUDP; как только `packet-encoding` устанавливается в `packetaddr` или `packet`, применяется packet-addr, и эта явная настройка имеет приоритет над данным полем.

## encryption

Клиентская конфигурация VLESS encryption:

`encryption: "mlkem768x25519plus.native/xorpub/random.1rtt/0rtt.(padding len).(padding gap).(X25519 Password).(ML-KEM-768 Client)..."`

`1rtt` означает, что всегда выполняется полное рукопожатие 1-RTT; `0rtt` же использует ticket для 0-RTT, если заданное сервером время жизни ticket в секундах не равно нулю и ещё не истекло, а иначе выполняется полное рукопожатие 1-RTT.


Секцию Padding можно опустить; она влияет только на полное рукопожатие 1-RTT, при повторном использовании 0-RTT не передаётся и служит для сокрытия характеристик длины рукопожатия. Значение по умолчанию и на сервере, и на клиенте — `"100-111-1111.75-0-111.50-0-3333"`.

* после client/server hello в 1-RTT с вероятностью 100% добавляется случайное заполнение от 111 до 1110 байт;

* с вероятностью 76/100 выполняется случайная задержка от 0 до 110 миллисекунд (запись `probability-from-to`);

* затем с вероятностью 51/100 отправляется ещё случайное заполнение от 0 до 3332 байт, а если результат равен 0, оно не отправляется;

* сервер и клиент могут задать различные параметры заполнения; секции чередуются как len и gap. Сумма верхних границ всех секций len не должна превышать 65553, вероятность первой секции должна быть равна 100%, а нижняя и верхняя границы случайной длины этой секции должны быть не меньше 35 байт.

## network

Выбор транспортного уровня, по умолчанию `tcp`; допустимые значения `tcp`, `ws`, `httpupgrade`, `http`, `h2`, `grpc`, `xhttp`; подробнее см. в разделе [Конфигурация транспортного уровня](./transport.md).
