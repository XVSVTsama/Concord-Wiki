# <span class="concord-new-title">Перезапись (устаревший синтаксис)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite-legacy}

```text
<регулярное выражение URL> [-|_] <действие> <значения…>
```

### <span class="concord-new-title">"hello world"</span> {#double-quotes}

```text
^https://api\.example\.com/config mock-response-body data="hello world"
```

### <span class="concord-new-title">'hello world'</span> {#single-quotes}

```text
^https://api\.example\.com/config mock-response-body data='hello world'
```

### <span class="concord-new-title">- / _</span> {#separator}

```text
^https://api\.example\.com/ - reject
^https://api\.example\.com/ _ REJECT
```

Имена действий не чувствительны к регистру.

## <span class="concord-new-field">Действия отказа</span>

Совпадение сразу получает ответ, и ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject</span> {#reject}

```text
^https://ads\.example\.com/ reject
```

Когда URL совпадает с регулярным выражением, запрос отклоняется, ничего не отправляется вверх по цепочке и тела HTTP-ответа нет.

### <span class="concord-new-title">reject-drop</span> {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

Отвечает как `reject`: запрос отклоняется, ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject-no-drop</span> {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

Отвечает как `reject`: запрос отклоняется, ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject-200</span> {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

Совпадение получает ответ 200 с пустым телом; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject-img</span> {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

Совпадение получает ответ GIF 1×1; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject-tinygif</span> {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

Отвечает как `reject-img`: GIF 1×1, ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

Совпадение получает ответ `{}`; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject-array</span> {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

Совпадение получает ответ `[]`; ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject-video</span> {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

Совпадение получает ответ 200, пустое тело и тип содержимого `video/mp4`; ничего не отправляется вверх по цепочке.

## <span class="concord-new-field">Перезапись URL</span>

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1 302</span> {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

`$1` и подобное в строке цели — захватывающие группы регулярного выражения URL.

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1</span> {#target-only}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
```

Только цель, с тем же действием, что `header`. `$1` и подобное в строке
цели — захватывающие группы регулярного выражения URL.

### <span class="concord-new-title">302</span> {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
```

Совпадение получает ответ 302, `Location` — строка цели с раскрытыми в ней захватывающими группами. Запрос не отправляется вверх по цепочке по исходному URL.

#### <span class="concord-new-title">Действие после цели</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

### <span class="concord-new-title">307</span> {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

Смысл как у `302`, код состояния 307.

### <span class="concord-new-title">header</span> {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
```

При совпадении URL запроса становится строкой цели с раскрытыми в ней захватывающими группами, и запрос отправляется дальше по новому URL.

#### <span class="concord-new-title">Действие после цели</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
```

Только цель без действия даёт то же действие.

### <span class="concord-new-title">url</span> {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

#### <span class="concord-new-title">Форма url</span>

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

Форма и действие — как у формы `url` в разделе [Строки перезаписи](../../url-rewrite.md#url-rewrite).

## <span class="concord-new-field">Действия с заголовками</span>

Каждая группа действует на ту же голову сообщения в порядке записи.

### <span class="concord-new-title">request-</span> {#request-prefix}

```text
^https://api\.example\.com/ request-header-add X-Env prod
```

Действие с префиксом `request-` действует на заголовки запроса.

### <span class="concord-new-title">response-</span> {#response-prefix}

```text
^https://api\.example\.com/ response-header-add X-Env prod
```

Действие с префиксом `response-` действует на заголовки ответа.

### <span class="concord-new-title">Без префикса</span> {#no-prefix}

```text
^https://api\.example\.com/ header-add X-Env prod
```

Действие без префикса действует на заголовки запроса.

### <span class="concord-new-title">header-add</span> {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

При совпадении эти заголовки добавляются в голову сообщения.

#### <span class="concord-new-title">Заголовок с тем же именем</span>

```text
^https://api\.example\.com/ header-add X-Env prod
```

Когда заголовок с тем же именем уже существует, новое значение стоит
рядом со старым.

### <span class="concord-new-title">header-replace</span> {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

При совпадении значение названного заголовка заменяется данным значением.

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-header-replace Server concord
^https://api\.example\.com/ response-header-replace Server concord
^https://api\.example\.com/ header-replace Server concord
```

### <span class="concord-new-title">header-del</span> {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

При совпадении эти заголовки удаляются.

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-header-del Server
^https://api\.example\.com/ response-header-del Server
^https://api\.example\.com/ header-del Server
```

### <span class="concord-new-title">header-replace-regex</span> {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

При совпадении значение названного заголовка заменяется по регулярному выражению, `$1` и подобное в замене — захватывающие группы этого регулярного выражения.

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-header-replace-regex Server nginx concord
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
^https://api\.example\.com/ header-replace-regex Server nginx concord
```

## <span class="concord-new-field">Действия с телом</span>

Несколько пар или путей действия с телом в одной строке действуют на то
же тело в порядке записи.

### <span class="concord-new-title">request-</span> {#request-body-prefix}

```text
^https://api\.example\.com/ request-body-json-del data.ads
```

### <span class="concord-new-title">response-</span> {#response-body-prefix}

```text
^https://api\.example\.com/ response-body-json-del data.ads
```

### <span class="concord-new-title">Без префикса</span> {#no-body-prefix}

```text
^https://api\.example\.com/ body-json-del data.ads
```

### <span class="concord-new-title">data.ads[0]</span> {#key-path}

```text
^https://api\.example\.com/ response-body-json-add data.ads[0] true $.data.level 3
```

#### <span class="concord-new-title">Значение</span>

```text
^https://api\.example\.com/ response-body-json-add data.level 3
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.note "text"
```

Значение — значение JSON:

- число
- булево
- `null`
- объект
- массив
- строка в кавычках

Текст не в формате JSON — строковое значение.

#### <span class="concord-new-title">\x20</span>

```text
^https://api\.example\.com/ response-body-json-add data.note hello\x20world
```

`\x20` в строке обозначает пробел.

### <span class="concord-new-title">body-replace-regex</span> {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

При совпадении каждая пара по очереди заменяет по регулярному выражению внутри тела, `$1` и подобное в замене — захватывающие группы этой пары.

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ body-replace-regex "ad":true "ad":false
```

### <span class="concord-new-title">body-json-jq</span> {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

#### <span class="concord-new-title">При совпадении</span>

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

При совпадении выражение преобразует тело JSON.

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-body-json-jq del(.data.ads)
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
^https://api\.example\.com/ body-json-jq del(.data.ads)
```

### <span class="concord-new-title">body-json-add</span> {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

При совпадении значения записываются по путям ключей, даже где пути нет, и существующее значение перезаписывается новым.

#### <span class="concord-new-title">Значение</span>

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ body-json-add data.vip true
```

### <span class="concord-new-title">body-json-replace</span> {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

При совпадении значения записываются по путям ключей. Где пути нет или его текущее значение `null`, эта пара не записывает, остальные продолжаются как обычно.

#### <span class="concord-new-title">Значение</span>

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-body-json-replace data.vip true
^https://api\.example\.com/ response-body-json-replace data.vip true
^https://api\.example\.com/ body-json-replace data.vip true
```

### <span class="concord-new-title">body-json-del</span> {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

При совпадении эти пути удаляются.

#### <span class="concord-new-title">Префикс</span>

```text
^https://api\.example\.com/ request-body-json-del data.ads
^https://api\.example\.com/ response-body-json-del data.ads
^https://api\.example\.com/ body-json-del data.ads
```

## <span class="concord-new-field">Подмена тела</span>

`mock-request-body` отправляет данные вверх как тело запроса; `mock-response-body` отвечает данными напрямую. Имена параметров не чувствительны к регистру, повтор параметра берёт последнее значение.

### <span class="concord-new-title">mock-request-body</span> {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

При совпадении тело, заданное параметрами, отправляется вверх как тело запроса, его тип содержимого определяется `data-type`.

#### <span class="concord-new-title">status-code</span>

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

`status-code` в подмене запроса не участвует.

### <span class="concord-new-title">mock-response-body</span> {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

При совпадении тело, заданное параметрами, является ответом напрямую и ничего не отправляется вверх; код состояния определяется `status-code`, тип содержимого — `data-type`.

### <span class="concord-new-title">data-type</span> {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` — тип содержимого тела, без учёта регистра, по умолчанию
`text`.

#### <span class="concord-new-title">Допустимые значения</span>

- `json`
- `text`
- `text/event-stream`
- `css`
- `html`
- `javascript`
- `plain`
- `png`
- `gif`
- `jpeg`
- `tiff`
- `svg`
- `mp4`
- `form-data`

Каждое соответствует `Content-Type`, например `json` —
`application/json`, а `text` и `plain` — `text/plain; charset=utf-8`.

### <span class="concord-new-title">data</span> {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
```

`data` — данные тела, по умолчанию пусто.

#### <span class="concord-new-title">С пробелами</span>

```text
^https://api\.example\.com/config mock-response-body data-type=text data="hello world"
```

#### <span class="concord-new-title">data-path</span>

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

Когда задан `data-path`, тело — содержимое файла, и `data` не участвует.

### <span class="concord-new-title">data-path</span> {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

`data-path` — путь к файлу, по умолчанию нет. Когда задан, тело —
содержимое этого файла, перед `data`.

#### <span class="concord-new-title">mock-data-is-base64=true</span>

```text
^https://api\.example\.com/logo mock-response-body data-type=png data-path=logo.txt mock-data-is-base64=true
```

Вместе с `mock-data-is-base64=true` содержимое файла — тело,
закодированное в base64.

### <span class="concord-new-title">mock-data-is-base64</span> {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

При `mock-data-is-base64`, равном `true`, `data` (или содержимое
файла `data-path`) — тело, закодированное в base64, и декодированная
форма — настоящее тело; любое другое значение соответствует «нет».
Без него — нет.

### <span class="concord-new-title">status-code</span> {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` — код состояния ответа `mock-response-body`, 200–599,
по умолчанию 200. В `mock-request-body` параметр не участвует.
