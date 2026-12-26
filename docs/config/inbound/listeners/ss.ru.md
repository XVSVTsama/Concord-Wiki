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
    #   enable: false # включается при значении true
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

Полный список полей `shadow-tls` и `jls-config` см. в [общих полях](./index.md#security); они взаимоисключающи. UDP-трафик не оборачивается в ShadowTLS или JLS.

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

Пароль. Для методов AEAD 2022 пароль должен быть base64-кодировкой ключа соответствующей длины: `2022-blake3-aes-128-gcm` требует 16-байтовый ключ, остальные методы AEAD 2022 — 32 байта. Для остальных методов подходит любая строка.

### udp

Включать ли прослушивание UDP; по умолчанию `true`.

### users

Таблица нескольких пользователей; записи имеют вид `имя пользователя: пароль`; имя пользователя, успешно прошедшее аутентификацию, можно использовать в правилах `IN-USER`.
Несколько пользователей поддерживаются только с методами AEAD и семейства `2022-blake3-aes-*`:

* `2022-blake3-aes-*`: в `password` выше указывается PSK сервера, а каждая запись здесь — PSK соответствующего пользователя; клиент записывает пароль как `PSK-сервера:PSK-пользователя`.
* Методы AEAD: `password` выше нужно оставить пустым, а клиент напрямую использует соответствующий пароль отсюда.
  Сами пакеты AEAD не несут идентификатора пользователя, поэтому сервер должен по очереди перебрать пароли всех пользователей.

### simple-obfs

Включает обфускацию simple-obfs для TCP-соединений: действует при `enable: true`; `mode` может быть `http` или `tls`.
