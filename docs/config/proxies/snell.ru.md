# Snell

```{.yaml linenums="1"}
proxies:
- name: "snell"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # userkey: per-user-client-id # v6 only; sent as the Snell ClientID
  # version: 4 # support 1/2/3/4/5/6
  # udp: true # support UDP on version 3/4/5/6
  # reuse: false # v4/5/6 only
  # mode: default # v6 only, default / unshaped / unsafe-raw, must match the server
  # obfs-opts:
  #   mode: http # http/tls/shadow-tls/jls(http/tls недоступны в v6)
  #   host: bing.com

- name: "snell-shadow-tls"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # version: 4
  # udp: true
  # reuse: false
  # client-fingerprint: chrome
  obfs-opts:
     mode: shadow-tls
     host: bing.com
     password: "shadow_tls_password"
     version: 2
     alpn: ["h2"]
     # fingerprint: xxxx
     # skip-cert-verify: true
     # name-cert-verify: example.com
     # certificate: cert.pem
     # private-key: key.pem

- name: "snell-jls"
  type: snell
  server: server
  port: 44046
  psk: yourpsk
  # version: 4
  # client-fingerprint: chrome
  obfs-opts:
    mode: jls
    host: bing.com
    username: jls-user
    password: "jls_password"

```

[Общие поля](./index.md)

## psk

Обязательно. Предварительно распределённый ключ Snell. Для v6 его длина должна быть 12–255 байт.

## userkey

Только v6. Идентификатор клиента Snell (ClientID), не более 255 байт. Отправляется с соединением, используется сервером для различения пользователей.

## version

Версия Snell. Возможные значения: `1`/`2`/`3`/`4`/`5`/`6`. По умолчанию: `1`. Только v3/4/5/6 поддерживают UDP, и также нужно задать общее поле `udp: true`.

## reuse

Необязательно для v4/5/6. Включает формат кадров повторного использования соединения CONNECT_V2. По умолчанию отключено. Каждое соединение по-прежнему устанавливается заново.

## mode

Только v6. Возможные значения: `default`/`unshaped`/`unsafe-raw`. По умолчанию: `default`. Должен совпадать с сервером.

## client-fingerprint

Клиентский отпечаток TLS, используемый в рукопожатии обфускации `shadow-tls`/`jls`; значения см. в разделе [Конфигурация TLS](./tls.md#client-fingerprint).

## obfs-opts

Настройки обфускации Snell.

### obfs-opts.mode

Режим обфускации Snell. Возможные значения: `http`/`tls`/`shadow-tls`/`jls`. Если не задан, обфускация не используется. `http`/`tls` недоступны в v6.

### obfs-opts.host

Доменное имя обфускации. По умолчанию: `bing.com`. Для `shadow-tls`/`jls` это доменное имя цели рукопожатия и должно быть задано.

### obfs-opts.password

Пароль обфускации; задаётся только при `mode: shadow-tls`/`jls`.

Для `shadow-tls` это пароль ShadowTLS; для `jls` — пароль JLS, используется вместе с `obfs-opts.username`.

### obfs-opts.version

Версия ShadowTLS. Возможные значения: `1`/`2`/`3`. По умолчанию: `2`. Задаётся только при `mode: shadow-tls`.

### obfs-opts.alpn

ALPN рукопожатия (массив строк). По умолчанию: `[h2, http/1.1]`. Задаётся только при `mode: shadow-tls`/`jls`.

### obfs-opts.username

Имя пользователя JLS; задаётся только при `mode: jls`. Пароль заполняется в `obfs-opts.password`.

### obfs-opts.fingerprint / skip-cert-verify / name-cert-verify / certificate / private-key

Проверка сертификата и клиентский сертификат для рукопожатия ShadowTLS; задаются только при `mode: shadow-tls`. Смысл см. в разделе [Конфигурация TLS](./tls.md).
