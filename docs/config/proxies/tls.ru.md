# Конфигурация TLS

Поля TLS, доступные узлам протоколов. Доступность поля и имя поля SNI (`sni` или `servername`) зависят от протокола; см. пример на странице каждого протокола.

```{.yaml linenums="1"}
proxies:
- name: "tls-example"
  type: vless
  server: server
  port: 443
  uuid: uuid
  tls: true
  servername: example.com
  fingerprint: xxx
  alpn:
  - h2
  - http/1.1
  skip-cert-verify: true
  # name-cert-verify: example.com
  # certificate: cert.pem
  # private-key: key.pem
  client-fingerprint: chrome
  # ech-opts:
  #   enable: true
  #   config: base64_encoded_config
  #   query-server-name: xxx.com
  # reality-opts:
  #   public-key: xxxx
  #   short-id: xxxx
  #   support-x25519mlkem768: true
  # shadow-tls-opts:
  #   version: 3
  #   password: "password"
  # jls-opts:
  #   username: jls-user
  #   password: "password"
```

## tls

Включает TLS. По умолчанию отключено.

`trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `shadowquic` и `naive` принудительно включают TLS, заполнять не нужно. Для `vmess`, `vless`, `http`, `socks5` и `gost-relay` это поле включает и выключает TLS.

## sni / servername

Индикация имени сервера (SNI). `vmess` и `vless` используют `servername`; `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `http`, `gost-relay` и `naive` используют `sni`. `socks5` это поле не использует.

Если пусто, используется адрес `server`. У `masque` и `shadowquic` для `sni` есть свои значения по умолчанию; см. страницы протоколов.

## fingerprint

Отпечаток SHA256 сертификата сервера; проверка закрепляется за этим сертификатом. Его можно получить следующей командой:

```bash
openssl x509 -noout -fingerprint -sha256 -inform pem -in yourcert.pem
```

!!! warning

    * Если задан отпечаток листового сертификата (сертификата, содержащего имя SNI), проверяется только соответствие присланного сервером сертификата этому отпечатку
    * Если задан отпечаток промежуточного или корневого сертификата, проверяется, что цепочка сертификатов сервера выпущена этим сертификатом и соответствует требованию SNI/servername
    * Это отпечаток полного сертификата, а не отпечаток открытого ключа сертификата HPKP

## alpn

Список согласования протокола прикладного уровня (массив строк), в порядке предпочтения.

Если обе стороны поддерживают ALPN, из списка выбирается один протокол; при отсутствии общего протокола соединение завершается ошибкой. Узлы `http`, `socks5`, `gost-relay` и `naive` это поле не используют.

См. [Application-Layer Protocol Negotiation](https://en.wikipedia.org/wiki/Application-Layer_Protocol_Negotiation)

## skip-cert-verify

Пропуск проверки сертификата. По умолчанию отключено. Если заданы `fingerprint` или `name-cert-verify`, соответствующая закреплённая проверка / проверка имени всё равно выполняется.

## name-cert-verify

Меняет только цель проверки DNSName сертификата, не меняя SNI.

## certificate

Клиентский сертификат: текст PEM или путь к файлу сертификата. При совместном заполнении с `private-key` включается mTLS. `naive` это поле не поддерживает.

## private-key

Клиентский закрытый ключ: текст PEM или путь к файлу закрытого ключа. При совместном заполнении с `certificate` включается mTLS. `naive` это поле не поддерживает.

## client-fingerprint

Клиентский отпечаток TLS (uTLS), имитирующий ClientHello браузера.

Возможные значения: `chrome`/`firefox`/`safari`/`ios`/`android`/`edge`/`360`/`qq`/`chrome120`/`firefox120`/`safari16`/`random`/`none`. `random` выбирает отпечаток браузера случайно с учётом весов.

Старые имена `chrome_psk`, `chrome_psk_shuffle`, `chrome_padding_psk_shuffle`, `chrome_pq` и `chrome_pq_psk` обрабатываются как `chrome`, а `randomized` — как `random`.

Применимо к `vmess`, `vless`, `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic` и `gost-relay`, а также к рукопожатию плагинов `shadow-tls`/`jls` у `ss` и `snell`. Узлы `http`, `socks5` и `naive` это поле не используют (`naive` всегда использует отпечаток Chrome).

## reality-opts

Конфигурация REALITY. REALITY включается, когда поле заполнено и `public-key` не пуст. Применимо к `vmess`, `vless` и `trojan`; нельзя сочетать с транспортами `ws`/`httpupgrade`.

### reality-opts.public-key

Обязательно. Открытый ключ, соответствующий закрытому ключу сервера REALITY (32 байта, кодировка base64url).

### reality-opts.short-id

Один из short id сервера: шестнадцатеричная строка чётной длины, не более 16 символов.

### reality-opts.support-x25519mlkem768

Поддержка обмена ключами X25519MLKEM768. По умолчанию отключено.

## ech-opts

Конфигурация ECH (Encrypted Client Hello).

Применимо к `vmess`, `vless`, `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic` и `naive`. Для `v2ray-plugin`/`gost-plugin` у `ss` заполняется внутри `plugin-opts`.

### ech-opts.enable

Включает ECH. По умолчанию отключено.

### ech-opts.config

Конфигурация ECH в кодировке base64. Если пусто, получается запросом DNS-записи HTTPS.

Если сервер отклоняет ECH и возвращает `retry_configs`, TCP-соединение повторяет попытку один раз с этим списком.

### ech-opts.query-server-name

Доменное имя, используемое при запросе конфигурации ECH через DNS.

## shadow-tls-opts

Конфигурация ShadowTLS, применима к `vmess`, `vless`, `trojan` и `anytls`.

Собственный `sni`/`servername` узла используется как SNI ShadowTLS. Настройки проверки сертификата и отпечатка узла действуют на цель рукопожатия. Если не заданы ни `password`, ни `version`, не включается.

### shadow-tls-opts.version

Версия ShadowTLS. Поддерживаются: `1`/`2`/`3`. По умолчанию: `2`.

### shadow-tls-opts.password

Пароль ShadowTLS.

## jls-opts

Конфигурация JLS, применима к `vmess`, `vless`, `trojan` и `anytls`.

Собственный `sni`/`servername` узла используется как SNI JLS. `username` и `password` должны быть либо оба заданы, либо оба опущены; при опущении не включается.

### jls-opts.username

Имя пользователя JLS.

### jls-opts.password

Пароль JLS.
