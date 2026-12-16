# <span class="concord-new-title">Перезаписи</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

Перезапись меняет запрос или ответ, чей URL совпал. Две формы строк:

```text
<регулярное выражение URL> url <тип> …
<регулярное выражение URL> <регулярное выражение заголовков запроса> url-and-header <тип> …
```

### <span class="concord-new-title">Регистр типов</span> {#type-case}

Типы не зависят от регистра.

### <span class="concord-new-title">Регулярное выражение URL</span> {#url-regex}

Регулярное выражение URL не содержит пробелов. Оно совпадает, когда совпадает с любой частью полного URL.

### <span class="concord-new-title">Регистр выражений</span> {#regex-case}

Выражения по умолчанию учитывают регистр. `(?i)` делает выражение независимым от регистра.

### <span class="concord-new-title">Куда попадают типы</span> {#rewrite-targets}

Типы попадают в:

- `mitm.url-rewrite`
- `mitm.header-rewrite`
- `mitm.body-rewrite`
- `mitm.map-local`
- `mitm.script`

### <span class="concord-new-title">Порядок обработки запроса</span> {#request-order}

```text
перезапись заголовков запроса
перезапись URL и Map Local
перезапись тела запроса
скрипты запроса
```

Порядок обработки — как у собственных строк профиля. Запрос проходит стадии выше по порядку.

### <span class="concord-new-title">Порядок обработки ответа</span> {#response-order}

```text
перезапись заголовков ответа
перезапись тела ответа
скрипты ответа
```

Ответ проходит стадии выше по порядку.

### <span class="concord-new-title">Выполняется только первая</span> {#first-only}

`url-rewrite` и `map-local` выполняют только первую совпавшую строку.

### <span class="concord-new-title">Выполняются все</span> {#all-run}

`header-rewrite` и `body-rewrite` выполняют все совпавшие строки в порядке списка. Поздние строки видят то, что изменили ранние.

## <span class="concord-new-title">`url`</span> {#url}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Позиция</span> {#url-position}

Значение — буквальный `url` после регулярного выражения URL. За ним тип и параметры этого типа.

### <span class="concord-new-title">Если опущено</span> {#url-omitted}

Формы по умолчанию нет. С условием на заголовки запроса форма — `url-and-header`.

### <span class="concord-new-title">Совпадение</span> {#url-matching}

Строка оценивается только по регулярному выражению URL.

### <span class="concord-new-title">Что определяет тип</span> {#url-type}

Тип после `url` определяет, в какой список попадает строка и на какой стадии выполняется. См. разделы типов.

## <span class="concord-new-title">`url-and-header`</span> {#url-and-header}

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### <span class="concord-new-title">Позиция</span> {#url-and-header-position}

Значение — буквальный `url-and-header` после регулярного выражения URL и выражения заголовков запроса. За ним тип и параметры этого типа.

### <span class="concord-new-title">Выражение заголовков запроса</span> {#url-and-header-regex}

Выражение заголовков может содержать пробелы. Это весь текст между выражением URL и `url-and-header`.

### <span class="concord-new-title">Если опущено</span> {#url-and-header-omitted}

При оценке только по URL форма — `url`.

### <span class="concord-new-title">Совпадение</span> {#url-and-header-matching}

Строка выполняется, только когда совпадают и URL, и текст заголовков запроса.

### <span class="concord-new-title">Текст заголовков запроса</span> {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

В тексте заголовков первая строка — строка запроса, каждая следующая — один `имя: значение`. Строки заканчиваются CRLF, а завершает текст пустая строка.

### <span class="concord-new-title">Строка запроса</span> {#url-and-header-request-line}

Строка запроса содержит только метод, путь и версию. Хост стоит в строке `Host:` сразу после неё.

### <span class="concord-new-title">Типы, к которым применимо</span> {#url-and-header-types}

Это условие может нести любой тип, включая типы ответа и скриптовые. Оно всегда оценивается по заголовкам запроса.

### <span class="concord-new-title">Оценка внутри стадии</span> {#url-and-header-stage}

Внутри одной стадии условие на заголовки каждой строки оценивается по заголовкам начала этой стадии.

## <span class="concord-new-title">`reject`</span> {#reject}

