# Shadowsocks

```{.yaml linenums="1"}
listeners:
  - name: ss-in
    type: shadowsocks
    port: 10001
    listen: 0.0.0.0
    # routing-mark: 0 # установить routing-mark для слушающего сокета (только Linux / Android)
    cipher: 2022-blake3-aes-256-gcm
    password: "vlmpIPSyHH6f4S8WVPdRIHIlzmB+GIRfoH3aNJ/t9Gg="
    # users: # несколько пользователей; совпавшее имя пользователя можно использовать в правилах IN-USER
    #   username1: 6NNH4wlU1Sg+r8uILmCzg9qogjbKGDh/RXT7SYwFx1g=
    #   username2: 9x0ZrXIZTB5+nwF4QzF+Rn4KfJ2kchNm74aOYhZ+8Sg=
    udp: true
    # simple-obfs: # только TCP
    #   enable: false # true включает
    #   mode: http # одно из: http, tls
    # shadow-tls: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   version: 3
    #   users:
    #     - name: 1
    #       password: password
    #   handshake:
    #     dest: test.com:443
    # jls-config: # см. «Защитные обёртки» в общих полях
    #   enable: true
    #   users:
    #     - username: jls-user
    #       password: jls-password
    #   dest: www.example.com:443
    # mux-option: # см. «mux-option» в общих полях
    #   padding: true
```

## [Общие поля](./index.md)

Полный список полей `shadow-tls` и `jls-config` см. в [общих полях](./index.md#security); они взаимоисключающи.UDP не проходит через обёртку ShadowTLS / JLS.

## Настройки протокола

### cipher

Метод шифрования, обязательно. Доступные значения: 

#### AEAD 2022

`2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `2022-blake3-chacha20-poly1305`, `2022-blake3-chacha8-poly1305`

#### AEAD

`aes-128-gcm`, `aes-256-gcm`, `aes-128-ccm`, `aes-256-ccm`, `aes-128-gcm-siv`, `aes-256-gcm-siv`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`

#### Поточные шифры

`aes-128-ctr`, `aes-192-ctr`, `aes-256-ctr`, `aes-128-cfb`, `aes-192-cfb`, `aes-256-cfb`, `rc4-md5`, `chacha20-ietf`

#### `none`

### password

Пароль. Для шифров AEAD 2022 пароль — это base64-кодировка ключа соответствующей длины; его можно сгенерировать командой `openssl rand --base64 <число-байт>`.
`2022-blake3-aes-128-gcm` использует 16 байт; остальные шифры AEAD 2022 — 32 байта. Для других шифров подходит любая строка.

### udp

Прослушивать ли UDP; по умолчанию `true`.

### users

Настройки нескольких пользователей в формате `имя пользователя: пароль`.Совпавшее имя пользователя можно использовать в правилах `IN-USER`.
Несколько пользователей можно использовать только с шифрами AEAD и `2022-blake3-aes-*`: 

* `2022-blake3-aes-*`: `password` выше — PSK серверной стороны, а записи здесь — PSK пользователей; пароль клиента — `PSK-сервера:PSK-пользователя`.
* Шифры AEAD: `password` выше нужно оставить пустым; пароль клиента — пароль, указанный здесь.
  Пакеты AEAD не содержат идентификатора пользователя, поэтому серверная сторона должна по очереди перебирать пароли всех пользователей. При большом числе пользователей используйте `2022-blake3-aes-*`.

### simple-obfs

Обфускация TCP simple-obfs, включается через `enable: true`; `mode` — одно из `http`/`tls`.
