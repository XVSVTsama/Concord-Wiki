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

Каждая строка имеет форму из примера ниже, параметры пишутся как
`type=http-response`.
Имя можно опустить, в этом случае именем служит имя файла скрипта.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Имена параметров нечувствительны к регистру. Значение можно заключить в двойные
кавычки, `\"` внутри означает одну кавычку; запятые внутри кавычек, скобок,
фигурных скобок и символьных классов параметры не разделяют. Если параметр
записан несколько раз, действует последний.

## <span class="concord-new-field">type</span> {#type}

`type` определяет, когда скрипт выполняется, что получает и чем отвечает.
Отсутствие или пустое значение означает `generic`, значения нечувствительны
к регистру.

### <span class="concord-new-field">http-request</span> {#type-http-request}

Выполняется перед отправкой запроса. Выполняется первая строка, у которой
совпадают и `pattern`, и условия на заголовки, остальные не выполняются.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

При `requires-body=true` ждёт полное тело запроса; при `false` выполняется, когда пришли заголовки запроса.

Результат `$done` может изменить URL, заголовки запроса и (когда прочитано) тело запроса, а также сразу дать ответ или прервать запрос.

В скрипте `$request` — этот запрос.

### <span class="concord-new-field">http-response</span> {#type-http-response}

Выполняется после возврата ответа, до передачи клиенту. Выполняется первая
строка, у которой совпадают и `pattern`, и условия на заголовки.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

При `requires-body=true` ждёт полное тело ответа; при `false` выполняется, когда пришли заголовки ответа.

Результат `$done` может изменить код статуса, заголовки ответа и (когда прочитано) тело ответа, а также прервать ответ.

В скрипте есть и `$request` (исходный запрос, без тела), и `$response`.

### <span class="concord-new-field">rule</span> {#type-rule}

Выполняется, когда правило `SCRIPT,pick,DIRECT` ссылается на скрипт,
и отвечает, совпадает ли это правило.

