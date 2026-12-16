# <span class="concord-new-title">Перезапись (устаревший синтаксис)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite-legacy}

Порядок устаревшей строки — регулярное выражение URL, действие,
значения; поля разделяются пробелами или табуляцией:

```text
<регулярное выражение URL> [-|_] <действие> <значения…>
```

Содержимое в двойных кавычках — одно поле; `\"` в нём — буквальная
кавычка. Одинарные кавычки в начале поля или после `=` обрамляют
содержимое; в остальных местах одинарная кавычка — обычный символ.

`-` или `_` между регулярным выражением и действием — необязательный
разделитель. Имена действий не чувствительны к регистру.

## <span class="concord-new-field">Действия отказа</span>

Действия отказа значений не принимают; совпадение сразу получает ответ, и
ничего не отправляется вверх по цепочке:

| Действие | Ответ |
|---|---|
| `reject`, `reject-drop`, `reject-no-drop` | Запрос отклоняется |
| `reject-200` | 200 с пустым телом |
| `reject-img`, `reject-tinygif` | GIF 1×1 |
| `reject-dict` | `{}` |
| `reject-array` | `[]` |
| `reject-video` | 200 с пустым телом `video/mp4` |

### <span class="concord-new-title">Отклонение запроса (reject)</span> {#reject}

```text
^https://ads\.example\.com/ reject
```

`reject` значений не принимает. Когда URL совпадает с регулярным
выражением, запрос отклоняется, ничего не отправляется вверх по
цепочке и тела HTTP-ответа нет.

### <span class="concord-new-title">Отклонение запроса (reject-drop)</span> {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

`reject-drop` значений не принимает и отвечает как `reject`:
запрос отклоняется, ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">Отклонение запроса (reject-no-drop)</span> {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

`reject-no-drop` значений не принимает и отвечает как `reject`:
запрос отклоняется, ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">Ответ 200 с пустым телом (reject-200)</span> {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

`reject-200` значений не принимает. Совпадение получает ответ 200 с
пустым телом; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">Ответ с GIF 1×1 (reject-img)</span> {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

`reject-img` значений не принимает. Совпадение получает ответ GIF
1×1; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">Ответ с GIF 1×1 (reject-tinygif)</span> {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

`reject-tinygif` значений не принимает и отвечает как `reject-img`:
GIF 1×1, ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">Ответ с пустым объектом (reject-dict)</span> {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

`reject-dict` значений не принимает. Совпадение получает ответ
`{}`; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">Ответ с пустым массивом (reject-array)</span> {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

`reject-array` значений не принимает. Совпадение получает ответ
`[]`; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">Ответ с пустым видео (reject-video)</span> {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

`reject-video` значений не принимает. Совпадение получает ответ
200, пустое тело и тип содержимого `video/mp4`; ничего не
отправляется вверх по цепочке.

## <span class="concord-new-field">Перезапись URL</span>

