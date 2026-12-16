---
description: "Скрипты MITM в Concord: параметры строк скриптов, типы http-request/http-response/rule/dns/cron/event и API времени выполнения."
---

# <span class="concord-new-title">Скрипты</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script}

Каждая строка списка `mitm.script` задаёт скрипт и условия его
выполнения. Скрипты обрабатывают запросы и ответы.

Скрипт в примере читает ответ JSON, удаляет поле `ads` и даёт
изменённое тело через `$done`:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

`clean.js` находится в каталоге ресурсов (`mitm/resources/` под домашним каталогом):

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

Когда имя HTTPS-хоста находится в списке [`hostname`](index.md#hostname), а устройство доверяет CA, скрипт читает расшифрованное содержимое.

При `requires-body=true` скрипт выполняется после прибытия полного тела ответа; при `requires-body=false` он выполняется, когда пришли заголовки ответа, и `$response.body` не появляется.

`$done(...)` даёт результат выполнения; `$done({})` означает отсутствие изменений, ответ передаётся клиенту.

Каждая строка имеет форму `имя = параметр,параметр,…`, параметры — `key=value`.
Имя можно опустить, в этом случае именем служит имя файла скрипта.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Имена параметров нечувствительны к регистру. Значение можно заключить в двойные
кавычки, `\"` внутри означает одну кавычку; запятые внутри кавычек, скобок,
фигурных скобок и символьных классов параметры не разделяют. Если параметр
записан несколько раз, действует последний.

## <span class="concord-new-field">Тип скрипта (type)</span> {#type}

`type` определяет, когда скрипт выполняется, что получает и чем отвечает.
Отсутствие или пустое значение означает `generic`, значения нечувствительны
к регистру.

### <span class="concord-new-field">Скрипт запроса (http-request)</span> {#type-http-request}

Выполняется перед отправкой запроса. Выполняется первая строка, у которой
совпадают и `pattern`, и условия на заголовки, остальные не выполняются.

При `requires-body=true` ждёт полное тело запроса; при `false` выполняется, когда пришли заголовки запроса.

Результат `$done` может изменить URL, заголовки запроса и (когда прочитано) тело запроса, а также сразу дать ответ или прервать запрос.

В скрипте `$request` — этот запрос.

### <span class="concord-new-field">Скрипт ответа (http-response)</span> {#type-http-response}

Выполняется после возврата ответа, до передачи клиенту. Выполняется первая
строка, у которой совпадают и `pattern`, и условия на заголовки.

При `requires-body=true` ждёт полное тело ответа; при `false` выполняется, когда пришли заголовки ответа.

Результат `$done` может изменить код статуса, заголовки ответа и (когда прочитано) тело ответа, а также прервать ответ.

В скрипте есть и `$request` (исходный запрос, без тела), и `$response`.

### <span class="concord-new-field">Скрипт правила (rule)</span> {#type-rule}

Выполняется, когда правило `SCRIPT,<имя>,<политика>` ссылается на скрипт,
и отвечает, совпадает ли это правило.

`$request` — объект сведений о соединении, поля см. в разделе [API времени выполнения](#request-response).

Отвечает через `$done({matched: true})` или `$done({matched: false})`.

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">Скрипт DNS (dns)</span> {#type-dns}

Выполняется, когда запись `hosts` ссылается на домен как `script:<имя>`,
и отвечает разрешением этого домена.

`$domain` — разрешаемый домен.

Отвечает объектом вида `$done({address: "1.2.3.4"})`, формы см. в разделе [API времени выполнения](#done).

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">Скрипт по расписанию (cron)</span> {#type-cron}

Выполняется по расписанию согласно `cronexp`, по местному времени. Если устройство
проспало несколько моментов, при пробуждении скрипт выполняется один раз;
если предыдущее выполнение ещё не завершилось, это пропускается.

`$cronexp` — выражение cron этой строки как записано.

Значение `$done` показывается при ручном запуске.

### <span class="concord-new-field">Скрипт события (event)</span> {#type-event}

Выполняется, когда происходит событие, указанное в `event-name`. `$event.name` — имя события.

- `network-changed`: сеть изменилась.
- `engine-started`: движок запустился.
- `profile-reloaded`: конфигурация перезагружена.

### <span class="concord-new-field">Скрипт ручного запуска (generic)</span> {#type-generic}

Выполняется при ручном запуске по имени. Скрипты `cron` и `event` тоже
можно запускать вручную; при ручном запуске `$trigger` равен `"button"`,
а `$event.name` скрипта `event` — `"manually"`.

## <span class="concord-new-field">Путь к скрипту (script-path)</span> {#script-path}

Путь файла скрипта, выполняющегося при выполнении строки, обязателен,
относительно каталога ресурсов (`mitm/resources/` под домашним
каталогом). В строках модулей здесь можно записать удалённый URL,
см. [модули](modules/index.md).

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

## <span class="concord-new-field">Тайм-аут (timeout)</span> {#timeout}

Время ожидания одного выполнения в секундах, допустима дробная часть, значение
положительное, по умолчанию `5` секунд. Выполнения всех типов ограничены
этим значением.

Типы HTTP, `rule`, `dns`: не более `60` секунд, большее считается как `60` секунд.

`cron`, `event`, `generic`: не более `3600` секунд, большее считается как `3600` секунд.

Ожидание перед выполнением входит в этот срок.

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

## <span class="concord-new-field">Строковый аргумент (argument)</span> {#argument}

Строковый аргумент, передаваемый скрипту, скрипт читает его как `$argument`.
Значение с запятыми заключается в двойные кавычки.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">Аргумент JSON (argument-json)</span> {#argument-json}

Аргумент JSON, передаваемый скрипту, скрипт читает его как `$argument`, тип
соответствует JSON (объект, массив, число, логическое, строка).

Если записаны оба, `$argument` принимает значение `argument-json`.
При `argument-json=null` `$argument` не появляется.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

## <span class="concord-new-field">Регулярное выражение URL (pattern)</span> {#pattern}

Регулярное выражение URL для скриптов HTTP, обязательно.

Ищется по всему URL; `^` и `$` — собственные якоря регулярного выражения.

Чувствительно к регистру, `(?i)` означает нечувствительность к регистру. Устаревшие строки в модулях — исключение, см. [Устаревшие строки](#legacy).

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

## <span class="concord-new-field">Условие на заголовки запроса (request-head)</span> {#request-head}

Регулярное выражение условия на заголовки запроса, необязательно. Строка
выполняется, когда совпадают и `pattern`, и оно, причём оно сопоставляется
с текстом заголовков запроса; при его несовпадении сопоставление продолжает
следующий скрипт. Его можно записать для обоих типов HTTP; в `http-response`
оно сопоставляется с заголовками исходного запроса.

Текст заголовков запроса выглядит так: строка запроса, строка `Host:`, остальные
заголовки построчно `Имя: значение`, окончания строк — CRLF, в конце — пустая строка.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

## <span class="concord-new-field">Условие на заголовки ответа (response-head)</span> {#response-head}

Регулярное выражение условия на заголовки ответа, необязательно, для
`http-response`. Строка выполняется, когда совпадают и `pattern`, и оно.

Текст заголовков ответа выглядит так: строка состояния (например `HTTP/1.1 200 OK`),
заголовки построчно `Имя: значение`, окончания строк — CRLF, в конце — пустая строка.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

## <span class="concord-new-field">Чтение тела (requires-body)</span> {#requires-body}

Форма чтения тела для скриптов HTTP, по умолчанию `false`.

***`true`*** выполняется после полного чтения тела, тело находится в `$request.body` или `$response.body`. Когда у тела есть `Content-Encoding`, скрипт читает декодированное тело; если скрипт тело не изменил, исходное кодирование отправляется как пришло.

***`false`*** выполняется, как только пришли заголовки, `$request.body` и `$response.body` не появляются.

Можно писать `true/1/yes` и `false/0/no`, без учёта регистра, пустое значение —
`false`. То же относится к `binary-body-mode` и `full-header-mode`. Когда тело
пусто, свойство `body` не появляется, даже если записано `true`.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## <span class="concord-new-field">Режим двоичного тела (binary-body-mode)</span> {#binary-body-mode}

Форма `body` в скриптах HTTP, по умолчанию `false`. Вместе с
`requires-body=true` `body` принимает форму ниже.

***`false`*** `body` — строка.

***`true`*** `body` — `ArrayBuffer`, читается через `new Uint8Array($response.body)`; возвращаемое тело тоже можно дать как `ArrayBuffer` или его представление.

В строках модулей Quantumult X `body` — строка (байты, когда не UTF-8),
рядом есть `bodyBytes` (`ArrayBuffer`).

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

## <span class="concord-new-field">Режим полных заголовков (full-header-mode)</span> {#full-header-mode}

Форма `headers` в скриптах HTTP, по умолчанию `false`.

***`false`*** `headers` — объект, ключи которого — имена заголовков в канонической форме, несколько значений с одним именем соединены через `, `; чтение и запись по имени нечувствительны к регистру.

***`true`*** `headers` — массив записей `{field, value}`, отсортированный по имени, каждое из нескольких значений с одним именем занимает отдельную запись.

В обеих формах возвращаемые через `$done` `headers` можно писать объектом или
массивом записей. Хвосты ответа `trailers` (когда полное тело прочитано и они есть)
принимают ту же форму.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

## <span class="concord-new-field">Максимальный размер тела (max-size)</span> {#max-size}

Верхний предел тела, которое может прочитать скрипт, в байтах, значение
по умолчанию — `limits.max-body-size`. Для типов HTTP, действует при `requires-body=true`.

Не записано или записано `0`: предел — `limits.max-body-size`.

Записано положительное число: пределом служит это значение, но не больше `limits.body-buffer`.

Записано `-1`: берётся весь `limits.body-buffer`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

## <span class="concord-new-field">Выражение cron (cronexp)</span> {#cronexp}

Выражение моментов выполнения для скриптов `cron`, обязательно. Значение с пробелами
заключается в двойные кавычки.

Пять полей: минута час день месяц день недели. При шести полях первое поле — секунды.

Каждое поле можно писать как `*`, `?`, одно значение, список через запятую, диапазон `a-b` и `/шаг`.

Месяцы можно писать от `jan` до `dec`, дни недели — от `sun` до `sat`; день недели `0` и `7` — оба воскресенье.

Когда ограничены и день, и день недели, совпадение любого из них запускает выполнение.

Моменты выполнения следуют местному времени устройства.

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

## <span class="concord-new-field">Имя события (event-name)</span> {#event-name}

Имя события, при котором выполняется скрипт `event`, обязательно. Значения —
`network-changed`, `engine-started`, `profile-reloaded`.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">Имя устаревшей строки (tag)</span> {#tag}

Имя устаревшей строки. Без него имя — имя файла скрипта или значение после
типа, см. ниже. Имя именованной строки (`имя = …`) — текст слева от знака
равенства. Устаревшая строка без `tag`: типы HTTP, `cron`
и `event` берут имя файла скрипта в качестве имени; типы `generic`, `rule`
и `dns` берут значение после типа, а когда значения тоже нет, используют имя файла.

## <span class="concord-new-field">API времени выполнения</span> {#runtime}

Глобальная переменная, заданная в одном выполнении, не появляется в
следующем выполнении. `$done(...)` даёт результат и завершает выполнение.
В скрипте можно записать `return` на верхнем уровне.

### <span class="concord-new-field">Объекты запроса и ответа ($request, $response)</span> {#request-response}

`$request` типов HTTP:

| Свойство | Описание |
|---|---|
| `url` | Полный URL |
| `method` | Метод запроса |
| `headers` | Заголовки запроса, форма — см. `full-header-mode` |
| `id` | Идентификатор этого запроса |
| `scheme` / `path` | Схема, а также путь со строкой запроса |
| `body` | Тело запроса, появляется только для `http-request` при `requires-body=true` и непустом теле |

`$response` скрипта `http-response`:

| Свойство | Описание |
|---|---|
| `status` / `statusCode` | Код статуса, одинаковый в обоих |
| `headers` | Заголовки ответа, форма — см. `full-header-mode` |
| `body` | Тело ответа, появляется только при `requires-body=true` и непустом теле |
| `trailers` | Хвосты ответа, появляются только когда полное тело прочитано и они есть |

`$request` типа `rule` — сведения о соединении: `hostname`, `destPort`, `protocol`,
`sourceIP`, `sourcePort`, `listenPort`, `processPath`, `userAgent`,
`url`, `dnsResult` (с `v4Addresses` и `v6Addresses`).
Недоступные пункты — `null`.

### <span class="concord-new-field">Обратный вызов завершения ($done)</span> {#done}

`http-request` отвечает объектом, незаданные пункты остаются как были:

***`$done({})`*** Без изменений, запрос отправляется как обычно.

***`$done({url, headers, body})`*** Изменить URL, заголовки запроса, тело запроса; `path` может заменить `url` и изменить только путь.

***`$done("тело")`*** Изменить только тело запроса.

***`$done({response: {status, headers, body}})`*** Не отправлять запрос, сразу ответить этим ответом; `status` и остальное можно также писать на верхнем уровне.

***`$done({abort: true})`*** Прервать запрос.

`http-response` отвечает объектом, незаданные пункты остаются как были:

***`$done({})`*** Без изменений, ответ как обычно передаётся клиенту.

***`$done({status, headers, body, trailers})`*** Изменить код статуса, заголовки ответа, тело ответа, хвосты; `status` можно также писать строкой вида `"HTTP/1.1 404 Not Found"`.

***`$done("тело")`*** Изменить только тело ответа.

***`$done({abort: true})`*** Прервать ответ.

Тело можно дать строкой, `ArrayBuffer` или его представлением, а также
объектом; объект выступает телом JSON.

Типы не HTTP отвечают любым значением JSON:

***`rule`*** `{matched: true/false}`.

***`dns`*** `{address}` или `{addresses: [...]}`, можно с `ttl` (секунды); или `{server}` или `{servers: [...]}`, указывающие серверы DNS (IP или IP:порт, порт по умолчанию 53).

***`cron` / `event` / `generic`*** Любое значение, показывается при ручном запуске.

Есть в скриптах всех типов:

| Объект | Описание |
|---|---|
| `$done(value)` | Завершает выполнение и даёт результат, форма зависит от типа, см. выше. Результат — первый вызов |
| `$script` | `{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` — момент начала в секундах Unix |
| `$environment` | `{system, 'surge-version', 'surge-build', language, 'device-model'}` |
| `$argument` | Значение `argument` или `argument-json` этой строки; при `argument-json=null` отсутствует |
| `console` | `log/info/debug/warn/error`; при ручном запуске сохраняется не более 200 строк |
| `setTimeout` / `clearTimeout` | Обратные вызовы по таймеру |
| `$persistentStore` | Постоянные пары ключ-значение, см. ниже |
| `$notification.post` | Отправляет уведомление, см. ниже |
| `$httpClient` | Скрипт сам отправляет HTTP-запросы, см. ниже |
| `$utils.ungzip(data)` | Распаковывает байты gzip |
| `URL` / `URLSearchParams` | Разбор URL и параметры запроса |
| `TextEncoder` / `TextDecoder` | Кодирование и декодирование UTF-8 |
| `btoa` / `atob` | Кодирование и декодирование Base64 |

Дополнительно по типу есть: `$request`, `$response`, `$cronexp`, `$event`,
`$trigger` (только ручные запуски), `$domain` (только `dns`).

### <span class="concord-new-field">HTTP-клиент, постоянное хранилище и уведомления ($httpClient, $persistentStore, $notification)</span> {#apis}

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`:
`options` — строка URL или
`{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`.
Когда `body` дан объектом, он отправляется в форме JSON. Обратный вызов —
`callback(error, response, body)`, `response` содержит `status`, `statusCode`
и `headers`; при истинном `'binary-mode'` `body` — `Uint8Array`, иначе строка.
Следует не более чем за 20 перенаправлениями; `timeout` по умолчанию 5 секунд,
меньше 300 считается в секундах, 300 и выше — в миллисекундах.

`$persistentStore.read(key)` читает строку, при отсутствии возвращает `null`;
`$persistentStore.write(value, key)` пишет строку, при `value`, равном `null`, удаляет.
Без `key` ключом служит имя скрипта. Общий предел — 8 MiB, предел одного значения — 4 MiB.

`$notification.post(title, subtitle, body, options)` отправляет уведомление;
`options` можно дать строкой URL или объектом с `url`, `open-url`, `openUrl`.

### <span class="concord-new-field">Объекты совместимости Quantumult X</span> {#quantumult}

Когда в скрипте записаны `$task.fetch`, `$prefs.` или `$notify(`
и не записаны `$httpClient`, `$persistentStore`, `$notification`,
в скрипте также есть объекты в форме Quantumult X:

***`$task.fetch(request)`*** возвращает Promise, результат содержит `statusCode`, `headers`, `body` и `bodyBytes`; `opts.redirection`, `opts['skip-cert-verify']` действуют.

***`$prefs.valueForKey / setValueForKey / removeValueForKey`*** как `$persistentStore`, при отсутствии читается `undefined`.

***`$notify(title, subtitle, message, options)`*** как `$notification.post`.

## <span class="concord-new-field">Устаревшие строки</span> {#legacy}

Устаревшая строка Loon имеет такую форму: тип пишется в начале строки, за ним —
значение этого типа, затем параметры через запятую, а `tag` задаёт имя.
Параметры те же, что в именованных строках.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

Значение типов HTTP — `pattern`, несколько полей `cron` вместе образуют `cronexp`, значение `event` — имя события.

`network-changed` в начале строки эквивалентен событию `network-changed` типа `event`.

В модулях регулярное выражение URL устаревшей строки HTTP нечувствительно к регистру; в собственных устаревших строках конфигурации регулярное выражение URL чувствительно к регистру.
