---
description: "Clash REST API Concord: external-controller, secret и конечные точки."
---

# Clash REST API

## `external-controller` и `secret`

Параметры конфигурации `external-controller` (адрес прослушивания) и `secret` предоставляют Clash REST и WebSocket API.

К панелям управления относятся metacubexd, zashboard и yacd.

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
secret: "your-secret"
```

Запросы аутентифицируются заголовком `Authorization: Bearer <secret>`; когда `secret` пуст, аутентификации нет.

Соединения WebSocket могут также помещать секрет в параметр запроса `token`.

CORS поддерживается, см. `external-controller-cors`.

При автономном запуске (`concord run`) оба значения читаются из конфигурации.

При встраивании в хост их задаёт хост, значения в конфигурации игнорируются, и это отмечается в отчёте о загрузке как `info`.

## `GET /`

`{"hello":"concord"}`.

## `GET /version`

Версия, с `meta: true`.

## `GET /traffic`, `GET /memory`, `GET /logs`

Потоки трафика, памяти и журнала.

## `GET /configs`, `PUT /configs`, `PATCH /configs`

Чтение, замена и частичное изменение конфигурации.

## `POST /configs/geo`

Обновление данных Geo (MMDB, ASN, GEOSITE); ответ после завершения всех.

## `GET /proxies`, `GET /proxies/:name`, `PUT /proxies/:name`, `DELETE /proxies/:name`, `GET /proxies/:name/delay`

Узлы и группы прокси, выбор и проверка задержки.

## `GET /group`, `GET /group/:name`, `GET /group/:name/delay`

Список групп прокси, одна группа прокси и проверка задержки внутри группы.

## `GET /rules`, `PATCH /rules/disable`

Список правил и отключение.

## `GET /connections`, `DELETE /connections`, `DELETE /connections/:id`

Список соединений и их закрытие.

## `GET /providers/proxies`, `GET /providers/proxies/:name`, `PUT /providers/proxies/:name`, `GET /providers/proxies/:name/healthcheck`

Просмотр, обновление и проверка здоровья провайдера прокси.

## `GET /providers/proxies/:name/:proxy`, `GET /providers/proxies/:name/:proxy/healthcheck`

Просмотр узла внутри провайдера и проверка его задержки; `:name` может быть `default`.

## `GET /providers/rules`, `PUT /providers/rules/:name`

Список провайдеров правил и обновление.

## `POST /cache/fakeip/flush`, `POST /cache/dns/flush`

Очистка кэшей fake-ip и DNS.

## `GET /dns/query`

DNS-запрос.

## Поля `PATCH /configs`

Может изменять на лету: `mode`, `log-level`, `ipv6`, `allow-lan`, `bind-address`, `lan-allowed-ips`, `lan-disallowed-ips`, `mixed-port`, `tcp-concurrent`, `find-process-mode`.

При автономном запуске можно также изменять `enable`, `device` и `auto-route` у `tun` (`tun.stack` игнорируется).

Так изменить нельзя: `port`, `socks-port`, `redir-port`, `tproxy-port`, `tuic-server`, `ss-config`, `vmess-config`, `tcptun-config`, `udptun-config`, `skip-auth-prefixes`, `interface-name` и `sniffing`. Если они встречаются в запросе, весь запрос отклоняется с кодом 400 с указанием имени настройки.

Другие неизвестные настройки игнорируются.

## Тело `PUT /configs`

Тело может содержать `path` (принимаются только файлы внутри домашнего каталога) или `payload` (полный текст конфигурации); когда оба пусты, перечитывается конфигурация, с которой был запуск.

При встраивании в хост запрос отклоняется, конфигурацию перезагружает хост.

После установки новая конфигурация заменяет рабочую копию `config.yaml`; если этот файл нельзя записать, она не устанавливается.

## `/restart`, `/upgrade`, `/debug`, `/storage`, `/ui`

Перечисленные пути не обслуживаются и отвечают 501.