```text
^https://ads\.example\.com/ url reject
```

### <span class="concord-new-title">Параметры</span> {#reject-params}

Без параметров. У части типа нет умолчания; она обязательна.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#reject-response}

При совпадении отвечает напрямую пустым ответом 404. Не идёт вверх по цепочке.

### <span class="concord-new-title">Поздние стадии</span> {#reject-later}

Map Local и поздние стадии не выполняются.

### <span class="concord-new-title">Первое совпадение</span> {#reject-first}

`url-rewrite` выполняет только первую совпавшую строку.

## <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### <span class="concord-new-title">Параметры</span> {#reject-200-params}

Без параметров. У части типа нет умолчания; она обязательна.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-200-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#reject-200-response}

При совпадении отвечает напрямую пустым ответом 200 и не идёт вверх по цепочке. В остальном — как `reject`.

## <span class="concord-new-title">`reject-img`</span> {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### <span class="concord-new-title">Параметры</span> {#reject-img-params}

Без параметров. У части типа нет умолчания; она обязательна.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-img-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#reject-img-response}

При совпадении отвечает 200 с GIF 1×1, `Content-Type: image/gif`. Не идёт вверх по цепочке; в остальном — как `reject`.

## <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Параметры</span> {#reject-dict-params}

Без параметров. У части типа нет умолчания; она обязательна.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-dict-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#reject-dict-response}

При совпадении отвечает 200 с `{}`, `Content-Type: application/json`. Не идёт вверх по цепочке; в остальном — как `reject`.

## <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### <span class="concord-new-title">Параметры</span> {#reject-array-params}

Без параметров. У части типа нет умолчания; она обязательна.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-array-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#reject-array-response}

При совпадении отвечает 200 с `[]`, `Content-Type: application/json`. Не идёт вверх по цепочке; в остальном — как `reject`.

## <span class="concord-new-title">`302`</span> {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### <span class="concord-new-title">Цель</span> {#302-target-value}

Значение — одна цель без пробелов. Цель обязательна; цели по умолчанию нет.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#302-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#302-response}

При совпадении отвечает 302 с пустым телом.

### <span class="concord-new-title">`Location`</span> {#302-location}

`Location` — результат замены целью той части URL, с которой совпало выражение. Несовпавшие части до и после сохраняются.

### <span class="concord-new-title">Группы захвата</span> {#302-capture}

Цель может ссылаться на группы захвата, как `$1` выше.

### <span class="concord-new-title">Поздние стадии</span> {#302-later}

Запрос не идёт вверх по цепочке. Map Local и поздние стадии не выполняются.

## <span class="concord-new-title">`307`</span> {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### <span class="concord-new-title">Цель</span> {#307-target-value}

Значение — одна цель без пробелов. Цель обязательна; цели по умолчанию нет.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#307-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#307-response}

При совпадении отвечает 307. В остальном — как `302`.

## <span class="concord-new-title">`request-header`</span> {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### <span class="concord-new-title">Форма</span> {#request-header-form}

Значение — `<выражение> request-header <замена>`. Тип повторяется между выражением и заменой.

### <span class="concord-new-title">Пробелы</span> {#request-header-spaces}

Оба могут содержать пробелы. Выражение — текст перед первым разделителем `request-header `.

### <span class="concord-new-title">Если опущено</span> {#request-header-omitted}

Выражение обязательно. Замена может быть пустой, и тогда совпавший текст удаляется.

### <span class="concord-new-title">Направление запроса `mitm.header-rewrite`</span> {#request-header-target}

Попадает в направление запроса `mitm.header-rewrite`. Выполняется на стадии перезаписи заголовков запроса, до перезаписи URL.

### <span class="concord-new-title">Область замены</span> {#request-header-scope}

Выражение делает замену по всему тексту заголовков запроса, строка запроса и все заголовки. Заменяются все совпадения, а замена может ссылаться на группы захвата.

### <span class="concord-new-title">Что может меняться</span> {#request-header-changes}

Так могут меняться метод, путь и заголовки. Целевой хост остаётся исходным.

### <span class="concord-new-title">Порядок выполнения</span> {#request-header-order}

Все совпавшие строки выполняются в порядке списка. Поздние видят заголовки, изменённые ранними.

