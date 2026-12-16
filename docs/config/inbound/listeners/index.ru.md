# Общие поля Listener

Каждая запись в `listeners` — входящее подключение, запускаемое и останавливаемое хостом.
Порты, которые не удалось привязать, записываются и повторяются при следующей перезагрузке; остальные порты продолжают обслуживать.

```{.yaml linenums="1"}
listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    listen: 0.0.0.0
    routing-mark: 0
    rule: sub-rule-1
    proxy: proxy
```

## name

Имя входящего подключения, обязательно и должно быть уникальным. Его можно сопоставлять через `IN-NAME` во [входящих правилах](../../rules/index.md#in-name).
Тип и пользователя входящего подключения можно сопоставлять через `IN-TYPE` и `IN-USER` соответственно.

## type

Тип входящего подключения, обязательно. Доступные типы см. в [конфигурации входящих подключений](../index.md#listener-types).

## listen

Адрес прослушивания, IP-литерал. По умолчанию `0.0.0.0` (все адреса). Верхнеуровневый `allow-lan` не сужает область прослушивания Listener.

## port

Порт прослушивания. Поддерживаются отдельные порты и запись диапазонов, например `200,302` и `401-429`; для каждого из нескольких портов открывается отдельный слушатель.
Если не указан или равен `0`, порт выбирает система.

## routing-mark

Установить routing-mark для слушающего сокета; только Linux и Android, по умолчанию `0` (не устанавливается).

## rule

Использовать [подправило](../../sub-rule.md) как правила сопоставления этого входящего подключения. Если пусто, используется [`rules`](../../rules/index.md).
Если имя подправила не существует, возникает ошибка.

## proxy

Передавать трафик этого входящего подключения напрямую указанному [исходящему прокси](../../proxies/index.md) или [группе прокси](../../proxy-groups/index.md).
Если пусто, сопоставление идёт по `rules` (или по подправилу, указанному в `rule`).

!!! warning ""
    Если `proxy` не пусто, имя `proxy` здесь должно быть допустимым, иначе возникает ошибка.

## Поля TLS {#tls}

Для VMess, VLESS, Trojan, AnyTLS, Hysteria2, Hysteria2 Realm и TUIC можно настроить TLS: 

```{.yaml linenums="1"}
certificate:./server.crt # PEM-текст сертификата или путь к сертификату внутри домашнего каталога
private-key:./server.key # PEM-текст закрытого ключа или путь к закрытому ключу внутри домашнего каталога
client-auth-type: "" # "" / request / require-any / verify-if-given / require-and-verify
client-auth-cert:./client-ca.crt # PEM-текст сертификата клиентского CA или путь внутри домашнего каталога
ech-key: | # ключ ECH, PEM-текст или путь внутри домашнего каталога
  -----BEGIN ECH KEYS-----
...
  -----END ECH KEYS-----
```

* TLS включается, только если указаны и `certificate`, и `private-key`.
  Пути должны находиться внутри домашнего каталога; при изменении файлов они перезагружаются автоматически.
* `client-auth-type` и `client-auth-cert` — настройки mTLS.
  Если `client-auth-cert` не пуст, а `client-auth-type` пуст, равен `none` или не распознаётся, он обрабатывается как `require-and-verify` (требовать и проверять клиентский сертификат).
* `ech-key` применим к VMess, VLESS, Trojan, AnyTLS и Hysteria2 Realm.
  Для включения нужны и `certificate`, и `private-key`, а сертификат должен покрывать `public_name` из конфигурации ECH. Ключ использует X25519 HPKE KEM.
* Hysteria2 и TUIC всегда используют TLS; если `certificate` и `private-key` не указаны, самоподписанный сертификат генерируется автоматически и сохраняется при перезагрузках.

## Защитные обёртки {#security}

Следующие обёртки взаимоисключающи с обычным TLS; в одном Listener можно включить только одну: 

* `reality-config`: применим к VMess, VLESS и Trojan; поля см. в примерах на страницах протоколов.
* `shadow-tls`: применим к Shadowsocks, Snell, VMess, VLESS, Trojan и AnyTLS; поддерживает v1 / v2 / v3.
* `jls-config`: применим к Shadowsocks, Snell, VMess, VLESS, Trojan и AnyTLS.
  Соединения, не прошедшие аутентификацию JLS, откатываются на `dest`.

```{.yaml linenums="1"}
shadow-tls:
  enable: true
  version: 3 # 1 / 2 / 3
  # password: shadow-tls-password # настройка v2
  users: # настройка v3, минимум один
    - name: shadow-tls-user
      password: shadow-tls-password
  handshake:
    dest: www.example.com:443
    # proxy: "" # через какой исходящий подключаться к цели рукопожатия
  # handshake-for-server-name: # v2 / v3: цель рукопожатия по SNI
  #   example.com:
  #     dest: example.com:443
  # strict-mode: false
  # wildcard-sni: "" # authed / all
jls-config:
  enable: true
  users: # минимум один
    - username: jls-user
      password: jls-password
  dest: www.example.com:443 # резервная цель для неаутентифицированных соединений
  # sni: www.example.com # выводится из dest, если пусто
  # alpn: [h2, http/1.1] # по умолчанию [h2, http/1.1]
  # proxy: "" # через какой исходящий подключаться к резервной цели
  # rate-limit: 0 # ограничение скорости резервной пересылки в бит/с, 0 — без ограничения
```

`wildcard-sni: all` в `shadow-tls` позволяет любому пересылать через это входящее подключение на порт 443 любого хоста; рекомендуется `authed`.

## Поля транспорта {#carriers}

Для VMess, VLESS и Trojan можно настроить транспорт: 

* `ws-path`: непустое значение включает WebSocket; значение — путь.
* `grpc-service-name`: непустое значение включает gRPC; значение — имя службы.

Для VLESS также можно настроить `xhttp-config`; см. [VLESS](./vless.md).

## mux-option {#mux}

Для Shadowsocks, VMess, VLESS, Trojan, TUIC, Hysteria2 и ShadowQUIC можно настроить sing-mux: 

```{.yaml linenums="1"}
mux-option:
  padding: true
  brutal:
    enabled: true
    up: 1000 # по умолчанию Мбит/с; также принимается "100 Mbps" и т. п.
    down: 1000
```

Соединения sing-mux принимаются и без `mux-option`. При `padding: true` от клиентов требуется заполнение.

`brutal` доступен только в Linux и Android и требует загрузки модуля tcp-brutal в ядро.

## Неподдерживаемые параметры

Указание любого из следующих параметров приводит к тому, что весь Listener не обслуживает. Этот Listener пропускается с предупреждением, а остальная конфигурация загружается как обычно: 

* `http`, `socks` или `mixed` с `certificate` и `private-key`, включающими TLS, либо с `reality-config`.
* `tuic` или `hysteria2` с `ech-key`. То же относится к верхнеуровневому `tuic-server`.
* Включение `res-tls`, `tlsmirror-config`, `mkcp-config`, `mekya-config` или `kcp-tun`.
