# Прокси-порты

Все верхнеуровневые поля портов по умолчанию равны `0`, то есть соответствующее входящее подключение не открывается; указание номера порта открывает его.

```{.yaml linenums="1"}
port: 7890 # прокси-порт HTTP; HTTPS через туннель CONNECT
socks-port: 7891 # прокси-порт SOCKS4/4a/5
mixed-port: 7892 # смешанный порт: пересылка HTTP, туннель CONNECT для HTTPS и SOCKS5
redir-port: 7893 # порт прозрачного прокси Redirect; TCP как Redirect, UDP на том же порту как TProxy
tproxy-port: 7894 # порт прозрачного прокси TProxy, проксирует TCP и UDP
```

!!! note
    Redirect работает в Linux, Android и macOS; TProxy — в Linux и Android. Для прозрачного прокси нужны правила системного брандмауэра или маршрутизации, направляющие трафик на соответствующий порт.

UDP на верхнеуровневом `redir-port` обрабатывается как TProxy, с именем входящего подключения `DEFAULT-TPROXY`; запись `redir` в `listeners` обрабатывает только TCP.

## Адрес прослушивания и контроль доступа

## allow-lan

`allow-lan` по умолчанию `false`; порты прослушивают только `127.0.0.1`.
При значении `true` прослушивание выполняется по `bind-address`.

`bind-address` по умолчанию `"*"` (все адреса); можно также указать конкретный IP или `localhost`.

```{.yaml linenums="1"}
allow-lan: true
bind-address: "*"
lan-allowed-ips:
  - 0.0.0.0/0
  -::/0
lan-disallowed-ips: []
```

`lan-allowed-ips` по умолчанию `0.0.0.0/0` и `::/0`; `lan-disallowed-ips` по умолчанию пуст.
Оба являются списками CIDR. Они действуют на верхнеуровневые `port`, `socks-port` и `mixed-port`, а также на Listener HTTP, SOCKS и Mixed без `users`, независимо от `allow-lan`. Listener с указанным `users` (включая `users: []`) этими списками не ограничивается; `skip-auth-prefixes` также действует только на первые.

`allow-lan` действует только на верхнеуровневые порты; адрес прослушивания [Listeners](./listeners/index.md) определяется собственным `listen` каждого из них.

## authentication {#authentication}

`authentication` — глобальная аутентификация пользователей для верхнеуровневых портов: список `имя пользователя:пароль`, по умолчанию пуст (без аутентификации).
`skip-auth-prefixes` — список CIDR источников, освобождённых от аутентификации.

```{.yaml linenums="1"}
authentication:
  - user1:password1
  - user2:password2
skip-auth-prefixes:
  - 127.0.0.1/8
```

Listener HTTP, SOCKS и Mixed следуют глобальной аутентификации, если `users` не указан.
Если указан, действует список этого Listener; `users: []` означает отсутствие аутентификации. В обоих случаях также обходятся списки LAN и `skip-auth-prefixes`.

Подробнее см. [Общую конфигурацию](../general.md).