## <span class="concord-new-title">`response-header`</span> {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### <span class="concord-new-title">Форма</span> {#response-header-form}

Значение — `<выражение> response-header <замена>`. Тип повторяется между выражением и заменой.

### <span class="concord-new-title">Пробелы</span> {#response-header-spaces}

Оба могут содержать пробелы.

### <span class="concord-new-title">Если опущено</span> {#response-header-omitted}

Выражение обязательно. Замена может быть пустой, и тогда совпавший текст удаляется.

### <span class="concord-new-title">Направление ответа `mitm.header-rewrite`</span> {#response-header-target}

Попадает в направление ответа `mitm.header-rewrite`. Выполняется на стадии перезаписи заголовков ответа, до перезаписи тела ответа.

### <span class="concord-new-title">Область замены</span> {#response-header-scope}

Выражение делает замену по всему тексту заголовков ответа, строка статуса и все заголовки. Заменяются все совпадения, а замена может ссылаться на группы захвата.

### <span class="concord-new-title">Что может меняться</span> {#response-header-changes}

Так могут меняться код статуса и заголовки.

### <span class="concord-new-title">Порядок выполнения</span> {#response-header-order}

Все совпавшие строки выполняются в порядке списка.

## <span class="concord-new-title">`request-body`</span> {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### <span class="concord-new-title">Форма</span> {#request-body-form}

Значение — `<выражение> request-body <замена>`. Тип повторяется между выражением и заменой.

### <span class="concord-new-title">Пробелы</span> {#request-body-spaces}

Оба могут содержать пробелы.

### <span class="concord-new-title">Если опущено</span> {#request-body-omitted}

Выражение обязательно. Замена может быть пустой, и тогда совпавший текст удаляется.

### <span class="concord-new-title">Направление запроса `mitm.body-rewrite`</span> {#request-body-target}

Попадает в направление запроса `mitm.body-rewrite`. Выполняется на стадии перезаписи тела запроса.

### <span class="concord-new-title">Позиция стадии</span> {#request-body-stage}

Стоит после перезаписи URL и Map Local. Стоит до скриптов запроса.

### <span class="concord-new-title">Область замены</span> {#request-body-scope}

Выражение делает замену по телу запроса. Заменяются все совпадения, а замена может ссылаться на группы захвата.

### <span class="concord-new-title">`^`, `$` и `.`</span> {#request-body-anchors}

`^` и `$` совпадают с началами и концами строк. `.` не переходит через строки.

### <span class="concord-new-title">Сжатое тело</span> {#request-body-compressed}

Сжатое тело участвует в декодированном виде. Переписанное тело — текст UTF-8 без `Content-Encoding`.

### <span class="concord-new-title">Порядок выполнения</span> {#request-body-order}

Все совпавшие строки выполняются в порядке списка. Поздние видят тело, изменённое ранними.

## <span class="concord-new-title">`response-body`</span> {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### <span class="concord-new-title">Форма</span> {#response-body-form}

Значение — `<выражение> response-body <замена>`. Тип повторяется между выражением и заменой.

### <span class="concord-new-title">Пробелы</span> {#response-body-spaces}

Оба могут содержать пробелы.

### <span class="concord-new-title">Если опущено</span> {#response-body-omitted}

Выражение обязательно. Замена может быть пустой, и тогда совпавший текст удаляется.

### <span class="concord-new-title">Направление ответа `mitm.body-rewrite`</span> {#response-body-target}

Попадает в направление ответа `mitm.body-rewrite`. Выполняется на стадии перезаписи тела ответа.

### <span class="concord-new-title">Позиция стадии</span> {#response-body-stage}

Стоит после перезаписи заголовков ответа. Стоит до скриптов ответа.

### <span class="concord-new-title">Область замены</span> {#response-body-scope}

Выражение делает замену по телу ответа. В остальном — как `request-body`.

## <span class="concord-new-title">`jsonjq-request-body`</span> {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### <span class="concord-new-title">Выражение jq</span> {#jsonjq-request-body-expr}

Значение — одно выражение jq, весь текст после типа, может содержать пробелы. Когда всё выражение обёрнуто в пару одинарных или двойных кавычек, кавычки снимаются.