`$request` — объект сведений о соединении, поля см. в разделе [API времени выполнения](#request-response).

Отвечает через `$done({matched: true})` или `$done({matched: false})`.

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">dns</span> {#type-dns}

Выполняется, когда запись `hosts` ссылается на домен как `script:resolve`,
и отвечает разрешением этого домена.

`$domain` — разрешаемый домен.

Отвечает объектом вида `$done({address: "1.2.3.4"})`, формы см. в разделе [API времени выполнения](#done).

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">cron</span> {#type-cron}

Выполняется по расписанию согласно `cronexp`, по местному времени. Если устройство
проспало несколько моментов, при пробуждении скрипт выполняется один раз;
если предыдущее выполнение ещё не завершилось, это пропускается.

`$cronexp` — выражение cron этой строки как записано.

Значение `$done` показывается при ручном запуске.

### <span class="concord-new-field">event</span> {#type-event}

Выполняется, когда происходит событие, указанное в `event-name`. `$event.name` — имя события.

#### <span class="concord-new-field">network-changed</span> {#event-network-changed}

сеть изменилась.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

#### <span class="concord-new-field">engine-started</span> {#event-engine-started}

движок запустился.

```text
net = type=event,event-name=engine-started,script-path=net.js
```

#### <span class="concord-new-field">profile-reloaded</span> {#event-profile-reloaded}

конфигурация перезагружена.

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

### <span class="concord-new-field">generic</span> {#type-generic}

Выполняется при ручном запуске по имени. Скрипты `cron` и `event` тоже
можно запускать вручную; при ручном запуске `$trigger` равен `"button"`,
а `$event.name` скрипта `event` — `"manually"`.

```text
clean = type=generic,script-path=clean.js
```

## <span class="concord-new-field">script-path</span> {#script-path}

Путь файла скрипта, выполняющегося при выполнении строки, обязателен,
относительно каталога ресурсов (`mitm/resources/` под домашним
каталогом). В строках модулей здесь можно записать удалённый URL,
см. [модули](modules/index.md).

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

## <span class="concord-new-field">timeout</span> {#timeout}

Время ожидания одного выполнения в секундах, допустима дробная часть, значение
положительное, по умолчанию `5` секунд. Выполнения всех типов ограничены
этим значением.

#### <span class="concord-new-field">http-request</span> {#timeout-http-request}

Типы HTTP, `rule`, `dns`: не более `60` секунд, большее считается как `60` секунд.

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">http-response</span> {#timeout-http-response}

Типы HTTP, `rule`, `dns`: не более `60` секунд, большее считается как `60` секунд.

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">rule</span> {#timeout-rule}

Типы HTTP, `rule`, `dns`: не более `60` секунд, большее считается как `60` секунд.

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### <span class="concord-new-field">dns</span> {#timeout-dns}

Типы HTTP, `rule`, `dns`: не более `60` секунд, большее считается как `60` секунд.

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### <span class="concord-new-field">cron</span> {#timeout-cron}

`cron`, `event`, `generic`: не более `3600` секунд, большее считается как `3600` секунд.

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### <span class="concord-new-field">event</span> {#timeout-event}

`cron`, `event`, `generic`: не более `3600` секунд, большее считается как `3600` секунд.

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### <span class="concord-new-field">generic</span> {#timeout-generic}

`cron`, `event`, `generic`: не более `3600` секунд, большее считается как `3600` секунд.

```text
a = type=generic,timeout=3600,script-path=a.js
```

Ожидание перед выполнением входит в этот срок.

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

## <span class="concord-new-field">argument</span> {#argument}

Строковый аргумент, передаваемый скрипту, скрипт читает его как `$argument`.
Значение с запятыми заключается в двойные кавычки.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">argument-json</span> {#argument-json}

Аргумент JSON, передаваемый скрипту, скрипт читает его как `$argument`, тип
соответствует JSON (объект, массив, число, логическое, строка).

Если записаны оба, `$argument` принимает значение `argument-json`.
При `argument-json=null` `$argument` не появляется.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

## <span class="concord-new-field">pattern</span> {#pattern}

Регулярное выражение URL для скриптов HTTP, обязательно.

Ищется по всему URL; `^` и `$` — собственные якоря регулярного выражения.

Чувствительно к регистру, `(?i)` означает нечувствительность к регистру. Устаревшие строки в модулях — исключение, см. [Устаревшие строки](#legacy).

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

## <span class="concord-new-field">request-head</span> {#request-head}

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

## <span class="concord-new-field">response-head</span> {#response-head}

Регулярное выражение условия на заголовки ответа, необязательно, для
`http-response`. Строка выполняется, когда совпадают и `pattern`, и оно.

Текст заголовков ответа выглядит так: строка состояния (например `HTTP/1.1 200 OK`),
заголовки построчно `Имя: значение`, окончания строк — CRLF, в конце — пустая строка.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

## <span class="concord-new-field">requires-body</span> {#requires-body}

Форма чтения тела для скриптов HTTP, по умолчанию `false`.

#### <span class="concord-new-field">true</span> {#requires-body-true}

`true`: выполняется после полного чтения тела, тело находится в `$request.body` или `$response.body`. Когда у тела есть `Content-Encoding`, скрипт читает декодированное тело; если скрипт тело не изменил, исходное кодирование отправляется как пришло.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

#### <span class="concord-new-field">false</span> {#requires-body-false}

`false`: выполняется, как только пришли заголовки, `$request.body` и `$response.body` не появляются.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Можно писать `true/1/yes` и `false/0/no`, без учёта регистра, пустое значение —
`false`. То же относится к `binary-body-mode` и `full-header-mode`. Когда тело
пусто, свойство `body` не появляется, даже если записано `true`.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

Форма `body` в скриптах HTTP, по умолчанию `false`. Вместе с
`requires-body=true` `body` принимает форму ниже.

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

`false`: `body` — строка.

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

`true`: `body` — `ArrayBuffer`, читается через `new Uint8Array($response.body)`; возвращаемое тело тоже можно дать как `ArrayBuffer` или его представление.

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

В строках модулей Quantumult X `body` — строка (байты, когда не UTF-8),
рядом есть `bodyBytes` (`ArrayBuffer`).

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

Форма `headers` в скриптах HTTP, по умолчанию `false`.

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

`false`: `headers` — объект, ключи которого — имена заголовков в канонической форме, несколько значений с одним именем соединены через `, `; чтение и запись по имени нечувствительны к регистру.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

`true`: `headers` — массив записей `{field, value}`, отсортированный по имени, каждое из нескольких значений с одним именем занимает отдельную запись.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

В обеих формах возвращаемые через `$done` `headers` можно писать объектом или
массивом записей. Хвосты ответа `trailers` (когда полное тело прочитано и они есть)
принимают ту же форму.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

## <span class="concord-new-field">max-size</span> {#max-size}

Верхний предел тела, которое может прочитать скрипт, в байтах, значение
по умолчанию — `limits.max-body-size`. Для типов HTTP, действует при `requires-body=true`.

#### <span class="concord-new-field">0</span> {#max-size-0}

Не записано или записано `0`: предел — `limits.max-body-size`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

#### <span class="concord-new-field">max-size=1048576</span> {#max-size-positive}

Записано положительное число: пределом служит это значение, но не больше `limits.body-buffer`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

#### <span class="concord-new-field">-1</span> {#max-size-minus-1}

Записано `-1`: берётся весь `limits.body-buffer`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

## <span class="concord-new-field">cronexp</span> {#cronexp}

Выражение моментов выполнения для скриптов `cron`, обязательно. Значение с пробелами
заключается в двойные кавычки.

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0 0 9 * * *",script-path=daily.js
```

Пять полей: минута час день месяц день недели. При шести полях первое поле — секунды.

```text
daily = type=cron,cronexp="0,30 9-17 * * mon-fri",script-path=daily.js
daily = type=cron,cronexp="*/15 * * * *",script-path=daily.js
daily = type=cron,cronexp="0 9 ? * mon",script-path=daily.js
```

Каждое поле можно писать как `*`, `?`, одно значение, список через запятую, диапазон `a-b` и `/шаг`.

```text
daily = type=cron,cronexp="0 9 * jan mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 0",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 7",script-path=daily.js
```

Месяцы можно писать от `jan` до `dec`, дни недели — от `sun` до `sat`; день недели `0` и `7` — оба воскресенье.

```text
daily = type=cron,cronexp="0 9 1 * mon",script-path=daily.js
```

Когда ограничены и день, и день недели, совпадение любого из них запускает выполнение.

Моменты выполнения следуют местному времени устройства.

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

## <span class="concord-new-field">event-name</span> {#event-name}

Имя события, при котором выполняется скрипт `event`, обязательно. Значения —
`network-changed`, `engine-started`, `profile-reloaded`.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">tag</span> {#tag}

Имя устаревшей строки. Без него имя — имя файла скрипта или значение после
типа, см. ниже. Имя именованной строки (`имя = …`) — текст слева от знака
равенства. Устаревшая строка без `tag`: типы HTTP, `cron`
и `event` берут имя файла скрипта в качестве имени; типы `generic`, `rule`
и `dns` берут значение после типа, а когда значения тоже нет, используют имя файла.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

## <span class="concord-new-field">API времени выполнения</span> {#runtime}

Глобальная переменная, заданная в одном выполнении, не появляется в
следующем выполнении. `$done(...)` даёт результат и завершает выполнение.
В скрипте можно записать `return` на верхнем уровне.

### <span class="concord-new-field">$request и $response</span> {#request-response}

`$request` типов HTTP:

#### <span class="concord-new-field">$request</span> {#request-object}

`$request` HTTP-скрипта.

##### <span class="concord-new-field">url</span> {#request-url}

Полный URL

```javascript
$request.url
```

##### <span class="concord-new-field">method</span> {#request-method}

Метод запроса

```javascript
$request.method
```

##### <span class="concord-new-field">headers</span> {#request-headers}

Заголовки запроса, форма — см. `full-header-mode`

```javascript
$request.headers
```

##### <span class="concord-new-field">id</span> {#request-id}

Идентификатор этого запроса

```javascript
$request.id
```

##### <span class="concord-new-field">scheme</span> {#request-scheme}

Схема.

```javascript
$request.scheme
```

##### <span class="concord-new-field">path</span> {#request-path}

Путь со строкой запроса.

```javascript
$request.path
```

##### <span class="concord-new-field">body</span> {#request-body}

Тело запроса, появляется только для `http-request` при `requires-body=true` и непустом теле

```javascript
$request.body
```

#### <span class="concord-new-field">$response</span> {#response-object}

`$response` скрипта `http-response`.

##### <span class="concord-new-field">status</span> {#response-status}

Код статуса.

```javascript
$response.status
```

##### <span class="concord-new-field">statusCode</span> {#response-statuscode}

Код статуса, одинаковый со `status`.

```javascript
$response.statusCode
```

##### <span class="concord-new-field">headers</span> {#response-headers}

Заголовки ответа, форма — см. `full-header-mode`

```javascript
$response.headers
```

##### <span class="concord-new-field">body</span> {#response-body}

Тело ответа, появляется только при `requires-body=true` и непустом теле

```javascript
$response.body
```

##### <span class="concord-new-field">trailers</span> {#response-trailers}

Хвосты ответа, появляются только когда полное тело прочитано и они есть

```javascript
$response.trailers
```

#### <span class="concord-new-field">$request</span> {#rule-request}

`$request` типа `rule` — сведения о соединении. Недоступные пункты — `null`.

##### <span class="concord-new-field">hostname</span> {#rule-hostname}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.hostname
```

##### <span class="concord-new-field">destPort</span> {#rule-destport}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.destPort
```

##### <span class="concord-new-field">protocol</span> {#rule-protocol}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.protocol
```

##### <span class="concord-new-field">sourceIP</span> {#rule-sourceip}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.sourceIP
```

##### <span class="concord-new-field">sourcePort</span> {#rule-sourceport}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.sourcePort
```

##### <span class="concord-new-field">listenPort</span> {#rule-listenport}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.listenPort
```

##### <span class="concord-new-field">processPath</span> {#rule-processpath}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.processPath
```

##### <span class="concord-new-field">userAgent</span> {#rule-useragent}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.userAgent
```

##### <span class="concord-new-field">url</span> {#rule-url}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.url
```

##### <span class="concord-new-field">dnsResult</span> {#rule-dnsresult}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.dnsResult
```

##### <span class="concord-new-field">v4Addresses</span> {#rule-v4addresses}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.dnsResult.v4Addresses
```

##### <span class="concord-new-field">v6Addresses</span> {#rule-v6addresses}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.dnsResult.v6Addresses
```

### <span class="concord-new-field">$done</span> {#done}

`$done(value)` завершает выполнение и даёт результат, форма зависит от типа. Результат — первый вызов.

Тело можно дать строкой, `ArrayBuffer` или его представлением, а также
объектом; объект выступает телом JSON.

Типы не HTTP отвечают любым значением JSON:

Есть в скриптах всех типов:

Дополнительно по типу есть: `$request`, `$response`, `$cronexp`, `$event`,
`$trigger` (только ручные запуски), `$domain` (только `dns`).

#### <span class="concord-new-field">http-request</span> {#done-http-request}

##### <span class="concord-new-field">$done({})</span> {#done-request-empty}

Без изменений, запрос отправляется как обычно

```javascript
$done({})
```

##### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

Изменить URL, заголовки запроса, тело запроса; `path` может заменить `url` и изменить только путь

```javascript
$done({url, headers, body})
```

##### <span class="concord-new-field">$done("body")</span> {#done-request-body}

Изменить только тело запроса

```javascript
$done("body")
```

##### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

Не отправлять запрос, сразу ответить этим ответом; `status` и остальное можно также писать на верхнем уровне

```javascript
$done({response: {status, headers, body}})
```

##### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

Прервать запрос

```javascript
$done({abort: true})
```

#### <span class="concord-new-field">http-response</span> {#done-http-response}

##### <span class="concord-new-field">$done({})</span> {#done-response-empty}

Без изменений, ответ как обычно передаётся клиенту

```javascript
$done({})
```

##### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

Изменить код статуса, заголовки ответа, тело ответа, хвосты; `status` можно также писать строкой вида `"HTTP/1.1 404 Not Found"`

```javascript
$done({status, headers, body, trailers})
```

##### <span class="concord-new-field">$done("body")</span> {#done-response-body}

Изменить только тело ответа

```javascript
$done("body")
```

##### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

Прервать ответ

```javascript
$done({abort: true})
```

#### <span class="concord-new-field">rule</span> {#done-rule}

`{matched: true/false}`

```javascript
$done({matched: true})
```

#### <span class="concord-new-field">dns</span> {#done-dns}

`{address}` или `{addresses: [...]}`, можно с `ttl` (секунды); или `{server}` или `{servers: [...]}`, указывающие серверы DNS (IP или IP:порт, порт по умолчанию 53)

```javascript
$done({address: "1.2.3.4"})
```

#### <span class="concord-new-field">cron</span> {#done-cron}

Любое значение, показывается при ручном запуске

```javascript
$done("ok")
```

#### <span class="concord-new-field">event</span> {#done-event}

Любое значение, показывается при ручном запуске

```javascript
$done("ok")
```

#### <span class="concord-new-field">generic</span> {#done-generic}

Любое значение, показывается при ручном запуске

```javascript
$done("ok")
```

### <span class="concord-new-field">$script</span> {#runtime-script}

`{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` — момент начала в секундах Unix

```javascript
$script.name
```

### <span class="concord-new-field">$environment</span> {#environment}

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

```javascript
$environment.system
```

### <span class="concord-new-field">$argument</span> {#runtime-argument}

Значение `argument` или `argument-json` этой строки; при `argument-json=null` отсутствует

```javascript
$argument
```

### <span class="concord-new-field">console</span> {#console}

`log/info/debug/warn/error`; при ручном запуске сохраняется не более 200 строк

```javascript
console.log($script.name)
```

### <span class="concord-new-field">setTimeout</span> {#settimeout}

Обратные вызовы по таймеру

```javascript
setTimeout(() => {}, 1000)
```

### <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

Обратные вызовы по таймеру

```javascript
clearTimeout(timer)
```

### <span class="concord-new-field">$persistentStore</span> {#persistentstore}

Постоянные пары ключ-значение。

```javascript
$persistentStore.read("key")
```

`$persistentStore.read(key)` читает строку, при отсутствии возвращает `null`;
`$persistentStore.write(value, key)` пишет строку, при `value`, равном `null`, удаляет.
Без `key` ключом служит имя скрипта. Общий предел — 8 MiB, предел одного значения — 4 MiB.

### <span class="concord-new-field">$notification.post</span> {#notification-post}

Отправляет уведомление。

```javascript
$notification.post("title", "subtitle", "body")
```

`$notification.post(title, subtitle, body, options)` отправляет уведомление;
`options` можно дать строкой URL или объектом с `url`, `open-url`, `openUrl`.

### <span class="concord-new-field">$httpClient</span> {#apis}

Скрипт сам отправляет HTTP-запросы。

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`:
`options` — строка URL или
`{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`.
Когда `body` дан объектом, он отправляется в форме JSON. Обратный вызов —
`callback(error, response, body)`, `response` содержит `status`, `statusCode`
и `headers`; при истинном `'binary-mode'` `body` — `Uint8Array`, иначе строка.
Следует не более чем за 20 перенаправлениями; `timeout` по умолчанию 5 секунд,
меньше 300 считается в секундах, 300 и выше — в миллисекундах.

### <span class="concord-new-field">$utils.ungzip</span> {#utils-ungzip}

Распаковывает байты gzip

```javascript
$utils.ungzip(data)
```

### <span class="concord-new-field">URL</span> {#url-object}

Разбор URL и параметры запроса

```javascript
new URL("https://api.example.com/")
```

### <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

Разбор URL и параметры запроса

```javascript
new URLSearchParams("a=1")
```

### <span class="concord-new-field">TextEncoder</span> {#textencoder}

Кодирование и декодирование UTF-8

```javascript
new TextEncoder()
```

### <span class="concord-new-field">TextDecoder</span> {#textdecoder}

Кодирование и декодирование UTF-8

```javascript
new TextDecoder()
```

### <span class="concord-new-field">btoa</span> {#btoa}

Кодирование и декодирование Base64

```javascript
btoa("text")
```

### <span class="concord-new-field">atob</span> {#atob}

Кодирование и декодирование Base64

```javascript
atob("dGV4dA==")
```

### <span class="concord-new-field">Объекты совместимости Quantumult X</span> {#quantumult}

Когда в скрипте записаны `$task.fetch`, `$prefs.` или `$notify(`
и не записаны `$httpClient`, `$persistentStore`, `$notification`,
в скрипте также есть объекты в форме Quantumult X:

#### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

`$task.fetch(request)`: возвращает Promise, результат содержит `statusCode`, `headers`, `body` и `bodyBytes`; `opts.redirection`, `opts['skip-cert-verify']` действуют.

```javascript
$task.fetch("https://api.example.com/")
```

#### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

`$prefs.valueForKey / setValueForKey / removeValueForKey`: как `$persistentStore`, при отсутствии читается `undefined`.

```javascript
$prefs.valueForKey("key")
```

#### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

`$prefs.valueForKey / setValueForKey / removeValueForKey`: как `$persistentStore`, при отсутствии читается `undefined`.

```javascript
$prefs.setValueForKey("key")
```

#### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

`$prefs.valueForKey / setValueForKey / removeValueForKey`: как `$persistentStore`, при отсутствии читается `undefined`.

```javascript
$prefs.removeValueForKey("key")
```

#### <span class="concord-new-field">$notify</span> {#notify}

`$notify(title, subtitle, message, options)`: как `$notification.post`.

```javascript
$notify("title", "subtitle", "message")
```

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
