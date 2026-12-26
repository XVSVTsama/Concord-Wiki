# Gost relay {#gost-relay}

Gost relay работает с TCP, а также поддерживает передачу UDP-сессий с привязкой к целевому адресу.

```{.yaml linenums="1"}
proxies:
- name: "gost-relay"
  type: gost-relay
  server: server
  port: 443
  # username: username
  # password: "password"
  # forward: false
  # mux: false
  # tls: true
  # sni: example.com
  # skip-cert-verify: true
  # name-cert-verify: example.com
  # fingerprint: xxxx
  # certificate: cert.pem
  # private-key: key.pem
  # client-fingerprint: chrome
  # udp: true
```

[Общие поля](./index.md)

Ответ на запрос CONNECT до прихода данных приложения требует настройки `nodelay: true` на сервере.

Если на клиенте включён `mux`, на сервере необходимо установить `mux.version` в значение `1`.

## username

Имя пользователя для аутентификации relay.

## password

Пароль для аутентификации relay.

## forward

При включении переводит соединение в режим пересылки (по умолчанию выключен): соединение больше не содержит целевой адрес, а фактическое направление определяется конфигурацией пересылки на сервере.

## mux

Мультиплексирует потоки через smux v1 в одном соединении; по умолчанию отключено.

## tls

Оборачивает соединение relay в TLS; по умолчанию отключено.

Доступные поля TLS: `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`, `client-fingerprint`; описание см. в разделе [Конфигурация TLS](./tls.md).

## udp

Передаёт UDP-трафик (UDP-сессии с привязкой к цели); по умолчанию отключено.
