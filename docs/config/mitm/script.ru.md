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

Каждая строка имеет форму примера выше, с параметрами вида `type=http-response`.

### <span class="concord-new-field">Имя опущено</span> {#script-line-name-omitted}

Имя можно опустить. Тогда именем служит имя файла скрипта.

### <span class="concord-new-field">Регистр имён параметров</span> {#script-line-parameter-case}

Имена параметров нечувствительны к регистру.

### <span class="concord-new-field">Кавычки</span> {#script-line-quotes}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Значения можно заключать в двойные кавычки. Внутри кавычек `\"` означает одну кавычку.

### <span class="concord-new-field">Разделение запятыми</span> {#script-line-commas}

Запятые внутри кавычек, круглых скобок, фигурных скобок и символьных классов не разделяют параметры.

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
Значение с запятыми заключается в двойные кавычки.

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

Текст заголовков запроса имеет форму выше: строка запроса, строка `Host:`, остальные заголовки по одному `Name: value` на строку, окончания строк CRLF и завершающая пустая строка.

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

Текст заголовков ответа имеет форму выше: строка статуса, заголовки по одному `Name: value` на строку, окончания строк CRLF и завершающая пустая строка.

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

Каждое поле можно писать как:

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

Имя именованной строки (`имя = …`) — текст слева от знака равенства.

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

## <span class="concord-new-field">API времени выполнения</span> {#runtime}

### <span class="concord-new-field">Глобальные переменные</span> {#runtime-globals}

Глобальные переменные, установленные в одном запуске, не появляются в следующем запуске.

### <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` даёт результат и завершает запуск.

### <span class="concord-new-field">return</span> {#runtime-return}

`return` можно писать на верхнем уровне скрипта.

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

`$done(value)` завершает запуск и даёт результат в форме, зависящей от типа. Берётся результат первого вызова.

#### <span class="concord-new-field">Формы тела</span> {#done-body-forms}

- строка
- `ArrayBuffer` или его представление
- объект, как тело JSON

#### <span class="concord-new-field">Не-HTTP типы</span> {#done-non-http}

Не-HTTP типы отвечают любым значением JSON.

#### <span class="concord-new-field">Объекты во всех типах</span> {#done-common-objects}

У всех типов скриптов есть эти объекты:

- `$script`
- `$environment`
- `$argument`
- `console`
- `setTimeout`, `clearTimeout`
- `$persistentStore`
- `$notification.post`
- `$httpClient`
- `$utils.ungzip`
- `URL`, `URLSearchParams`
- `TextEncoder`, `TextDecoder`
- `btoa`, `atob`

#### <span class="concord-new-field">Объекты по типу</span> {#done-type-objects}

- `$request`
- `$response`
- `$cronexp`
- `$event`
- `$trigger`, только ручные запуски
- `$domain`, только `dns`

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

```javascript
$done({address: "1.2.3.4"})
```

##### <span class="concord-new-field">address</span> {#done-dns-address}

`{address}` даёт один адрес.

##### <span class="concord-new-field">addresses</span> {#done-dns-addresses}

`{addresses: [...]}` даёт несколько адресов.

##### <span class="concord-new-field">ttl</span> {#done-dns-ttl}

Можно включить `ttl`, в секундах.

##### <span class="concord-new-field">server</span> {#done-dns-server}

`{server}` называет DNS-сервер в виде IP или IP:порт. Порт по умолчанию 53.

##### <span class="concord-new-field">servers</span> {#done-dns-servers}

`{servers: [...]}` называет несколько DNS-серверов в той же форме, что `server`.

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

Постоянные пары ключ-значение.

#### <span class="concord-new-field">$persistentStore.read(key)</span> {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

Читает строку. Возвращает `null`, когда отсутствует.

#### <span class="concord-new-field">$persistentStore.write(value, key)</span> {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

Пишет строку. `value` равное `null` удаляет.

#### <span class="concord-new-field">Ключ не задан</span> {#persistentstore-no-key}

Без `key` ключом служит имя скрипта.

#### <span class="concord-new-field">Пределы</span> {#persistentstore-limits}

Общий предел 8 MiB. Предел одного значения 4 MiB.

### <span class="concord-new-field">$notification.post</span> {#notification-post}

Отправляет уведомление.

```javascript
$notification.post("title", "subtitle", "body")
```

#### <span class="concord-new-field">options как строка URL</span> {#notification-options-url}

`options` может быть строкой URL.

#### <span class="concord-new-field">options как объект</span> {#notification-options-object}

`options` может быть объектом с этими ключами:

- `url`
- `open-url`
- `openUrl`

### <span class="concord-new-field">$httpClient</span> {#apis}

Скрипт сам делает HTTP-запросы.

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

#### <span class="concord-new-field">Методы</span> {#httpclient-methods}

- `$httpClient.get`
- `$httpClient.post`
- `$httpClient.put`
- `$httpClient.delete`
- `$httpClient.head`
- `$httpClient.options`
- `$httpClient.patch`

Все методы выше имеют форму `(options, callback)`.

#### <span class="concord-new-field">options как строка URL</span> {#httpclient-options-url}

`options` — строка URL.

#### <span class="concord-new-field">options как объект</span> {#httpclient-options-object}

`options` — объект с этими ключами:

- `url`
- `headers`
- `body`
- `timeout`
- `'auto-redirect'`
- `'binary-mode'`
- `insecure`

#### <span class="concord-new-field">body как объект</span> {#httpclient-body-object}

Объект `body` отправляется как JSON.

#### <span class="concord-new-field">callback</span> {#httpclient-callback}

Обратный вызов — `callback(error, response, body)`. `response` содержит `status`, `statusCode` и `headers`.

#### <span class="concord-new-field">binary-mode</span> {#httpclient-binary-mode}

При истинном `'binary-mode'` `body` — `Uint8Array`. Иначе это строка.

#### <span class="concord-new-field">Перенаправления</span> {#httpclient-redirects}

Следует не более чем за 20 перенаправлениями.

#### <span class="concord-new-field">timeout</span> {#httpclient-timeout}

`timeout` по умолчанию 5 секунд. Ниже 300 — в секундах; при 300 и выше — в миллисекундах.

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

Когда скрипт содержит любую из этих форм, у него также есть объекты формы Quantumult X:

- `$task.fetch`
- `$prefs.`
- `$notify(`

И он не содержит этих форм:

- `$httpClient`
- `$persistentStore`
- `$notification`

#### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` возвращает Promise.

##### <span class="concord-new-field">Результат</span> {#task-fetch-result}

Результат содержит:

- `statusCode`
- `headers`
- `body`
- `bodyBytes`

##### <span class="concord-new-field">opts</span> {#task-fetch-opts}

- `opts.redirection`
- `opts['skip-cert-verify']`

Опции выше действуют.

#### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

Чтение `$prefs`, как `$persistentStore`. Возвращает `undefined`, когда отсутствует.

#### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("key")
```

Запись `$prefs`, как `$persistentStore`.

#### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

Удаление `$prefs`, как `$persistentStore`.

#### <span class="concord-new-field">$notify</span> {#notify}

`$notify(title, subtitle, message, options)`: как `$notification.post`.

```javascript
$notify("title", "subtitle", "message")
```

## <span class="concord-new-field">Старые строки</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

Старая строка Loon имеет эту форму: тип в начале строки, затем значение этого типа, затем параметры через запятую. `tag` даёт имя, а параметры те же, что в именованных строках.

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
