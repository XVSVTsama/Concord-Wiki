# <span class="concord-new-title">Перезапись URL, заголовков и тела и Map Local</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

Четыре раздела на этой странице — каждый один вид строк перезаписи, с синтаксисом [Строк перезаписи](../../rewrite.md).

Строки каждого раздела следуют за собственными строками конфигурации в соответствующем списке, в порядке модулей, затем в порядке строк.

Пропуск раздела оставляет соответствующий список конфигурации неизменным.

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

Каждая строка имеет синтаксис `url-rewrite` в [Строках перезаписи](../../rewrite.md#url-rewrite).

Строка состоит из регулярного выражения URL, URL замены и действия.

### <span class="concord-new-title">Действие пропущено</span>

```text
[URL Rewrite]
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

Пропущенное действие — `header`.

### <span class="concord-new-title">Действия отклонения</span>

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

Действие отклонения занимает место URL замены символом `_`.

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.url-rewrite` конфигурации после её собственных строк.

Выполняется только первая совпавшая строка.

### <span class="concord-new-title">После перезаписи `header`</span>

После перезаписи `header` `[Map Local]` оценивает новый URL.

Отклонение или перенаправление отвечает напрямую.

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

Каждая строка имеет синтаксис `header-rewrite` в [Строках перезаписи](../../rewrite.md#header-rewrite).

Строка состоит из префикса направления, регулярного выражения URL и действия с заголовком.

### <span class="concord-new-title">Префикс направления пропущен</span>

```text
[Header Rewrite]
^https://api\.example\.com/ header-add X-Client concord
```

Пропущенный префикс направления — `http-request`.

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.header-rewrite` конфигурации после её собственных строк.

Все совпавшие строки выполняются по порядку, поздние строки видят заголовки, изменённые ранними строками.

### <span class="concord-new-title">Порядок с перезаписью URL и тела</span>

Перезапись заголовков запроса идёт перед перезаписью URL.

Перезапись заголовков ответа идёт перед перезаписью тела ответа.

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

Каждая строка имеет синтаксис `body-rewrite` в [Строках перезаписи](../../rewrite.md#body-rewrite), с обязательным префиксом направления.

### <span class="concord-new-title">Форма регулярного выражения</span>

```text
[Body Rewrite]
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

В форме регулярного выражения выражения тела и замены идут парами.

### <span class="concord-new-title">Форма jq</span>

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

В форме jq префикс направления несёт суффикс `-jq`, за которым следует выражение jq.

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.body-rewrite` конфигурации после её собственных строк.

Все совпавшие строки выполняются по порядку, поздние строки видят тело, изменённое ранними строками.

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

Каждая строка имеет синтаксис `map-local` в [Строках перезаписи](../../rewrite.md#map-local).

Строка состоит из регулярного выражения URL и параметров:

- `data-type`
- `data`
- `status-code`
- `header`

### <span class="concord-new-title">Параметры пропущены</span>

Пропущенный `data-type` — `file`.

Пропущенный `status-code` — 200.

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.map-local` конфигурации после её собственных строк.

Выполняется только первая совпавшая строка; запрос не идёт выше.

### <span class="concord-new-title">Источник файловых данных</span>

```text
[Map Local]
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
^https://cdn\.example\.com/app\.js data=app.js
```

Когда данные — файл, `data`, записанный как URL, берёт содержимое из этого URL, загружаемое в фоне.

`data`, записанный как относительный путь, берёт соответствующий файл в `attachments`.
