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

Имена действий не зависят от регистра.

## <span class="concord-new-field">Действия отказа</span>

При совпадении запрос сразу получает ответ и больше не отправляется выше.

### <span class="concord-new-title">reject</span> {#reject}

```text
^https://ads\.example\.com/ reject
```

Отклоняет запрос, также без создания тела ответа HTTP.

### <span class="concord-new-title">reject-drop</span> {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

Ответ — как у `reject`.

### <span class="concord-new-title">reject-no-drop</span> {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

Ответ — как у `reject`.

### <span class="concord-new-title">reject-200</span> {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

Отвечает кодом 200 и пустым телом.

### <span class="concord-new-title">reject-img</span> {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

Отвечает GIF 1×1.

### <span class="concord-new-title">reject-tinygif</span> {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

Ответ — как у `reject-img`.

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

Отвечает `{}`.

### <span class="concord-new-title">reject-array</span> {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

Отвечает `[]`.

### <span class="concord-new-title">reject-video</span> {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

Отвечает кодом 200, пустым телом и типом содержимого `video/mp4`.

## <span class="concord-new-field">Перезапись URL</span>

`$1` и подобные в целевой строке — группы захвата регулярного выражения URL.

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1 302</span> {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

Действие можно записывать после цели.

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1</span> {#target-only}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
```

При записанной только цели действие — как у `header`.

### <span class="concord-new-title">302</span> {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

При совпадении отвечает кодом 302, `Location` — целевая строка, а запрос не отправляется выше по исходному URL.

### <span class="concord-new-title">307</span> {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

Значение — как у `302`, с кодом состояния 307.

### <span class="concord-new-title">header</span> {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
^https://old\.example\.com/(.*) https://new.example.com/$1
```

При совпадении URL запроса становится целевой строкой, а запрос продолжается по новому URL; действие можно записывать после цели, а при записанной только цели без действия эффект тот же.

### <span class="concord-new-title">url</span> {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

Форма и действие — как у формы `url` в разделе [Строки перезаписи](../../url-rewrite.md#url-rewrite).

## <span class="concord-new-field">Действия с заголовками</span>

Префикс `request-` меняет заголовки запроса, префикс `response-` меняет заголовки ответа, а без префикса меняются заголовки запроса; каждая группа действует на одни и те же заголовки сообщения в порядке записи.

### <span class="concord-new-title">request-</span> {#request-prefix}

```text
^https://api\.example\.com/ request-header-add X-Env prod
```

### <span class="concord-new-title">response-</span> {#response-prefix}

```text
^https://api\.example\.com/ response-header-add X-Env prod
```

### <span class="concord-new-title">Без префикса</span> {#no-prefix}

```text
^https://api\.example\.com/ header-add X-Env prod
```

### <span class="concord-new-title">header-add</span> {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

При совпадении эти заголовки добавляются к заголовкам сообщения, а при уже существующем заголовке с тем же именем новое значение сосуществует со старым.

### <span class="concord-new-title">header-replace</span> {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

При совпадении значение этого заголовка заменяется заданным значением.

### <span class="concord-new-title">header-del</span> {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

При совпадении эти заголовки удаляются.

### <span class="concord-new-title">header-replace-regex</span> {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

При совпадении к значению этого заголовка применяется замена по регулярному выражению, а `$1` и подобные в строке замены — группы захвата этого регулярного выражения.

## <span class="concord-new-field">Действия с телом</span>

Несколько пар и путей действия с телом в одной строке действуют на одно и то же тело в порядке записи.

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
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.note "text"
^https://api\.example\.com/ response-body-json-add data.note hello\x20world
```

Значения — значения JSON (число, булево, `null`, объект, массив, строка в кавычках), а текст, не являющийся JSON, — строковое значение; `\x20` в строке обозначает пробел.

### <span class="concord-new-title">body-replace-regex</span> {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

При совпадении каждая пара замены по регулярному выражению применяется к телу по очереди, а `$1` и подобные в строке замены — группы захвата регулярного выражения этой пары.

### <span class="concord-new-title">body-json-jq</span> {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

При совпадении тело JSON преобразуется этим выражением.

### <span class="concord-new-title">body-json-add</span> {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

При совпадении значения записываются по каждому пути ключа, записываются и при отсутствующем пути, а существующее значение перезаписывается новым.

### <span class="concord-new-title">body-json-replace</span> {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

При совпадении значения записываются по каждому пути ключа; при отсутствующем пути или текущем значении `null` эта пара не записывается, а остальные пары идут как обычно.

### <span class="concord-new-title">body-json-del</span> {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

При совпадении эти пути удаляются.

## <span class="concord-new-field">Подмена тела</span>

`mock-request-body` отправляет данные выше как тело запроса, а `mock-response-body` отвечает напрямую данными; имена параметров не зависят от регистра, а при повторе действует последнее.

### <span class="concord-new-title">mock-request-body</span> {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

При совпадении тело, заданное параметрами, отправляется выше как тело запроса, а тип содержимого определяется `data-type`.

### <span class="concord-new-title">mock-response-body</span> {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

При совпадении отвечает напрямую телом, заданным параметрами, и не отправляет выше; код состояния определяется `status-code`, а тип содержимого — `data-type`.

### <span class="concord-new-title">data-type</span> {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` — тип содержимого тела, не зависит от регистра, по умолчанию `text`; допустимые значения `json`, `text`, `text/event-stream`, `css`, `html`, `javascript`, `plain`, `png`, `gif`, `jpeg`, `tiff`, `svg`, `mp4` и `form-data` каждое соответствует одному `Content-Type`, например `json` — `application/json`, а `text` и `plain` — `text/plain; charset=utf-8`.

### <span class="concord-new-title">data</span> {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
^https://api\.example\.com/config mock-response-body data-type=text data="hello world"
```

`data` — данные тела, по умолчанию пусто.

### <span class="concord-new-title">data-path</span> {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
^https://api\.example\.com/logo mock-response-body data-type=png data-path=logo.txt mock-data-is-base64=true
```

`data-path` — путь файла, по умолчанию отсутствует; при указании тело — содержимое этого файла и имеет приоритет над `data`, а при записи вместе с `mock-data-is-base64=true` содержимое файла — тело, закодированное в base64.

### <span class="concord-new-title">mock-data-is-base64</span> {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

Когда `mock-data-is-base64` равен `true`, `data` (или содержимое файла `data-path`) — тело, закодированное в base64, а декодированная форма — настоящее тело; другие значения соответствуют «нет», а при пропуске — «нет».

### <span class="concord-new-title">status-code</span> {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` — код состояния ответа `mock-response-body`, от 200 до 599, по умолчанию 200; в `mock-request-body` этот параметр не участвует.
