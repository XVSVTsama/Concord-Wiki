# <span class="concord-new-title">Gost relay</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#gost-relay}

Поддерживает TCP и UDP с привязкой к назначению.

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

На сервере должен быть включён параметр `nodelay: true`, чтобы ответ на CONNECT приходил до данных приложения.

При включённом `mux` на сервере необходимо установить `mux.version: 1`.

## username / password

Имя пользователя и пароль для аутентификации relay.

## <span class="concord-new-field">forward</span>

Режим пересылки, по умолчанию отключён. Когда он включён, соединение не несёт адреса назначения; сервер определяет назначение по своей конфигурации пересылки.

## <span class="concord-new-field">mux</span>

Включает мультиплексирование smux v1 на каждом соединении. По умолчанию отключено.

## tls

Включает TLS поверх соединения relay. По умолчанию отключено.

Поля TLS см. в разделе [Конфигурация TLS](./tls.md): `sni`, `skip-cert-verify`, `name-cert-verify`, `fingerprint`, `certificate`, `private-key`, `client-fingerprint`.

## udp

Передаёт UDP (сессии UDP с привязкой к назначению). По умолчанию отключено.