### <span class="concord-new-title">Если опущено</span> {#jsonjq-request-body-omitted}

Выражение обязательно. Выражения по умолчанию нет.

### <span class="concord-new-title">Форма jq направления запроса `mitm.body-rewrite`</span> {#jsonjq-request-body-target}

Попадает в форму jq направления запроса `mitm.body-rewrite`. Выполняется на стадии перезаписи тела запроса.

### <span class="concord-new-title">Тело</span> {#jsonjq-request-body-body}

Тело запроса — одно значение JSON. Первое значение, выданное выражением, становится новым телом.

### <span class="concord-new-title">Без вывода</span> {#jsonjq-request-body-no-output}

Без вывода тело остаётся как было.

### <span class="concord-new-title">Порядок выполнения</span> {#jsonjq-request-body-order}

Все совпавшие строки выполняются в порядке списка.

## <span class="concord-new-title">`jsonjq-response-body`</span> {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### <span class="concord-new-title">Выражение jq</span> {#jsonjq-response-body-expr}

Значение — одно выражение jq, весь текст после типа, может содержать пробелы. Когда всё выражение обёрнуто в пару одинарных или двойных кавычек, кавычки снимаются.

### <span class="concord-new-title">Если опущено</span> {#jsonjq-response-body-omitted}

Выражение обязательно. Выражения по умолчанию нет.

### <span class="concord-new-title">Форма jq направления ответа `mitm.body-rewrite`</span> {#jsonjq-response-body-target}

Попадает в форму jq направления ответа `mitm.body-rewrite`. Выполняется на стадии перезаписи тела ответа.

### <span class="concord-new-title">Тело</span> {#jsonjq-response-body-body}

Тело ответа — одно значение JSON. Первое значение, выданное выражением, становится новым телом.

### <span class="concord-new-title">Без вывода</span> {#jsonjq-response-body-no-output}

Без вывода тело остаётся как было.

### <span class="concord-new-title">Порядок выполнения</span> {#jsonjq-response-body-order}

Все совпавшие строки выполняются в порядке списка.

## <span class="concord-new-title">`echo-response`</span> {#echo-response}

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### <span class="concord-new-title">Форма</span> {#echo-response-form}

Значение — `<Content-Type>[\r\n<имя>: <значение>…] echo-response <файл>`. Тип повторяется между заголовками ответа и файлом.

### <span class="concord-new-title">Первый сегмент заголовков</span> {#echo-response-first}

Первый сегмент заголовков — Content-Type.

### <span class="concord-new-title">Следующие сегменты заголовков</span> {#echo-response-rest}

Каждый следующий сегмент, отделённый буквальным `\r\n`, — `<имя>: <значение>`. Имя может встречаться в нескольких сегментах, все сохраняются в ответе.

### <span class="concord-new-title">Файл</span> {#echo-response-file}

Файл — относительный путь (вложение модуля) или URL.

### <span class="concord-new-title">Если опущено</span> {#echo-response-omitted}

Сегмент Content-Type и файл обязательны. Остальные заголовки ответа могут отсутствовать.

### <span class="concord-new-title">`mitm.map-local`</span> {#echo-response-target}

Попадает в `mitm.map-local`.

### <span class="concord-new-title">Ответ</span> {#echo-response-response}

При совпадении отвечает напрямую этим файлом как телом, статус 200. Запрос не идёт вверх по цепочке.

### <span class="concord-new-title">`Content-Type`</span> {#echo-response-content-type}

`Content-Type` ответа — значение, записанное в строке.

### <span class="concord-new-title">Первое совпадение</span> {#echo-response-first-match}

`map-local` выполняет только первую совпавшую строку.

## <span class="concord-new-field">Скриптовые перезаписи</span> {#rewrite-script}

### <span class="concord-new-title">Путь скрипта</span> {#rewrite-script-path}

Первое поле параметра скриптового типа — путь скрипта: удалённый URL или относительный путь (вложение модуля).

### <span class="concord-new-title">Имя скрипта</span> {#rewrite-script-name}

Имя скрипта — часть пути с именем файла. Всё после `?` или `#` в пути в имя не входит.

### <span class="concord-new-title">`mitm.script`</span> {#rewrite-script-target}

Скрипты попадают в `mitm.script`.

