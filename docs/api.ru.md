---
description: "API Concord: встраиваемый интерфейс JSON-RPC 2.0, Clash REST API и командная строка concord."
---

# API

Concord предоставляет три набора интерфейсов управления:

- **JSON-RPC 2.0 API**: для управления из встраивающего приложения-хоста; методы и типы описываются в `schema/api.json`;
- **Clash REST API**: предоставляется параметрами конфигурации `external-controller` и `secret`, для подключения панелей управления;
- **Командная строка**: `concord run` — автономный запуск, `concord -t` — проверка конфигурации.

## <span class="concord-new-field">JSON-RPC 2.0 API</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#json-rpc-20-api}

Приложение запускает Concord как подпроцесс на рабочем столе или загружает `libconcord.so` в Android
и управляет им через JSON-RPC 2.0: конфигурация, соединения, трафик, журнал и DNS-запросы, с отменой и потоковой передачей в реальном времени.

### <span class="concord-new-field">Соединение и транспорт</span>

Подпроцесс на рабочем столе читает токен сеанса из стандартного ввода и подключается к сокету, который прослушивает хост.
После того как обе стороны докажут владение одним и тем же токеном, они обмениваются по этому соединению кадрами JSON с префиксом длины:
4-байтная длина в порядке little-endian, за которой следует сообщение JSON такой длины; один кадр — одно сообщение JSON-RPC.
В Android те же сообщения передаются через C ABI библиотеки `libconcord.so`.

Одно сообщение ограничено 64 MiB (`maxMessage`), один ответ — 1 GiB.
Пакет потоковых событий ограничен 51200 байтами (`maxBatchBytes`).

### <span class="concord-new-field">Рукопожатие</span>

Первым вызовом каждого соединения должен быть `core.hello`, сообщающий диапазон поддерживаемых клиентом версий протокола и сведения о себе.
Текущая версия протокола — 1. Ответ сообщает согласованную версию протокола, сведения о сервере и платформе, лимиты,
список доступных методов, переключатели возможностей (`mitm`, `ech`, `systemStack`) и состояние движка.
Объявление `debug` в `capabilities` разблокирует отладочные методы в сборках с возможностью отладки.

```json
{"jsonrpc":"2.0","id":0,"method":"core.hello","params":{"protocol":{"min":1,"max":1},"client":{"name":"app","version":"1.0"}}}
```

### <span class="concord-new-field">Вызовы, потоки и отмена</span>

Методы делятся на три класса. Обычный вызов (unary) — один запрос и один ответ.
Поток (stream) сначала возвращает номер подписки и необязательный снимок, затем присылает пакеты событий уведомлениями.
Параметры включают `sub` (номер подписки), `seq` (порядковый номер) и `data` (массив событий).
При отбрасывании событий прилагается счётчик `dropped`, а когда нужна ресинхронизация — `resync: true`.
Класс RPC (rpc) обслуживается самим слоем RPC, и в нём только `core.hello`.

Отправка потока управляется кредитом (credit): кредит по умолчанию — 4, окно пакетирования — 16 ms.
Хост пополняет кредит уведомлениями `$/credit` и отменяет выполняющиеся вызовы по id запроса уведомлениями `$/cancel`.
Отменённый вызов получает в ответ ошибку `cancelled`.

Ответы с ошибкой — объекты ошибок JSON-RPC, вид различается по `data.kind`:

| `kind` | `code` | Описание |
| --- | --- | --- |
| `invalid_params` | -32602 | Параметры не соответствуют требованиям, с путём ошибочного поля |
| `unsupported` | -32601 | Метод или возможность не поддерживаются |
| `not_found` | -32010 | Сущность не существует |
| `rejected` | -32011 | Запрос отклонён, со списком проблем |
| `conflict` | -32012 | Конфликт состояния |
| `cancelled` | -32014 | Вызов отменён |
| `timeout` | -32015 | Истекло время вызова |
| `unavailable` | -32016 | Цель недоступна |
| `payload_too_large` | -32017 | Превышен лимит |
| `internal` | -32603 | Внутренняя ошибка |

### <span class="concord-new-field">Группы методов</span>

Всего 81 метод, перечислены по группам. Типы параметров и результатов см. в `schema/api.json`.
Из них потоковых методов 10: `proxy.watch`, `delay.run`, `traffic.watch`, `connection.watch`,
`dns.watch`, `log.watch`, `route.watch`, `events.watch`, `engine.state`, `mesh.watch`;
остальные — обычные вызовы, а `core.hello` относится к классу RPC.

