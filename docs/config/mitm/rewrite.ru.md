---
description: "Строки перезаписи MITM в Concord: синтаксис url-rewrite, header-rewrite, body-rewrite, map-local и request-body-mock."
---

# <span class="concord-new-title">Строки перезаписи</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

Следующая строка в `mitm.url-rewrite` заменяет ответ рекламного интерфейса
пустым объектом JSON:

```text
^https://ads\.example\.com/ reject-dict
```

Хост HTTPS находится в [`hostname`](index.md#hostname), устройство доверяет
CA; открытый HTTP не расшифровывается.

Пять видов перезаписи находятся в пяти списках под `mitm`, по одной строке. Список может содержать пустые строки и строки комментариев, начинающиеся с `#`.

Запрос по порядку проходит перезапись заголовков запроса, перезапись URL и Map Local, подмену тела запроса, перезапись тела запроса и скрипты запроса. Ответ по порядку проходит перезапись заголовков ответа, перезапись тела ответа и скрипты ответа.

`url-rewrite`, `map-local` и `request-body-mock` выполняют только первую совпавшую строку. `header-rewrite` и `body-rewrite` выполняют все строки в порядке списка, и последующие строки видят то, что изменили предыдущие.

## <span class="concord-new-field">Общий синтаксис</span> {#通用语法}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

Поля разделяются пробелами или табуляцией.

```text
http-response ^https://api\.example\.com/ "a b" "c d"
```

Фрагмент в двойных кавычках — одно поле, может содержать пробелы; сами кавычки убираются.

```text
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
```

Внутри кавычек только `\"` раскрывается в `"`, остальные обратные косые черты остаются как написаны, а в регулярном выражении может прямо стоять `\d`.

```text
^https://api\.example\.com/config data-type=json data="{"k":1}"
```

В записи `data="…"` значение в кавычках после `=` может содержать пробелы, а кавычки внутри значения сохраняются; JSON пишется как `data="{"k":1}"`.

```text
^https://ads\.example\.com/ reject-dict
```

Строка совпадает, когда её регулярное выражение URL совпадает с любой частью всего URL; `^` ограничивает совпадение началом.

```text
^(?i)https://ads\.example\.com/ reject-dict
```

Регулярные выражения по умолчанию чувствительны к регистру. `(?i)` означает нечувствительность к регистру.

Замена URL, замена по регулярному выражению в заголовке, замена всего
заголовка и замена по регулярному выражению в теле используют эти ссылки:

### <span class="concord-new-field">$1</span> {#ref-1}

Группа захвата 1; пусто, если группа не участвовала в совпадении.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

### <span class="concord-new-field">$2</span> {#ref-2}

Группа захвата 2; пусто, если группа не участвовала в совпадении.

```text
^https://old\.example\.com/([^/]+)/(.*)$ https://new.example.com/$2 header
```

### <span class="concord-new-field">${host}</span> {#ref-name}

Содержимое именованной группы захвата `(?<host>…)`

```text
^https://(?<host>[^.]+)\.example\.com/ https://example.com/${host} header
```

### <span class="concord-new-field">$&</span> {#ref-amp}

Весь совпавший текст.

```text
^https://api\.example\.com/.*$ https://new.example.com/$& header
```

### <span class="concord-new-field">$0</span> {#ref-0}

Весь совпавший текст.

```text
^https://api\.example\.com/.*$ https://new.example.com/$0 header
```

### <span class="concord-new-field">$`</span> {#ref-backtick}

Текст перед совпадением

```text
^https://api\.example\.com/.*$ https://new.example.com/$` header
```

### <span class="concord-new-field">$'</span> {#ref-quote}

Текст после совпадения

```text
^https://api\.example\.com/.*$ https://new.example.com/$' header
```

### <span class="concord-new-field">$_</span> {#ref-underscore}

Весь заменяемый текст

```text
^https://api\.example\.com/.*$ https://new.example.com/$_ header
```

### <span class="concord-new-field">$$</span> {#ref-dollar}

Буквальный `$`

```text
^https://api\.example\.com/ https://new.example.com/$$ header
```

## <span class="concord-new-field">Условия на заголовки</span> {#头部条件}

`header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock` и
HTTP-скрипты несут условие на заголовки после регулярного выражения URL и
перед действием. Соответствующая форма `url-rewrite` — `url-and-header`.

### <span class="concord-new-field">request-head</span> {#request-head}

Могут нести правила запроса и ответа; проверяется по тексту заголовков запроса

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

### <span class="concord-new-field">response-head</span> {#response-head}

Могут нести правила ответа; проверяется по тексту заголовков ответа

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Оба условия могут появляться одновременно, и строка выполняется, только
если совпадут оба; каждое условие появляется не более одного раза. Имена
условий нечувствительны к регистру.

Условие на заголовки проверяется по следующему тексту: первая строка —
строка запроса или строка состояния, затем по одному `Name: value` в
строке, окончания строк — CRLF, в конце — пустая строка. Имена заголовков
в этом тексте имеют форму с заглавной буквы, например `Content-Type`. Строка запроса содержит только метод, путь и
версию, например `GET /api/list?page=1 HTTP/1.1`, без хоста; хост
находится в строке `Host:` сразу после неё. Строка состояния выглядит как
`HTTP/1.1 404 Not Found`.

В пределах одного этапа условия на заголовки каждой строки проверяются
по заголовкам начала этапа; перезаписи, выполненные раньше на этом этапе,
не меняют заголовки, по которым проверяются условия последующих строк.

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Эта строка добавляет к ответу `X-Seen: yes`, когда запрос несёт
`X-App-Version: 2.x`, а статус ответа — 200.

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

Первая строка переписывает URL и продолжает отправку; вторая возвращает
перенаправление 307; третья сразу возвращает GIF 1×1, не обращаясь наверх.

Выполняется только первая совпавшая строка. Имена действий признаются
только в нижнем регистре.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1
```

Действие по умолчанию `header`, переписать URL и продолжать отправку

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

То же, действие пишется после URL замены

```text
^https://ads\.example\.com/ reject-dict
```

Действие отклонения, без URL замены

```text
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
```

`_` — заполнитель на месте URL замены, эффект тот же

```text
^https://api\.example\.com/config url reject-dict
```

Действие пишется после `url`

```text
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

Выполняется, когда совпадают и URL, и текст заголовков запроса

URL замены заменяет только совпавшую часть, несовпавший текст до и после
сохраняется, а также могут использоваться ссылки на группы захвата. URL
замены для `header`, `302` и `307` обязателен и не равен `_`.

`header`, `302` и `307` несут URL замены; действия отклонения его не несут.

После перезаписи `header` совпадение Map Local проверяется по новому
URL; `url-rewrite` повторно не выполняется. Отклонения и перенаправления
отвечают напрямую, а Map Local и последующие этапы больше не выполняются.

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

### <span class="concord-new-field">header</span> {#header}

Переписать URL запроса и продолжать отправку, не уведомляя клиента

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

### <span class="concord-new-field">302</span> {#302}

Ответить 302, `Location` — URL замены, тело пустое

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

### <span class="concord-new-field">307</span> {#307}

Ответить 307, в остальном как `302`

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

### <span class="concord-new-field">reject</span> {#reject}

Ответить пустым ответом 404, наверх не отправлять

```text
^https://tracker\.example\.com/ _ reject
```

### <span class="concord-new-field">reject-200</span> {#reject-200}

Ответить пустым ответом 200

```text
^https://api\.example\.com/ _ reject-200
```

### <span class="concord-new-field">reject-img</span> {#reject-img}

Ответить 200 с GIF 1×1, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-img
```

### <span class="concord-new-field">reject-tinygif</span> {#reject-tinygif}

Ответить 200 с GIF 1×1, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-tinygif
```

### <span class="concord-new-field">reject-dict</span> {#reject-dict}

Ответить 200 с `{}`, `Content-Type: application/json`

```text
^https://ads\.example\.com/ reject-dict
```

### <span class="concord-new-field">reject-array</span> {#reject-array}

Ответить 200 с `[]`, `Content-Type: application/json`

```text
^https://ads\.example\.com/list reject-array
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

Следующие две строки соответственно добавляют к запросам
`X-Client: concord` и удаляют из ответов `X-Powered-By`:

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Префикс направления по умолчанию — `http-request`. Префикс и имена
действий нечувствительны к регистру. Все совпавшие строки выполняются в
порядке списка, и последующие строки видят заголовки, изменённые
предыдущими.

Значение для `header-add` и `header-replace` — весь оставшийся текст до
конца строки, оно может содержать пробелы. Замены по регулярному выражению
могут ссылаться на группы захвата. Заголовки остаются без изменений, когда
целевой заголовок `header-replace-regex` отсутствует или совпадений нет.

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

Действия с заголовками ищут заголовки по имени без учёта регистра.

После замены всего заголовка метод и путь запроса и код статуса ответа могут отличаться от исходных значений, путь начинается с `/`, а целевой хост остаётся исходным.

### <span class="concord-new-field">header-add</span> {#header-add}

Добавить заголовок. Если заголовок с тем же именем уже есть, они сосуществуют, а не перекрывают друг друга

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

### <span class="concord-new-field">header-replace</span> {#header-replace}

Заменить все значения одноимённого заголовка этим одним. Если такого заголовка изначально нет, заголовки остаются без изменений

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

### <span class="concord-new-field">header-del</span> {#header-del}

Удалить все значения одноимённого заголовка. Если его изначально нет, заголовки остаются без изменений

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

### <span class="concord-new-field">header-replace-regex</span> {#header-replace-regex}

Выполнить замену по регулярному выражению в каждом значении одноимённого заголовка, заменяются все совпадения в значении

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

### <span class="concord-new-field">header-text-replace</span> {#header-text-replace}

Выполнить замену по регулярному выражению во всём тексте заголовков, заменяются все совпадения, могут меняться метод, путь, код статуса и заголовки

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

Следующая строка устанавливает в JSON ответа `vip` в `true`, а `level` —
в `9`:

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

Префикс направления обязателен. Все совпавшие строки выполняются в порядке
списка, и последующие строки видят тело, изменённое предыдущими. Сжатое
тело участвует в сопоставлении и перезаписи как декодированный текст;
перезаписанное тело — текст UTF-8 и не несёт `Content-Encoding`.

### <span class="concord-new-field">Форма с регулярными выражениями</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
```

Регулярные выражения тела и замены появляются парами, пар может быть
несколько; они выполняются по порядку, и каждая следующая пара видит
результат предыдущей. `^` и `$` совпадают соответственно в начале и
конце каждой строки; `.` не переходит через
строки, а `(?s)` означает переход через строки. Заменяются все совпадения
в теле, а замена может ссылаться на группы захвата. Регулярное выражение
или замена с пробелами заключены в двойные кавычки.

### <span class="concord-new-field">Форма jq</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

Выражение jq — весь оставшийся текст до конца строки, оно может содержать
пробелы и кавычки; если всё выражение заключено в одну пару кавычек, кавычки
убираются. Тело — одно значение JSON. Первое значение, которое даёт
выражение, становится новым телом; без вывода,
например при `empty`, тело остаётся как было. Предел вложенности JSON тела
— 128 уровней, а предел времени всего этапа — 5 секунд.

## <span class="concord-new-field">map-local</span> {#map-local}

Следующая строка возвращает интерфейсу конфигурации фиксированный JSON:

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Выполняется только первая совпавшая строка, запрос наверх не отправляется.

```text
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

Параметры могут идти в любом порядке, имена параметров нечувствительны к
регистру. Параметр имеет форму вида `data-type=json`. Если один и тот же параметр
появляется несколько раз, действует последний из них.

### <span class="concord-new-field">data-type</span> {#data-type}

`text`, `json`, `base64`, `tiny-gif`, `file`, признаётся только нижний регистр; по умолчанию `file`

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

#### <span class="concord-new-field">text</span> {#data-type-text}

Текстовое тело отвечает как написано. `Content-Type` по умолчанию: `text/plain; charset=utf-8`.

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

#### <span class="concord-new-field">json</span> {#data-type-json}

Текстовое тело отвечает как написано. `Content-Type` по умолчанию: `application/json`.

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

#### <span class="concord-new-field">base64</span> {#data-type-base64}

Тело в кодировке base64, перед ответом декодируется. `Content-Type` по умолчанию: `application/octet-stream`.

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

#### <span class="concord-new-field">tiny-gif</span> {#data-type-tiny-gif}

`data` не влияет на ответ, всегда отвечает GIF 1×1. `Content-Type` по умолчанию: `image/gif`.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

#### <span class="concord-new-field">file</span> {#data-type-file}

Имя файла в каталоге ресурсов (`mitm/resources/` под домашним каталогом). `Content-Type` по умолчанию: Зависит от расширения, при других расширениях — `application/octet-stream`.

```text
^https://cdn\.example\.com/app\.js data=app.js
```

`Content-Type` по умолчанию, определяемый по расширению для `file`,
покрывает avif, css, gif, htm/html, jpeg/jpg, js/mjs, json, pdf, png,
svg, wasm, webp, xml, txt.

### <span class="concord-new-field">data</span> {#data}

Данные тела, смысл зависит от `data-type`. При `tiny-gif` этот параметр не влияет на ответ и может опускаться; в остальных случаях по умолчанию пусто

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">status-code</span> {#status-code}

Целое число от 200 до 999, по умолчанию 200

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

### <span class="concord-new-field">header</span> {#map-local-header}

Заголовки ответа. Если `Content-Type` не задан, используется значение по умолчанию для `data-type`

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
```

У `header` две формы записи:

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="Name: value|Name2: value2"
```

когда значение содержит `:`, каждая часть, разделённая `|`, становится одним заголовком ответа, например `header="Name: value|Name2: value2"`;

```text
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

когда значение не содержит `:`, каждая строка результата декодирования base64 становится одним заголовком ответа, например `header=<base64>`.

Одно имя заголовка может появляться несколько раз, и все они сохраняются
в ответе.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

Параметры те же, что у [`map-local`](#map-local), а набор параметров не
содержит `status-code`. Выполняется только первая совпавшая строка, и её
данные отправляются наверх как тело запроса, то же касается запросов, у
которых тела изначально не было.

В заголовках запроса, отправляемых наверх, заголовки из `header` заменяют исходные заголовки запроса с тем же именем; если `Content-Type` не задан, запрос несёт значение по умолчанию для `data-type`. `Content-Encoding`, `Transfer-Encoding` и `Trailer` больше не появляются, а длина соответствует новому телу.

Последующие перезаписи тела запроса и скрипты запроса видят заменённое тело.
