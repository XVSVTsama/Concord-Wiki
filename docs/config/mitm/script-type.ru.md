---
description: "Скрипты MITM в Concord: значения type http-request, http-response, rule, dns, cron, event и generic."
---

# type {#type}

`type` определяет, когда запускается скрипт, какие объекты он может читать и как должен отвечать. Если параметр не указан или пуст, используется `generic`; значения типа нечувствительны к регистру.

### http-request {#type-http-request}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Выполняется перед отправкой запроса вышестоящему серверу. Выполняется первое правило в списке, у которого одновременно совпадают `pattern` и условия на заголовки; остальные не выполняются. При `requires-body=true` сначала ожидается полное тело запроса, иначе выполнение начинается при получении заголовков запроса. С помощью `$done` скрипт может изменить URL, заголовки запроса и уже прочитанное тело запроса, а также напрямую вернуть ответ или прервать запрос; текущий запрос доступен через `$request`.

### http-response {#type-http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Выполняется после получения ответа вышестоящего сервера и до передачи ответа клиенту; аналогично выполняется только первое правило, у которого совпадают и условие URL, и условия на заголовки. При `requires-body=true` ожидается полное тело ответа; иначе выполнение начинается сразу по получении заголовков ответа. Через `$done` скрипт может изменить код состояния, заголовки ответа и уже прочитанное тело либо прервать ответ; при этом доступны и исходный запрос `$request` (без тела), и `$response`.

### rule {#type-rule}

```text
pick = type=rule,script-path=pick.js
```

Выполняется, когда правило `SCRIPT,pick,DIRECT` ссылается на скрипт, и скрипт решает, совпадает ли правило. Скрипт читает объект сведений о соединении `$request` (описание полей см. в [API времени выполнения](runtime-request-response.md#request-response)) и возвращает логический результат через `$done({matched: true})` или `$done({matched: false})`.

### dns {#type-dns}

```text
resolve = type=dns,script-path=resolve.js
```

Выполняется, когда запись `hosts` назначает скрипт для домена как `script:resolve`, и скрипт даёт ответ о разрешении. Разрешаемый домен находится в `$domain`; скрипт возвращает объект вида `$done({address: "1.2.3.4"})`, доступные поля результата описаны в [API времени выполнения](runtime-done.md#done).

### cron {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Запускается по расписанию, заданному выражением `cronexp`, по местному времени устройства.

#### Моменты, пропущенные во сне {#type-cron-sleep}

Если во время сна устройства пропущено несколько моментов запуска, после пробуждения выполняется только один догоняющий запуск.

#### Предыдущий запуск не завершён {#type-cron-overlap}

Если предыдущий запуск ещё не завершён, текущий запуск пропускается.

#### $cronexp {#type-cron-cronexp}

Скрипт может прочитать исходное выражение cron, записанное в строке, через `$cronexp`.

#### $done {#type-cron-done}

При ручном запуске скрипта этого типа значение, переданное в `$done`, отображается как результат выполнения.

### event {#type-event}

Выполняется при наступлении события, указанного в `event-name`; `$event.name` в скрипте хранит имя текущего события.

#### network-changed {#event-network-changed}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

Срабатывает при изменении состояния сети.

#### engine-started {#event-engine-started}

```text
net = type=event,event-name=engine-started,script-path=net.js
```

Срабатывает при завершении запуска основного движка.

#### profile-reloaded {#event-profile-reloaded}

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

Срабатывает после перезагрузки и применения конфигурации.

### generic {#type-generic}

```text
clean = type=generic,script-path=clean.js
```

Выполняется при ручном запуске по имени; скрипты типов `cron` и `event` также поддерживают ручной запуск.

#### $trigger {#type-generic-trigger}

При ручном запуске `$trigger` равен строке `"button"`.

#### $event.name {#type-generic-event-name}

При ручном запуске скрипта `event` значение `$event.name` равно `"manually"`.
