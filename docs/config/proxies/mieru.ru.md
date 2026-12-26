# Mieru

```{.yaml linenums="1"}
proxies:
  - name: mieru
    type: mieru
    server: server
    port: 2999
    # port-range: 2090-2099
    transport: TCP
    username: user
    password: password
    multiplexing: MULTIPLEXING_LOW
    handshake-mode: HANDSHAKE_STANDARD
    traffic-pattern: ""
```

[Общие поля](./index.md)

## username

Обязательное поле: имя пользователя для аутентификации.

## password

Обязательное поле: пароль для аутентификации.

## port-range

Диапазон портов, например `2090-2099`; необходимо указать ровно одно из полей `port` и `port-range` — нельзя задавать оба или оставлять оба пустыми.

## transport

Обязательное поле: транспортный протокол для передачи трафика, `TCP` или `UDP`.

## multiplexing

Уровень мультиплексирования: допустимые значения `MULTIPLEXING_OFF`, `MULTIPLEXING_DEFAULT`, `MULTIPLEXING_LOW`, `MULTIPLEXING_MIDDLE`, `MULTIPLEXING_HIGH`, по умолчанию `MULTIPLEXING_LOW` (эквивалентно `MULTIPLEXING_DEFAULT`); `MULTIPLEXING_OFF` отключает мультиплексирование.

## handshake-mode

Режим рукопожатия: допустимые значения `HANDSHAKE_DEFAULT`, `HANDSHAKE_STANDARD`, `HANDSHAKE_NO_WAIT`. И `HANDSHAKE_DEFAULT`, и `HANDSHAKE_STANDARD` (по умолчанию) ожидают завершения рукопожатия, а `HANDSHAKE_NO_WAIT` использует рукопожатие 0-RTT.

## traffic-pattern

Строка base64 для тонкой настройки сетевого поведения протокола; пустая строка означает поведение по умолчанию. Формат см. в [описании traffic-pattern от mieru](https://github.com/enfein/mieru/blob/main/docs/traffic-pattern.md).
