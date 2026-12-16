---
description: "JSON-RPC 2.0 API Concord: встраиваемый интерфейс через подпроцесс на рабочем столе и libconcord.so в Android, core.hello, виды ошибок и список методов."
---

# <span class="concord-new-title">JSON-RPC 2.0 API</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#json-rpc-20-api}

Приложение запускает Concord как подпроцесс на рабочем столе или загружает `libconcord.so` в Android и управляет им через JSON-RPC 2.0.

Область охватывает конфигурацию, соединения, трафик, журнал и DNS-запросы, с отменой и потоковой передачей в реальном времени.

## <span class="concord-new-field">Подпроцесс на рабочем столе и `libconcord.so`</span>

Подпроцесс на рабочем столе читает токен сеанса из стандартного ввода и подключается к сокету, который прослушивает хост.

После совпадения токенов стороны обмениваются по этому соединению кадрами JSON с префиксом длины: 4-байтная длина в порядке little-endian, за которой следует сообщение JSON такой длины; один кадр — одно сообщение JSON-RPC.

В Android те же сообщения передаются через C ABI библиотеки `libconcord.so`.

Одно сообщение ограничено 64 MiB (`maxMessage`), один ответ — 1 GiB.

Пакет потоковых событий ограничен 51200 байтами (`maxBatchBytes`).

## <span class="concord-new-field">`core.hello`</span>

Первым вызовом каждого соединения должен быть `core.hello`, сообщающий диапазон поддерживаемых клиентом версий протокола и сведения о себе. Текущая версия протокола — 1.

Ответ сообщает согласованную версию протокола, сведения о сервере и платформе, лимиты, список доступных методов, переключатели возможностей (`mitm`, `ech`, `systemStack`) и состояние движка.

Объявление `debug` в `capabilities` разблокирует отладочные методы в сборках с возможностью отладки.

```json
{"jsonrpc":"2.0","id":0,"method":"core.hello","params":{"protocol":{"min":1,"max":1},"client":{"name":"app","version":"1.0"}}}
```

## <span class="concord-new-field">`unary`, `stream`, `rpc`</span>

- `unary` (обычный вызов): один запрос и один ответ;
- `stream` (поток): сначала возвращает номер подписки и необязательный снимок, затем присылает пакеты событий уведомлениями, с параметрами `sub` (номер подписки), `seq` (порядковый номер) и `data` (массив событий); при отбрасывании событий прилагается счётчик `dropped`, а когда нужна ресинхронизация — `resync: true`;
- `rpc`: в нём только `core.hello`.

### `$/credit`, `$/cancel`

Отправка потока управляется кредитом (credit): кредит по умолчанию — 4, окно пакетирования — 16 ms.

Хост пополняет кредит уведомлениями `$/credit` и отменяет выполняющиеся вызовы по id запроса уведомлениями `$/cancel`.

Отменённый вызов получает в ответ ошибку `cancelled`.

## <span class="concord-new-field">`data.kind`</span>

Ответы с ошибкой — объекты ошибок JSON-RPC, вид различается по `data.kind`.

### `invalid_params` `-32602`

Параметры не соответствуют требованиям, с путём ошибочного поля.

### `unsupported` `-32601`

Метод или возможность не поддерживаются.

### `not_found` `-32010`

Сущность не существует.

### `rejected` `-32011`

Запрос отклонён, со списком проблем.

### `conflict` `-32012`

Конфликт состояния.

### `cancelled` `-32014`

Вызов отменён.

### `timeout` `-32015`

Истекло время вызова.

### `unavailable` `-32016`

Цель недоступна.

### `payload_too_large` `-32017`

Превышен лимит.

### `internal` `-32603`

Внутренняя ошибка.

## <span class="concord-new-field">81 метод (`schema/api.json`)</span>

Всего 81 метод; типы параметров и результатов см. в `schema/api.json`.

Из них потоковых методов 10: `proxy.watch`, `delay.run`, `traffic.watch`, `connection.watch`, `dns.watch`, `log.watch`, `route.watch`, `events.watch`, `engine.state`, `mesh.watch`.

Остальные — `unary`, а `core.hello` относится к `rpc`.

### `core`

`core.hello`, `core.init`, `core.releaseMemory`, `core.stats`, `core.capabilities`, `core.setPressure`, `core.lastWarnings`

Рукопожатие, инициализация, статистика, возможности, давление памяти и предупреждения загрузки.

### `config`

`config.apply`, `config.patch`, `config.general`, `config.validate`, `config.decrypt`, `config.read`

Применение, частичное изменение, чтение и проверка конфигурации.

### `profile`

`profile.inspect`, `profile.outbounds`, `profile.build`, `profile.clearEffect`

Проверка и построение текста конфигурации.

### `proxy`

`proxy.groups`, `proxy.watch`, `proxy.select`, `proxy.definition`, `proxy.states`

Состояние групп прокси и узлов, выбор.

### `delay`

`delay.test`, `delay.run`

Проверка задержки.

### `validate`

`validate.proxies`, `validate.filters`

Проверка узлов и фильтров.

### `convert`

`convert.subscription`, `convert.encodeLinks`, `convert.decodeLinks`

Преобразование подписок и ссылок для совместного использования.

### `provider`

`provider.list`, `provider.get`, `provider.update`, `provider.sideLoad`, `provider.healthCheck`

Список провайдеров, обновление и проверка здоровья.

### `rule`

`rule.list`

Правила.

### `ruleSet`

`ruleSet.dump`, `ruleSet.compile`, `ruleSet.inspect`

Наборы правил.

### `geo`

`geo.update`

Обновление данных Geo.

### `traffic`

`traffic.watch`, `traffic.reset`

Трафик.

### `usage`

`usage.take`, `usage.ack`, `usage.stop`

Использование.

### `connection`

`connection.watch`, `connection.close`

Наблюдение за соединениями и их закрытие.

### `network`

`network.reset`, `network.update`

Уведомления об изменении сети.

### `dns`

`dns.clearCache`, `dns.flushFakeIp`, `dns.query`, `dns.watch`

Кэш DNS и запросы.

### `log`

`log.watch`

Поток журнала.

### `route`

`route.watch`

Поток маршрутов.

### `events`

`events.watch`

Поток событий.

### `engine`

`engine.state`, `engine.start`, `engine.stop`

Запуск и остановка движка.

### `tun`

`tun.start`, `tun.stop`

Запуск и остановка TUN.

### `mesh`

`mesh.status`, `mesh.watch`, `mesh.setExitNode`, `mesh.logout`, `mesh.login`, `mesh.ping`

Состояние узла Tailscale и управление им.

### `probe`

`probe.outboundIp`, `probe.services`

Проверка исходящего IP и служб.

### `mitm`

`mitm.certificate`, `mitm.generateCertificate`, `mitm.validate`, `mitm.readModule`, `mitm.moduleStatus`, `mitm.fetchModule`, `mitm.issueCertificate`, `mitm.runScript`, `mitm.exchanges`, `mitm.query`, `mitm.exchange`, `mitm.body`

Сертификаты MITM, модули, скрипты и записи перехвата; требуется возможность `mitm`.

### `debug`

`debug.crash`

Отладка; требуется возможность `debug`.