### <span class="concord-new-title">Внутри одной стадии</span> {#rewrite-script-stage}

Внутри одной стадии выполняется первая строка, у которой совпали и шаблон, и условие на заголовки. Остальные не выполняются.

### <span class="concord-new-title">`body` и `bodyBytes`</span> {#rewrite-script-body}

В скрипте `body` — строка, байты, когда не UTF-8. Рядом — `bodyBytes`.

### <span class="concord-new-title">Тайм-аут выполнения</span> {#rewrite-script-timeout}

Тайм-аут выполнения по умолчанию — 5 секунд.

## <span class="concord-new-title">`script-request-header`</span> {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-request-header-path}

Значение — путь скрипта, обязателен. Полное тело не ждёт.

### <span class="concord-new-title">Когда выполняется</span> {#script-request-header-when}

Выполняется до отправки запроса, когда пришли заголовки запроса. `$request.body` не появляется.

### <span class="concord-new-title">Результат `$done`</span> {#script-request-header-done}

Результат `$done` может изменить URL и заголовки запроса. Он может также ответить напрямую ответом или прервать запрос.

## <span class="concord-new-title">`script-request-body`</span> {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-request-body-path}

Значение — путь скрипта, обязателен. Ждёт полное тело запроса.

### <span class="concord-new-title">Когда выполняется</span> {#script-request-body-when}

Выполняется до отправки запроса. Полное тело запроса — в `$request.body`; при пустом теле свойство не появляется.

### <span class="concord-new-title">Результат `$done`</span> {#script-request-body-done}

Результат `$done` может изменить URL, заголовки и тело запроса. Он может также ответить напрямую ответом или прервать запрос.

## <span class="concord-new-title">`script-response-header`</span> {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-response-header-path}

Значение — путь скрипта, обязателен. Полное тело не ждёт.

### <span class="concord-new-title">Когда выполняется</span> {#script-response-header-when}

Выполняется после возврата ответа, когда пришли заголовки ответа. `$response.body` не появляется.

### <span class="concord-new-title">`$request` и `$response`</span> {#script-response-header-vars}

В скрипте есть и `$request`, и `$response`. `$request` — исходный запрос, без тела.

### <span class="concord-new-title">Результат `$done`</span> {#script-response-header-done}

Результат `$done` может изменить код статуса и заголовки ответа. Он может также прервать ответ.

## <span class="concord-new-title">`script-response-body`</span> {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-response-body-path}

Значение — путь скрипта, обязателен. Ждёт полное тело ответа.

### <span class="concord-new-title">Когда выполняется</span> {#script-response-body-when}

Выполняется после возврата ответа и до передачи клиенту. Полное тело ответа — в `$response.body`; при пустом теле свойство не появляется.

### <span class="concord-new-title">`$request` и `$response`</span> {#script-response-body-vars}

В скрипте есть и `$request`, и `$response`. `$request` — исходный запрос, без тела.

### <span class="concord-new-title">Результат `$done`</span> {#script-response-body-done}

Результат `$done` может изменить код статуса, заголовки и тело ответа. Он может также прервать ответ.

## <span class="concord-new-title">`script-echo-response`</span> {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-echo-response-path}

Значение — путь скрипта, обязателен. Полное тело не ждёт.

### <span class="concord-new-title">Когда выполняется</span> {#script-echo-response-when}

Выполняется на фазе запроса, когда пришли заголовки запроса, и скрипт порождает ответ. Запрос не идёт вверх по цепочке.

### <span class="concord-new-title">`$request.body`</span> {#script-echo-response-body}

`$request.body` не появляется.

## <span class="concord-new-title">`script-analyze-echo-response`</span> {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-analyze-echo-response-path}

Значение — путь скрипта, обязателен. Ждёт полное тело запроса.

### <span class="concord-new-title">Когда выполняется</span> {#script-analyze-echo-response-when}

Выполняется на фазе запроса, и скрипт порождает ответ. Запрос не идёт вверх по цепочке.

### <span class="concord-new-title">Отличие от `script-echo-response`</span> {#script-analyze-echo-response-diff}

Отличается ожиданием полного тела запроса. Тело находится в `$request.body`; при пустом теле свойство не появляется.
