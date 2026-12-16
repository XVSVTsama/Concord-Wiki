# Mieru

```{.yaml linenums="1"}
proxies:
  - name: mieru
    type: mieru
    server: server
    port: 2999
    port-range: 2090-2099
    transport: TCP
    username: user
    password: password
    multiplexing: MULTIPLEXING_LOW
    handshake-mode: HANDSHAKE_STANDARD
    traffic-pattern: ""
```

[Общие поля](./index.md)

## username / password

Обязательные поля. Имя пользователя и пароль для аутентификации.

## port-range

Диапазон портов, например `2090-2099`. Необходимо указать хотя бы одно из полей `port` и `port-range`.

## transport

Обязательное поле. Транспортный протокол: `TCP` или `UDP`. Транспорт UDP нельзя сочетать с `dialer-proxy`.

## multiplexing

Уровень мультиплексирования: `MULTIPLEXING_OFF`, `MULTIPLEXING_LOW`, `MULTIPLEXING_MIDDLE` или `MULTIPLEXING_HIGH`. По умолчанию: `MULTIPLEXING_LOW`. Значение `MULTIPLEXING_OFF` отключает мультиплексирование.

## handshake-mode

Режим рукопожатия. `HANDSHAKE_STANDARD` (по умолчанию) ожидает завершения рукопожатия; `HANDSHAKE_NO_WAIT` включает рукопожатие 0-RTT.

## traffic-pattern

Строка в кодировке base64 для тонкой настройки сетевого поведения. Формат см. в [официальной документации mieru](https://github.com/enfein/mieru/blob/main/docs/traffic-pattern.md).
