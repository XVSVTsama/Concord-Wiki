# Конфигурация TLS

В этом разделе собраны параметры TLS, доступные для узлов разных протоколов. Поддерживаемые поля и используемый ключ SNI (`sni` или `servername`) см. на страницах соответствующих протоколов.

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

Определяет, включать ли TLS; по умолчанию отключено.

Узлы `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `shadowquic`, `naive` всегда используют TLS, поэтому указывать это поле не нужно; для `vmess`, `vless`, `http`, `socks5`, `gost-relay` включение управляется этим полем.

## sni

Указание имени сервера (SNI) в TLS-рукопожатии. Поле `sni` используется в протоколах `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `http`, `gost-relay` и `naive`.

Если поле не указано, берётся адрес из `server`. У `masque` и `shadowquic` для `sni` есть собственные значения по умолчанию — см. страницы этих протоколов.

## servername

Также задаёт указание имени сервера (SNI), но это имя поля используется только в `vmess` и `vless`.

Если поле пустое, оно также заменяется адресом из `server`.

## fingerprint

Отпечаток SHA256 сертификата сервера, используемый для проверки сертификата удалённой стороны по закреплённому значению.

* Если указан отпечаток конечного сертификата (того, который непосредственно содержит имя SNI), проверяется только соответствие фактически возвращённого сервером сертификата этому отпечатку;
* Если указан отпечаток промежуточного или корневого сертификата, проверяется, что цепочка сертификатов сервера выпущена этим сертификатом, и одновременно — соответствие требованиям к имени SNI/servername;
* Здесь подразумевается отпечаток всего сертификата, а не отпечаток открытого ключа, как в HPKP.

## alpn

Список согласования прикладных протоколов (ALPN) — массив строк, упорядоченный от более высокого приоритета к более низкому.

Если обе стороны используют ALPN, из списка согласуется общий протокол; при отсутствии пересечения соединение установить не удаётся.

## skip-cert-verify

Пропускает обычную проверку сертификата сервера; по умолчанию отключено. Даже при включённом пропуске, если заданы `fingerprint` или `name-cert-verify`, соответствующая проверка по отпечатку или имени всё равно выполняется.

## name-cert-verify

Изменяет только цель сравнения DNSName в сертификате и не влияет на SNI.

## certificate

Клиентский сертификат: можно указать текст PEM или путь к файлу сертификата; при настройке вместе с `private-key` включает двусторонний TLS (mTLS).

## private-key

Клиентский закрытый ключ: также текст PEM или путь к файлу; при указании вместе с `certificate` включает двусторонний TLS (mTLS).

## client-fingerprint

Клиентский TLS-отпечаток (на основе uTLS), благодаря которому ClientHello имитирует настоящий браузер.

Допустимые значения: `chrome`, `firefox`, `safari`, `ios`, `android`, `edge`, `360`, `qq`, `chrome120`, `firefox120`, `safari16`, `random`, `none`; при выборе `random` случайным образом с учётом весов выбирается отпечаток одного из браузеров.

Старые имена `chrome_psk`, `chrome_psk_shuffle`, `chrome_padding_psk_shuffle`, `chrome_pq`, `chrome_pq_psk` обрабатываются как `chrome`, а `randomized` — как `random`.

Параметр применяется к `vmess`, `vless`, `trojan`, `anytls`, `gost-relay`, а также к рукопожатию плагинов `shadow-tls`/`jls` в `ss` и `snell`. Для QUIC-узлов вроде `hysteria`, `hysteria2`, `tuic` он игнорируется и действует только на TCP TLS-рукопожатие. В `naive` отпечаток всегда Chrome.

## reality-opts {#reality-opts}

Настройки REALITY. REALITY включается, как только задан этот блок и `public-key` в нём не пуст; поддерживается в `vmess`, `vless`, `trojan`. Когда узел использует транспорт `ws` или `httpupgrade` с включённым TLS и без `shadow-tls-opts` и `jls-opts`, `reality-opts` игнорируется, как в mihomo, с записью уровня `info`, и узел подключается по обычному TLS; без TLS или при одновременном задании `shadow-tls-opts` или `jls-opts` узел не строится.

### reality-opts.public-key

Указывается внутри `reality-opts`: открытый ключ, парный закрытому ключу REALITY сервера, в виде 32 байт в кодировке base64url. Пустая строка молча оставляет REALITY выключенным, и соединение идёт как обычный TLS.

### reality-opts.short-id

Один из short id, настроенных на сервере: шестнадцатеричная строка чётной длины не более 16 символов.

### reality-opts.support-x25519mlkem768

Определяет, включать ли обмен ключами X25519MLKEM768; по умолчанию отключено.

## ech-opts

Настройки Encrypted Client Hello.

Поддерживаемые типы узлов: `vmess`, `vless`, `trojan`, `anytls`, `hysteria`, `hysteria2`, `tuic`, `naive`; для `ss` настройки ECH для `v2ray-plugin` и `gost-plugin` задаются внутри `plugin-opts`.

### ech-opts.enable

Определяет, использовать ли ECH; по умолчанию отключено.

### ech-opts.config

Конфигурация ECH в кодировке base64, декодируемая по правилам Go `StdEncoding` (символы `\r` и `\n` игнорируются, ненулевые хвостовые биты заполнения допускаются). Если поле пустое, конфигурация запрашивается извне через HTTPS-записи DNS.

Если сервер отклоняет ECH и передаёт `retry_configs`, клиент повторяет попытку с этим списком — как по TCP, так и по QUIC, для каждого адреса сервера, к которому выполняется подключение. Список принимается только в том случае, если внешний сертификат сервера проходит проверку для `public_name` из конфигурации ECH с корневыми сертификатами по умолчанию; `skip-cert-verify`, `name-cert-verify` и `fingerprint` к этому отклонённому рукопожатию не применяются. Узел Hysteria2 с `realm-opts` использует список при следующем подключении.

### ech-opts.query-server-name

Доменное имя, записи для которого запрашиваются в DNS при автоматическом получении конфигурации ECH.

## shadow-tls-opts

Настройки ShadowTLS; поддерживаются в `vmess`, `vless`, `trojan`, `anytls`.

SNI для ShadowTLS берётся из собственного `sni`/`servername` узла, а параметры проверки сертификата и отпечатка узла применяются к цели рукопожатия. Если не указаны ни `password`, ни `version`, ShadowTLS не включается.

### shadow-tls-opts.version

Версия ShadowTLS: допустимые значения `1`, `2`, `3`, по умолчанию `2`.

### shadow-tls-opts.password

Пароль ShadowTLS.

## jls-opts

Настройки JLS; поддерживаются в `vmess`, `vless`, `trojan`, `anytls`.

SNI для JLS также берётся из собственного `sni`/`servername` узла. Поля `username` и `password` нужно задавать вместе или вместе оставлять пустыми; если не указано ни одного, JLS не включается.

### jls-opts.username

Имя пользователя для аутентификации JLS.

### jls-opts.password

Пароль для аутентификации JLS.
