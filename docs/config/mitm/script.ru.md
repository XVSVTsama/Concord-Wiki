---
description: "Скрипты MITM в Concord: параметры строк скриптов, типы http-request/http-response/rule/dns/cron/event и старые строки."
---

# <span class="concord-new-title">Скрипты</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script}

Скрипты обрабатывают запросы и ответы.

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

Когда имя хоста HTTPS находится в списке [`hostname`](index.md#hostname) и устройство доверяет CA, скрипт читает расшифрованное содержимое.

## <span class="concord-new-field">Тело и результат</span> {#body-and-result}

### <span class="concord-new-field">requires-body=true</span> {#intro-requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Скрипт выполняется после того, как придёт полное тело ответа.

### <span class="concord-new-field">requires-body=false</span> {#intro-requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Скрипт выполняется, когда приходят заголовки ответа. `$response.body` не появляется.

### <span class="concord-new-field">$done</span> {#intro-done}

```javascript
$done({})
```

`$done(...)` даёт результат выполнения. `$done({})` означает отсутствие изменений, и ответ достигает клиента.

## <span class="concord-new-field">Форма строки скрипта</span> {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### <span class="concord-new-field">Имя опущено</span> {#script-line-name-omitted}

Имя можно опустить. Тогда именем служит имя файла скрипта.

### <span class="concord-new-field">Регистр имён параметров</span> {#script-line-parameter-case}

Имена параметров нечувствительны к регистру.

### <span class="concord-new-field">Кавычки</span> {#script-line-quotes}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### <span class="concord-new-field">Разделение запятыми</span> {#script-line-commas}

```text
clean = type=http-response,pattern=^https://api\.example\.com/.{1,2},script-path=clean.js
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### <span class="concord-new-field">Один параметр несколько раз</span> {#script-line-duplicate-parameters}

Когда один параметр записан несколько раз, действует последний.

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

`$request` — объект сведений о соединении, поля см. в разделе [API времени выполнения](runtime.md#request-response).

Отвечает через `$done({matched: true})` или `$done({matched: false})`.

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">dns</span> {#type-dns}

Выполняется, когда запись `hosts` ссылается на домен как `script:resolve`,
и отвечает разрешением этого домена.

`$domain` — разрешаемый домен.

Отвечает объектом вида `$done({address: "1.2.3.4"})`, формы см. в разделе [API времени выполнения](runtime.md#done).

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">cron</span> {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Выполняется по расписанию в местном времени согласно `cronexp`.

#### <span class="concord-new-field">Моменты, пропущенные во сне</span> {#type-cron-sleep}

Когда устройство спит через несколько моментов, при пробуждении происходит только один догоняющий запуск.

#### <span class="concord-new-field">Предыдущий запуск не завершён</span> {#type-cron-overlap}

Когда предыдущий запуск не завершился, этот запуск пропускается.

#### <span class="concord-new-field">$cronexp</span> {#type-cron-cronexp}

`$cronexp` — исходный текст выражения cron этой строки.

#### <span class="concord-new-field">$done</span> {#type-cron-done}

Значение `$done` показывается при ручных запусках.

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

```text
clean = type=generic,script-path=clean.js
```

Выполняется при ручном запуске по имени. Скрипты `cron` и `event` также можно запускать вручную.

#### <span class="concord-new-field">$trigger</span> {#type-generic-trigger}

При ручных запусках `$trigger` равен `"button"`.

#### <span class="concord-new-field">$event.name</span> {#type-generic-event-name}

При ручных запусках скриптов `event` `$event.name` равен `"manually"`.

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

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">argument-json</span> {#argument-json}

Параметр JSON, передаваемый скрипту и читаемый как `$argument`.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

### <span class="concord-new-field">Тип</span> {#argument-json-types}

Тип `$argument` соответствует JSON:

- объект
- массив
- число
- логическое значение
- строка

### <span class="concord-new-field">Записан вместе с argument</span> {#argument-json-with-argument}

Когда записан вместе с `argument`, `$argument` берёт значение `argument-json`.

### <span class="concord-new-field">argument-json=null</span> {#argument-json-null}

При `argument-json=null` `$argument` не появляется.

## <span class="concord-new-field">pattern</span> {#pattern}

Шаблон URL HTTP-скриптов, обязателен.

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

### <span class="concord-new-field">Поиск совпадения</span> {#pattern-search}

Ищет совпадение по полному URL. `^` и `$` — собственные якоря шаблона.

### <span class="concord-new-field">Регистр</span> {#pattern-case}

Совпадение чувствительно к регистру. `(?i)` делает его нечувствительным к регистру.

### <span class="concord-new-field">Старые строки</span> {#pattern-legacy}

Старые строки в модулях — исключение; см. [Старые строки](#legacy).

## <span class="concord-new-field">request-head</span> {#request-head}

Шаблон условия для заголовков запроса, необязателен.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

### <span class="concord-new-field">Условие совпадения</span> {#request-head-match}

Строка выполняется, когда совпадают и `pattern`, и он. Он совпадает с текстом заголовков запроса.

### <span class="concord-new-field">Нет совпадения</span> {#request-head-no-match}

Когда он не совпадает, следующий скрипт продолжает проверку.

### <span class="concord-new-field">Оба HTTP-типа</span> {#request-head-http-types}

Могут писать оба HTTP-типа. В `http-response` он совпадает с заголовками исходного запроса.

### <span class="concord-new-field">Текст заголовков запроса</span> {#request-head-text}

```text
POST /api/list HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

Окончания строк CRLF и завершающая пустая строка.

## <span class="concord-new-field">response-head</span> {#response-head}

Шаблон условия для заголовков ответа, необязателен, используется `http-response`.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

### <span class="concord-new-field">Условие совпадения</span> {#response-head-match}

Строка выполняется, когда совпадают и `pattern`, и он.

### <span class="concord-new-field">Текст заголовков ответа</span> {#response-head-text}

```text
HTTP/1.1 200 OK
Content-Type: application/json

```

Окончания строк CRLF и завершающая пустая строка.

## <span class="concord-new-field">requires-body</span> {#requires-body}

Как HTTP-скрипты читают тело, по умолчанию `false`.

#### <span class="concord-new-field">true</span> {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Выполняется после полного чтения тела. Тело находится в `$request.body` или `$response.body`.

##### <span class="concord-new-field">Content-Encoding</span> {#requires-body-encoding}

Когда тело несёт `Content-Encoding`, скрипт читает декодированное тело. Когда скрипт не меняет тело, исходное кодирование отправляется как есть.

#### <span class="concord-new-field">false</span> {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Выполняется, как только приходят заголовки. `$request.body` и `$response.body` не появляются.

### <span class="concord-new-field">Написания значения</span> {#requires-body-spellings}

- `true`, `1`, `yes`
- `false`, `0`, `no`

Написания выше нечувствительны к регистру, а пустое значение — `false`. `binary-body-mode` и `full-header-mode` работают так же.

### <span class="concord-new-field">Пустое тело</span> {#requires-body-empty}

Когда тело пусто, свойство `body` не появляется даже при `true`.

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

Форма `body` в HTTP-скриптах, по умолчанию `false`. Вместе с `requires-body=true` `body` принимает формы ниже.

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` — строка.

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` — `ArrayBuffer`, читаемый через `new Uint8Array($response.body)`. Возвращаемое тело также может быть `ArrayBuffer` или его представлением.

### <span class="concord-new-field">Строки модулей Quantumult X</span> {#binary-body-mode-quantumult-x}

В строках модулей Quantumult X `body` — строка, а при не-UTF-8 — байты. Есть также `bodyBytes` (`ArrayBuffer`).

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

Форма `headers` в HTTP-скриптах, по умолчанию `false`.

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` — объект с ключами из канонических имён заголовков, повторяющиеся значения соединяются через `, `. Чтение и запись по имени нечувствительны к регистру.

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` — массив записей `{field, value}`, отсортированный по имени. Повторяющиеся значения занимают по одной записи.

### <span class="concord-new-field">headers, возвращаемые $done</span> {#full-header-mode-done}

В обеих формах `headers`, возвращаемые `$done`, можно писать объектом или массивом записей.

### <span class="concord-new-field">trailers</span> {#full-header-mode-trailers}

`trailers` ответа принимают ту же форму. Они появляются, когда полное тело было прочитано и они существуют.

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

Выражение моментов выполнения для скриптов `cron`, обязательно.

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

- `*`
- `?`
- одно значение
- список через запятую
- диапазон `a-b`
- `/шаг`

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

Имя события, по которому выполняется скрипт `event`, обязательно.

- `network-changed`
- `engine-started`
- `profile-reloaded`

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">tag</span> {#tag}

Имя старой строки.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

### <span class="concord-new-field">Именованные строки</span> {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### <span class="concord-new-field">Старая строка без tag</span> {#tag-legacy-omitted}

Когда опущен, имя — имя файла скрипта или значение после типа, как ниже.

#### <span class="concord-new-field">http-request</span> {#tag-legacy-http-request}

HTTP-типы используют имя файла скрипта как имя.

#### <span class="concord-new-field">http-response</span> {#tag-legacy-http-response}

HTTP-типы используют имя файла скрипта как имя.

#### <span class="concord-new-field">cron</span> {#tag-legacy-cron}

Тип `cron` использует имя файла скрипта как имя.

#### <span class="concord-new-field">event</span> {#tag-legacy-event}

Тип `event` использует имя файла скрипта как имя.

#### <span class="concord-new-field">generic</span> {#tag-legacy-generic}

Тип `generic` использует значение после типа как имя. Без значения тоже используется имя файла.

#### <span class="concord-new-field">rule</span> {#tag-legacy-rule}

Тип `rule` использует значение после типа как имя. Без значения тоже используется имя файла.

#### <span class="concord-new-field">dns</span> {#tag-legacy-dns}

Тип `dns` использует значение после типа как имя. Без значения тоже используется имя файла.

## <span class="concord-new-field">Старые строки</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

`tag` даёт имя, а параметры те же, что в именованных строках.

### <span class="concord-new-field">Значение HTTP-типа</span> {#legacy-http-value}

Значение HTTP-типов — `pattern`.

### <span class="concord-new-field">Значение cron</span> {#legacy-cron-value}

Несколько полей значения `cron` вместе образуют `cronexp`.

### <span class="concord-new-field">Значение event</span> {#legacy-event-value}

Значение `event` — имя события.

### <span class="concord-new-field">network-changed</span> {#legacy-network-changed}

```text
network-changed script-path=net.js,tag=net
```

`network-changed` в начале строки равен событию `network-changed` типа `event`.

### <span class="concord-new-field">Регистр шаблона URL</span> {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

В старых HTTP-строках в модулях шаблон URL нечувствителен к регистру. В собственных старых строках конфигурации шаблон URL чувствителен к регистру.
