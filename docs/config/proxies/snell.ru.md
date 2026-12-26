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
  #   mode: http # http/tls/shadow-tls/jls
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

Обязательное поле: предварительно распределённый ключ Snell (PSK). При использовании v6 его длина должна быть от 12 до 255 байт.

## userkey

Поддерживается только в v6: идентификатор клиента Snell (ClientID) длиной до 255 байт. Отправляется вместе с соединением, чтобы сервер различал пользователей.

## version

Версия протокола Snell: допустимые значения `1`, `2`, `3`, `4`, `5`, `6`, по умолчанию `1`. Передавать UDP могут только версии начиная с v3 (v3/4/5/6), и для этого также необходимо установить общее поле `udp` в `true`.

## reuse

Доступно для v4/5/6; при включении используется формат кадров повторного использования CONNECT_V2, по умолчанию отключено; даже при включении каждое соединение всё равно создаётся заново.

## mode

Только для v6: допустимые значения `default`, `unshaped`, `unsafe-raw`, по умолчанию `default`; значение должно совпадать с настройкой сервера.

## client-fingerprint

Клиентский TLS-отпечаток, используемый при обфусцированном рукопожатии `shadow-tls` или `jls`; допустимые значения см. в разделе [Конфигурация TLS](./tls.md#client-fingerprint).

## obfs-opts

Управляет слоем обфускации Snell.

### obfs-opts.mode

Способ обфускации Snell: можно указать `http`, `tls` (требует `version` от 1 до 5), `shadow-tls` или `jls`; если поле не задано, обфускация не используется.

### obfs-opts.host

Доменное имя для обфускации, по умолчанию `bing.com`. В режимах `shadow-tls` или `jls` оно задаёт целевой домен рукопожатия и должно быть указано явно.

### obfs-opts.password

Пароль слоя обфускации; используется только при `mode`, равном `shadow-tls` или `jls`.

В режиме `shadow-tls` это пароль ShadowTLS, а в режиме `jls` — пароль JLS, который используется вместе с `obfs-opts.username`.

### obfs-opts.version

Версия ShadowTLS: допустимые значения `1`, `2`, `3`, по умолчанию `2`; указывается только при `mode: shadow-tls`.

### obfs-opts.alpn

ALPN, используемый в обфусцированном рукопожатии (массив строк), по умолчанию `[h2, http/1.1]`; применяется только в режимах `shadow-tls` и `jls`.

### obfs-opts.username

Имя пользователя JLS, необходимо только при `mode: jls`; соответствующий пароль указывается в `obfs-opts.password`.

### obfs-opts.fingerprint

Отпечаток для проверки сертификата рукопожатия ShadowTLS; указывается только при `mode: shadow-tls`, значение см. в разделе [Конфигурация TLS](./tls.md).

### skip-cert-verify

Определяет, пропускать ли проверку сертификата в рукопожатии ShadowTLS; указывается только при `mode: shadow-tls`, значение см. в разделе [Конфигурация TLS](./tls.md).

### name-cert-verify

Параметр проверки имени сертификата в рукопожатии ShadowTLS; указывается только при `mode: shadow-tls`, значение см. в разделе [Конфигурация TLS](./tls.md).

### certificate

Клиентский сертификат, используемый в рукопожатии ShadowTLS; указывается только при `mode: shadow-tls`, значение см. в разделе [Конфигурация TLS](./tls.md).

### private-key

Клиентский закрытый ключ, используемый в рукопожатии ShadowTLS; указывается только при `mode: shadow-tls`, значение см. в разделе [Конфигурация TLS](./tls.md).