| Группа | Методы | Назначение |
| --- | --- | --- |
| `core` | `hello`, `init`, `releaseMemory`, `stats`, `capabilities`, `setPressure`, `lastWarnings` | Рукопожатие, инициализация, статистика, возможности, давление памяти и предупреждения загрузки |
| `config` | `apply`, `patch`, `general`, `validate`, `decrypt`, `read` | Применение, частичное изменение, чтение и проверка конфигурации |
| `profile` | `inspect`, `outbounds`, `build`, `clearEffect` | Проверка и построение текста конфигурации |
| `proxy` | `groups`, `watch`, `select`, `definition`, `states` | Состояние групп прокси и узлов, выбор |
| `delay` | `test`, `run` | Проверка задержки |
| `validate` | `proxies`, `filters` | Проверка узлов и фильтров |
| `convert` | `subscription`, `encodeLinks`, `decodeLinks` | Преобразование подписок и ссылок для совместного использования |
| `provider` | `list`, `get`, `update`, `sideLoad`, `healthCheck` | Список провайдеров, обновление и проверка здоровья |
| `rule` / `ruleSet` | `rule.list`; `ruleSet.dump`, `ruleSet.compile`, `ruleSet.inspect` | Правила и наборы правил |
| `geo` | `update` | Обновление данных Geo |
| `traffic` / `usage` | `traffic.watch`, `traffic.reset`; `usage.take`, `usage.ack`, `usage.stop` | Трафик и использование |
| `connection` | `watch`, `close` | Наблюдение за соединениями и их закрытие |
| `network` | `reset`, `update` | Уведомления об изменении сети |
| `dns` | `clearCache`, `flushFakeIp`, `query`, `watch` | Кэш DNS и запросы |
| `log` / `route` / `events` | `log.watch`, `route.watch`, `events.watch` | Потоки журнала, маршрутов и событий |
| `engine` / `tun` | `engine.state`, `engine.start`, `engine.stop`; `tun.start`, `tun.stop` | Запуск и остановка движка и TUN |
| `mesh` | `status`, `watch`, `setExitNode`, `logout`, `login`, `ping` | Состояние узла Tailscale и управление им |
| `probe` | `outboundIp`, `services` | Проверка исходящего IP и служб |
| `mitm` | `certificate`, `generateCertificate`, `validate`, `readModule`, `moduleStatus`, `fetchModule`, `issueCertificate`, `runScript`, `exchanges`, `query`, `exchange`, `body` | Сертификаты MITM, модули, скрипты и записи перехвата; требуется возможность `mitm` |
| `debug` | `crash` | Отладка; требуется возможность `debug` |

## Clash REST API

Параметры конфигурации `external-controller` (адрес прослушивания) и `secret` предоставляют Clash REST и WebSocket API.
Панели управления metacubexd, zashboard, yacd и др. подключаются так же, как к другим ядрам Clash.
Запросы аутентифицируются заголовком `Authorization: Bearer <secret>`; когда `secret` пуст, аутентификации нет.
Соединения WebSocket могут также помещать секрет в параметр запроса `token`. CORS поддерживается, см. `external-controller-cors`.

