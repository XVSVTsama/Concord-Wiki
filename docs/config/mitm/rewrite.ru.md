---
description: "Строки перезаписи MITM в Concord: синтаксис url-rewrite, header-rewrite, body-rewrite, map-local и request-body-mock."
---

# <span class="concord-new-title">Строки перезаписи</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

Следующая строка в `mitm.url-rewrite` заменяет ответ рекламного интерфейса
пустым объектом JSON:

```text
^https://ads\.example\.com/ reject-dict
```

Хост HTTPS находится в [`hostname`](index.md#hostname), устройство доверяет CA. Открытый HTTP не расшифровывается.

## <span class="concord-new-field">Списки и выполнение</span> {#lists-and-execution}

### <span class="concord-new-field">Пять списков</span> {#five-lists}

- `url-rewrite`
- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`

Пять видов перезаписи находятся в пяти списках под `mitm`, по одной строке.

### <span class="concord-new-field">Пустые строки и комментарии</span> {#blank-and-comment-lines}

```text
# comment

```

Список может содержать пустые строки и строки комментариев, начинающиеся с `#`.

### <span class="concord-new-field">Порядок выполнения</span> {#execution-order}

**перезапись заголовков запроса → перезапись URL и Map Local → подмена тела запроса → перезапись тела запроса → скрипты запроса**

**перезапись заголовков ответа → перезапись тела ответа → скрипты ответа**

Запрос и ответ проходят этапы в порядках выше.

### <span class="concord-new-field">Первое совпадение</span> {#first-match}

- `url-rewrite`
- `map-local`
- `request-body-mock`

Три вида выше выполняют только первую совпавшую строку.

### <span class="concord-new-field">Все совпадения</span> {#all-matches}

- `header-rewrite`
- `body-rewrite`

Два вида выше выполняют все строки в порядке списка. Последующие строки видят то, что изменили предыдущие.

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

## <span class="concord-new-field">Условия по заголовкам</span> {#头部条件}

Эти строки несут условия по заголовкам после шаблона URL и перед действием:

- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`
- HTTP-скрипты

Соответствующая форма в `url-rewrite` — `url-and-header`.

### <span class="concord-new-field">request-head</span> {#request-head}

Могут нести правила запроса и ответа; проверяется по тексту заголовков запроса.

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

### <span class="concord-new-field">response-head</span> {#response-head}

Могут нести правила ответа; проверяется по тексту заголовков ответа.

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

### <span class="concord-new-field">Оба условия вместе</span> {#both-head-conditions}

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Оба условия могут появляться вместе, и строка выполняется, когда совпадают оба. Каждый вид появляется не более одного раза, имена условий нечувствительны к регистру.

Пример добавляет `X-Seen: yes` к ответу, когда запрос несёт `X-App-Version: 2.x`, а статус ответа — 200.

### <span class="concord-new-field">Текст заголовков</span> {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

Условия по заголовкам проверяются по тексту формы выше. Первая строка — строка запроса или строка статуса, каждая следующая строка — один `Name: value`, строки оканчиваются CRLF, а пустая строка завершает текст.

#### <span class="concord-new-field">Строка запроса</span> {#head-text-request-line}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
```

Строка запроса содержит только метод, путь и версию, без хоста. Хост находится в строке `Host:` сразу после неё.

#### <span class="concord-new-field">Строка статуса</span> {#head-text-status-line}

```text
HTTP/1.1 404 Not Found
```

Первая строка текста заголовков ответа — строка статуса.

#### <span class="concord-new-field">Форма имён заголовков</span> {#head-text-header-names}

```text
Content-Type: application/json
```

Имена заголовков в этом тексте имеют форму с заглавной буквы, например `Content-Type`.

### <span class="concord-new-field">Момент проверки</span> {#head-condition-timing}

В пределах этапа условия по заголовкам каждой строки проверяются по заголовкам в начале этапа. Перезаписи, выполненные раньше в этапе, не меняют заголовки, по которым проверяются последующие строки.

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

### <span class="concord-new-field">Область замены</span> {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

URL замены заменяет только совпавшую часть, несовпавший текст до и после сохраняется. Могут использоваться ссылки на группы захвата.

### <span class="concord-new-field">Действия с URL замены</span> {#url-rewrite-with-replacement}

- `header`
- `302`
- `307`

Действия выше несут URL замены. URL замены обязателен и не равен `_`.

### <span class="concord-new-field">Действия отклонения</span> {#url-rewrite-reject-actions}

```text
^https://tracker\.example\.com/ _ reject
```

Действия отклонения не несут URL замены.

### <span class="concord-new-field">После header</span> {#after-header-action}

После перезаписи `header` совпадение Map Local проверяется по новому URL. `url-rewrite` повторно не выполняется.

### <span class="concord-new-field">После отклонения или перенаправления</span> {#after-reject-or-redirect}

Отклонения и перенаправления отвечают напрямую. Map Local и последующие этапы больше не выполняются.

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

Две строки ниже добавляют `X-Client: concord` к запросу и удаляют `X-Powered-By` из ответа:

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

### <span class="concord-new-field">Префикс направления</span> {#header-rewrite-direction}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

Префикс направления по умолчанию — `http-request`. Префиксы и имена действий нечувствительны к регистру.

### <span class="concord-new-field">Порядок выполнения</span> {#header-rewrite-order}

Все совпавшие строки выполняются в порядке списка. Последующие строки видят заголовки такими, какими их изменили предыдущие.

### <span class="concord-new-field">Значение берёт остаток строки</span> {#header-rewrite-value-to-end}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

Значение в `header-add` и `header-replace` берёт весь оставшийся текст до конца строки и может содержать пробелы.

### <span class="concord-new-field">Замена по регулярному выражению</span> {#header-rewrite-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

Замена по регулярному выражению может ссылаться на группы захвата. Когда целевой заголовок `header-replace-regex` отсутствует или не совпадает, заголовки не меняются.

### <span class="concord-new-field">Регистр имён заголовков</span> {#header-rewrite-name-case}

Действия с заголовками ищут заголовки по имени без учёта регистра.

### <span class="concord-new-field">Замена всех заголовков</span> {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

После замены всех заголовков метод и путь запроса и код статуса ответа могут отличаться от исходных, а путь начинается с `/`. Целевой хост остаётся исходным хостом.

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

Строка ниже устанавливает `vip` в `true` и `level` в `9` в JSON ответа:

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

### <span class="concord-new-field">Префикс направления</span> {#body-rewrite-direction}

Префикс направления обязателен.

### <span class="concord-new-field">Порядок выполнения</span> {#body-rewrite-order}

Все совпавшие строки выполняются в порядке списка. Последующие строки видят тело таким, каким его изменили предыдущие.

### <span class="concord-new-field">Сжатые тела</span> {#body-rewrite-compressed}

Сжатые тела участвуют в проверке совпадения и перезаписи как декодированный текст. Переписанное тело — текст UTF-8 без `Content-Encoding`.

### <span class="concord-new-field">Форма с регулярными выражениями</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

#### <span class="concord-new-field">Пары</span> {#body-regex-pairs}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
```

Шаблоны тела и замены идут парами, пар может быть несколько. Пары выполняются по порядку, и последующая пара видит результат предыдущей.

#### <span class="concord-new-field">^ и $</span> {#body-regex-line-anchors}

`^` и `$` совпадают с началом и концом каждой строки.

#### <span class="concord-new-field">. и (?s)</span> {#body-regex-dot}

`.` не пересекает строки. `(?s)` заставляет её пересекать строки.

#### <span class="concord-new-field">Все совпадения</span> {#body-regex-all-matches}

Все совпадения в теле заменяются. Замены могут ссылаться на группы захвата.

#### <span class="concord-new-field">Шаблоны и замены с пробелами</span> {#body-regex-quoting}

Шаблоны или замены, содержащие пробелы, заключаются в двойные кавычки.

### <span class="concord-new-field">Форма jq</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

#### <span class="concord-new-field">Выражение берёт остаток строки</span> {#body-jq-expression}

Выражение jq берёт весь оставшийся текст до конца строки и может содержать пробелы и кавычки. Когда оно целиком заключено в пару кавычек, кавычки снимаются.

#### <span class="concord-new-field">Одно значение JSON</span> {#body-jq-single-value}

Тело — одно значение JSON. Первое значение, которое даёт выражение, становится новым телом.

#### <span class="concord-new-field">empty</span> {#body-jq-empty}

```text
http-response-jq ^https://api\.example\.com/ empty
```

Когда выражение не даёт вывода, как `empty`, тело остаётся прежним.

#### <span class="concord-new-field">Глубина вложенности и предел времени</span> {#body-jq-limits}

Вложенность JSON тела ограничена 128 уровнями. Весь этап имеет предел времени 5 секунд.

## <span class="concord-new-field">map-local</span> {#map-local}

Следующая строка возвращает интерфейсу конфигурации фиксированный JSON:

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Выполняется только первая совпавшая строка, запрос наверх не отправляется.

```text
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

### <span class="concord-new-field">Форма параметра</span> {#map-local-parameter-form}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Параметр имеет форму вида `data-type=json`. Параметры могут идти в любом порядке, имена параметров нечувствительны к регистру.

### <span class="concord-new-field">Один параметр несколько раз</span> {#map-local-duplicate-parameter}

Если один и тот же параметр появляется несколько раз, действует последний из них.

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

`Content-Type` по умолчанию, определяемый по расширению для `file`, покрывает эти расширения:

- `avif`
- `css`
- `gif`
- `htm`, `html`
- `jpeg`, `jpg`
- `js`, `mjs`
- `json`
- `pdf`
- `png`
- `svg`
- `wasm`
- `webp`
- `xml`
- `txt`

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

### <span class="concord-new-field">Параметры</span> {#request-body-mock-parameters}

Параметры те же, что у [`map-local`](#map-local). Набор параметров не включает `status-code`.

### <span class="concord-new-field">Первое совпадение</span> {#request-body-mock-first-match}

Выполняется только первая совпавшая строка. Её данные отправляются наверх как тело запроса, в том числе для запросов, у которых тела изначально не было.

### <span class="concord-new-field">Заголовки запроса, отправляемого наверх</span> {#request-body-mock-upstream-headers}

Заголовки, заданные `header`, заменяют исходные заголовки запроса с тем же именем. Когда `Content-Type` не задан, запрос несёт значение по умолчанию для `data-type`.

#### <span class="concord-new-field">Заголовки, которых больше нет</span> {#request-body-mock-removed-headers}

- `Content-Encoding`
- `Transfer-Encoding`
- `Trailer`

Заголовков выше больше нет. Длина соответствует новому телу.

### <span class="concord-new-field">Последующие этапы</span> {#request-body-mock-later-stages}

Перезапись тела запроса и скрипты запроса после неё видят заменённое тело.