`302` и `307` перенаправляют на цель с этим кодом состояния, `header`
переписывает URL запроса и отправляет дальше, а `url` имеет форму и
действие формы `url` в разделе
[Строки перезаписи](../../rewrite.md#url-rewrite). Действие может
также следовать за целью, как в
`<регулярное выражение> <цель> 302`, смысл тот же; строка остаётся
тремя полями: регулярное выражение, цель, действие. Только цель, без
действия, действует так же, как `header`.

`$1` и подобное в строке цели — захватывающие группы регулярного
выражения URL.

### <span class="concord-new-title">Перенаправление (302)</span> {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
```

За `302` следует цель перенаправления. Совпадение получает ответ
302, `Location` — строка цели с раскрытыми в ней захватывающими
группами; запрос не отправляется вверх по цепочке по исходному URL.
С действием после цели строка имеет вид
`<регулярное выражение> <цель> 302`, смысл тот же.

### <span class="concord-new-title">Перенаправление (307)</span> {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

За `307` следует цель перенаправления, смысл как у `302`, код
состояния 307. С действием после цели строка имеет вид
`<регулярное выражение> <цель> 307`.

### <span class="concord-new-title">Перезапись URL запроса (header)</span> {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
```

За `header` следует переписанный URL запроса. При совпадении URL
запроса становится строкой цели с раскрытыми в ней захватывающими
группами, и запрос отправляется дальше по новому URL. Только цель
без действия даёт то же действие; с действием после цели строка
имеет вид `<регулярное выражение> <цель> header`.

### <span class="concord-new-title">Форма перезаписи URL (url)</span> {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

За `url` следуют действие и заменяющий URL, в форме и с действием
формы `url` в разделе [Строки перезаписи](../../rewrite.md#url-rewrite);
вся строка читается в этой форме.

## <span class="concord-new-field">Действия с заголовками</span>

Действия с заголовками — `header-add`, `header-del`, `header-replace` и
`header-replace-regex`. Они могут нести префикс `request-`/`response-`;
без него действуют на заголовки запроса. Одна строка может содержать
несколько групп, каждая действует на ту же голову сообщения в порядке
записи:

| Действие | Каждая группа | Смысл |
|---|---|---|
| `header-add` | `<имя> <значение>` | Добавить заголовок |
| `header-replace` | `<имя> <значение>` | Заменить значение заголовка |
| `header-del` | `<имя>` | Удалить заголовок |
| `header-replace-regex` | `<имя> <регулярное выражение> <замена>` | Замена по регулярному выражению внутри значения заголовка |

### <span class="concord-new-title">Добавление заголовков (header-add)</span> {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

Каждая группа `header-add` — `<имя> <значение>`, одна строка может
содержать несколько групп. При совпадении эти заголовки добавляются
в голову сообщения; префикс `request-` действует на заголовки
запроса, `response-` — на заголовки ответа, без префикса — на
заголовки запроса. Когда заголовок с тем же именем уже существует,
новое значение стоит рядом со старым.

### <span class="concord-new-title">Замена значений заголовков (header-replace)</span> {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

Каждая группа `header-replace` — `<имя> <значение>`, одна строка
может содержать несколько групп. При совпадении значение названного
заголовка заменяется данным значением. Префикс определяет заголовки
запроса или ответа; без префикса — заголовки запроса.

### <span class="concord-new-title">Удаление заголовков (header-del)</span> {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

Каждая группа `header-del` — одно `<имя>`, одна строка может
содержать несколько имён. При совпадении эти заголовки удаляются.
Префикс определяет заголовки запроса или ответа; без префикса —
заголовки запроса.

### <span class="concord-new-title">Замена значений заголовков по регулярному выражению (header-replace-regex)</span> {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

Каждая группа `header-replace-regex` —
`<имя> <регулярное выражение> <замена>`, одна строка может содержать
несколько групп. При совпадении значение названного заголовка
заменяется по регулярному выражению, `$1` и подобное в замене —
захватывающие группы этого регулярного выражения. Префикс определяет
заголовки запроса или ответа; без префикса — заголовки запроса.

## <span class="concord-new-field">Действия с телом</span>

Действия с телом могут нести префикс `request-`/`response-`; без него
действуют на тело запроса. Несколько пар или путей в одной строке
действуют на то же тело в порядке записи:

| Действие | Форма | Смысл |
|---|---|---|
| `body-replace-regex` | `<регулярное выражение> <замена> …` | Парами; допустимо несколько пар |
| `body-json-jq` | `<выражение jq>` | Выражение — оставшийся текст до конца строки; парные кавычки вокруг него не входят в выражение |
| `body-json-add` | `<путь ключа> <значение> …` | Парами; записывает, даже если пути нет |
| `body-json-replace` | `<путь ключа> <значение> …` | Парами; не записывает, если пути нет или он `null` |
| `body-json-del` | `<путь ключа> …` | Удаляет эти пути |

Пути ключей разделяются точками, `[n]` — элемент массива, допустим
префикс `$`, как в `data.ads[0]` или `$.data.ads`. Значение — значение
JSON (число, булево, `null`, объект, массив или строка в кавычках);
текст, не являющийся JSON, — строковое значение. В строке `\x20`
обозначает пробел.

### <span class="concord-new-title">Замена тела по регулярному выражению (body-replace-regex)</span> {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

`body-replace-regex` записывается парами
`<регулярное выражение> <замена>`, допустимо несколько пар. При
совпадении каждая пара по очереди заменяет по регулярному выражению
внутри тела, `$1` и подобное в замене — захватывающие группы этой
пары. Префикс определяет тело запроса или ответа; без префикса —
тело запроса.

### <span class="concord-new-title">Преобразование JSON-тела через jq (body-json-jq)</span> {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

За `body-json-jq` следует выражение jq, занимающее оставшийся текст
от после действия до конца строки, включая пробелы; парные одинарные
или двойные кавычки вокруг него не входят в выражение. При
совпадении выражение преобразует тело JSON. Префикс определяет тело
запроса или ответа; без префикса — тело запроса.

### <span class="concord-new-title">Запись по путям ключей JSON (body-json-add)</span> {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

`body-json-add` записывается парами `<путь ключа> <значение>`,
допустимо несколько пар. При совпадении значения записываются по
путям ключей, даже где пути нет, и существующее значение
перезаписывается новым. Значение — значение JSON; текст, не
являющийся JSON, — строковое значение. Префикс определяет тело
запроса или ответа.

### <span class="concord-new-title">Замена существующих путей ключей JSON (body-json-replace)</span> {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

`body-json-replace` записывается парами `<путь ключа> <значение>`,
допустимо несколько пар. При совпадении значения записываются по
путям ключей; где пути нет или его текущее значение `null`, эта пара
не записывает, остальные продолжаются как обычно. Значение —
значение JSON; текст, не являющийся JSON, — строковое значение.
Префикс определяет тело запроса или ответа.

### <span class="concord-new-title">Удаление путей ключей JSON (body-json-del)</span> {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

`body-json-del` принимает один или несколько путей ключей. При
совпадении эти пути удаляются. Префикс определяет тело запроса или
ответа; без префикса — тело запроса.

## <span class="concord-new-field">Подмена тела</span>

`mock-request-body` отправляет данные вверх как тело запроса;
`mock-response-body` отвечает данными напрямую. После действия
следуют параметры `key=value`; имена параметров не чувствительны к
регистру, повтор параметра берёт последнее значение:

| Параметр | Значения | По умолчанию |
|---|---|---|
| `data-type` | Тип содержимого тела | `text` |
| `data` | Данные тела | Пусто |
| `data-path` | Путь к файлу | Нет |
| `mock-data-is-base64` | `true` | Нет |
| `status-code` | 200–599 | 200 |

### <span class="concord-new-title">Подмена тела запроса (mock-request-body)</span> {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

За `mock-request-body` следуют параметры `key=value`. При
совпадении тело, заданное параметрами, отправляется вверх как тело
запроса, его тип содержимого определяется `data-type`.
`status-code` в подмене запроса не участвует.

### <span class="concord-new-title">Подмена тела ответа (mock-response-body)</span> {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

За `mock-response-body` следуют параметры `key=value`. При
совпадении тело, заданное параметрами, является ответом напрямую и
ничего не отправляется вверх; код состояния определяется
`status-code`, тип содержимого — `data-type`.

### <span class="concord-new-title">Тип содержимого тела (data-type)</span> {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` — тип содержимого тела, без учёта регистра, по
умолчанию `text`. Допустимые значения — `json`, `text`,
`text/event-stream`, `css`, `html`, `javascript`, `plain`, `png`,
`gif`, `jpeg`, `tiff`, `svg`, `mp4` и `form-data`, каждое
соответствует `Content-Type`, например `json` —
`application/json`, а `text` и `plain` —
`text/plain; charset=utf-8`.

### <span class="concord-new-title">Данные тела (data)</span> {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
```

`data` — данные тела, по умолчанию пусто. Данные с пробелами
записываются со всем полем в двойных кавычках, как в
`data="hello world"`. Когда задан `data-path`, тело — содержимое
файла, и `data` не участвует.

### <span class="concord-new-title">Путь к файлу тела (data-path)</span> {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

`data-path` — путь к файлу, по умолчанию нет. Когда задан, тело —
содержимое этого файла, перед `data`. Вместе с
`mock-data-is-base64=true` содержимое файла — тело, закодированное
в base64.

### <span class="concord-new-title">Данные в кодировке base64 (mock-data-is-base64)</span> {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

При `mock-data-is-base64`, равном `true`, `data` (или содержимое
файла `data-path`) — тело, закодированное в base64, и декодированная
форма — настоящее тело; любое другое значение соответствует «нет».
Без него — нет.

### <span class="concord-new-title">Код состояния ответа (status-code)</span> {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` — код состояния ответа `mock-response-body`, 200–599,
по умолчанию 200. В `mock-request-body` параметр не участвует.