При автономном запуске (`concord run`) оба значения читаются из конфигурации. При встраивании в хост их задаёт хост,
значения в конфигурации игнорируются, и это отмечается в отчёте о загрузке как `info`.

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
secret: "your-secret"
```

Основные конечные точки:

| Конечная точка | Описание |
| --- | --- |
| `GET /` | `{"hello":"concord"}` |
| `GET /version` | Версия, с `meta: true` |
| `GET /traffic`, `GET /memory`, `GET /logs` | Потоки трафика, памяти и журнала |
| `GET /configs`, `PUT /configs`, `PATCH /configs` | Чтение, замена и частичное изменение конфигурации |
| `POST /configs/geo` | Обновление данных Geo (MMDB, ASN, GEOSITE); ответ после завершения всех |
| `GET /proxies`, `GET /proxies/:name`, `PUT /proxies/:name`, `DELETE /proxies/:name`, `GET /proxies/:name/delay` | Узлы и группы прокси, выбор и проверка задержки |
| `GET /group`, `GET /group/:name`, `GET /group/:name/delay` | Список групп прокси, одна группа прокси и проверка задержки внутри группы |
| `GET /rules`, `PATCH /rules/disable` | Список правил и отключение |
| `GET /connections`, `DELETE /connections`, `DELETE /connections/:id` | Список соединений и их закрытие |
| `GET /providers/proxies`, `GET /providers/proxies/:name`, `PUT /providers/proxies/:name`, `GET /providers/proxies/:name/healthcheck` | Просмотр, обновление и проверка здоровья провайдера прокси |
| `GET /providers/proxies/:name/:proxy`, `GET /providers/proxies/:name/:proxy/healthcheck` | Просмотр узла внутри провайдера и проверка его задержки; `:name` может быть `default` |
| `GET /providers/rules`, `PUT /providers/rules/:name` | Список провайдеров правил и обновление |
| `POST /cache/fakeip/flush`, `POST /cache/dns/flush` | Очистка кэшей fake-ip и DNS |
| `GET /dns/query` | DNS-запрос |

`PATCH /configs` может изменять на лету: `mode`, `log-level`, `ipv6`, `allow-lan`, `bind-address`,
`lan-allowed-ips`, `lan-disallowed-ips`, `mixed-port`, `tcp-concurrent`,
`find-process-mode`. При автономном запуске можно также изменять `enable`, `device` и `auto-route` у `tun`
(`tun.stack` игнорируется).
`port`, `socks-port`, `redir-port`, `tproxy-port`, `tuic-server`, `ss-config`,
`vmess-config`, `tcptun-config`, `udptun-config`, `skip-auth-prefixes`,
`interface-name` и `sniffing` так изменить нельзя: если они встречаются в запросе, весь запрос отклоняется с кодом 400 с указанием имени настройки.
Другие неизвестные настройки игнорируются.

Тело `PUT /configs` может содержать `path` (принимаются только файлы внутри домашнего каталога) или `payload` (полный текст конфигурации);
когда оба пусты, перечитывается конфигурация, с которой был запуск. При встраивании в хост запрос отклоняется, конфигурацию перезагружает хост.
После установки новая конфигурация заменяет рабочую копию `config.yaml`; если этот файл нельзя записать, она не устанавливается.

`/restart`, `/upgrade`, `/debug`, `/storage` и `/ui` не обслуживаются и отвечают 501.

## Командная строка

```sh
concord run -c config.yaml
concord -t -c config.yaml
```

### concord run

Загружает конфигурацию и открывает объявленные в ней прослушивающие сокеты (`mixed-port`, `port`, `socks-port`, `redir-port`,
`tproxy-port`, `tun`, `listeners`, `tunnels`, `ss-config`, `vmess-config`),
выводя журнал в стандартный поток ошибок в соответствии с `log-level` конфигурации.

Ctrl-C или SIGTERM останавливает работу. В macOS и Linux SIGHUP перечитывает конфигурацию.
Конфигурация, не прошедшая проверку, не заменяет работающую, а ошибка записывается в журнал.
Конфигурация, объявляющая серверное прослушивание протоколов, той же командой работает как сервер; отдельного серверного режима нет.

| Опция | Описание |
| --- | --- |
| `-c`, `-f`, `--config <файл>` | Конфигурация для запуска; по умолчанию `config.yaml` в домашнем каталоге |
| `-d`, `--directory <каталог>` | Домашний каталог; по умолчанию `~/.config/concord` |
| `--memory-watchdog` | Включить сторожевой таймер памяти процесса (memory watchdog) |
| `--memory-limit <байты>` | Включить сторожевой таймер с лимитом памяти процесса |
| `--memory-safety-margin <байты>` | Запас безопасности сторожевого таймера |
| `--memory-report-only` | Только записывать давление памяти, не закрывая соединения |
| `-h`, `--help` | Напечатать справку |

В домашнем каталоге хранятся рабочая копия `config.yaml`, кэши провайдеров и данные Geo.
Рабочая копия при каждом запуске и перезагрузке заменяется файлом `-c`; редактируйте файл `-c`, а не копию.

### concord -t

Только загружает, без запуска, и печатает то, что было бы сообщено при применении этой конфигурации (JSON).
`-c`/`--config <файл>` обязателен (`-f` не принимается). `--android` проверяет так, как загружает сборка для Android.
При успешной загрузке печатает `{"warnings": [{"level", "code", "path", "message"}]}` с кодом состояния 0.
`level` со значением `warning` означает проблему, меняющую поведение, `info` — остальные.
Запись о ключе конфигурации дополнительно содержит `key` (для вышестоящего DNS — его порядковый номер);
запись об узле или прослушивающем сокете дополнительно содержит `subject` (`{"kind", "name"}`).
При ошибке загрузки печатает `{"error": "..."}` и завершается с кодом состояния 1.

Когда MITM включён, нечитаемые строки MITM пропускаются построчно и сообщаются (`mitm_line`, с номером строки конфигурации).
Выражения jq и cron, скрипты и файлы, на которые они ссылаются, проверяются при применении этого раздела.
