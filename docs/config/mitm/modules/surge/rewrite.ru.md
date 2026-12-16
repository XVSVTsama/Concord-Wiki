# <span class="concord-new-title">Перезапись URL, заголовков и тела и Map Local</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

Четыре раздела на этой странице — каждый один вид строк
перезаписи, с синтаксисом раздела
[Строки перезаписи](../../rewrite.md). Строки каждого раздела
следуют за собственными строками конфигурации в
соответствующем списке, по порядку модулей и затем строк.
Пропуск раздела оставляет соответствующий список конфигурации
неизменным.

| Раздел | Список конфигурации | Совпадающие строки |
|---|---|---|
| `[URL Rewrite]` | `mitm.url-rewrite` | Первая |
| `[Header Rewrite]` | `mitm.header-rewrite` | Все, по порядку |
| `[Body Rewrite]` | `mitm.body-rewrite` | Все, по порядку |
| `[Map Local]` | `mitm.map-local` | Первая |

## <span class="concord-new-field">Секция перезаписи URL ([URL Rewrite])</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

Каждая строка имеет синтаксис `url-rewrite` из раздела
[Строки перезаписи](../../rewrite.md#url-rewrite): регулярное
выражение URL, URL замены и действие; пропущенное действие —
`header`, а действие отклонения занимает место URL замены
знаком `_`. Строки входят в `mitm.url-rewrite` конфигурации
после её собственных строк, и выполняется только первая
совпадающая строка. После перезаписи `header` `[Map Local]`
оценивает новый URL; отклонение или перенаправление отвечает
напрямую.

## <span class="concord-new-field">Секция перезаписи заголовков ([Header Rewrite])</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

Каждая строка имеет синтаксис `header-rewrite` из раздела
[Строки перезаписи](../../rewrite.md#header-rewrite): префикс
направления, регулярное выражение URL и действие с
заголовком; пропущенный префикс направления —
`http-request`. Строки входят в `mitm.header-rewrite`
конфигурации после её собственных строк, и все совпадающие
строки выполняются по порядку, поздние строки видят заголовки,
изменённые ранними. Перезапись заголовков запроса идёт перед
перезаписью URL, а перезапись заголовков ответа — перед
перезаписью тела ответа.

## <span class="concord-new-field">Секция перезаписи тела ([Body Rewrite])</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

Каждая строка имеет синтаксис `body-rewrite` из раздела
[Строки перезаписи](../../rewrite.md#body-rewrite), с
обязательным префиксом направления: в форме регулярных
выражений выражения тела и замены идут парами; в форме jq
префикс направления несёт суффикс `-jq`, за которым следует
выражение jq. Строки входят в `mitm.body-rewrite`
конфигурации после её собственных строк, и все совпадающие
строки выполняются по порядку, поздние строки видят тело,
изменённое ранними.

## <span class="concord-new-field">Секция локального сопоставления файлов ([Map Local])</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
```

Каждая строка имеет синтаксис `map-local` из раздела
[Строки перезаписи](../../rewrite.md#map-local): регулярное
выражение URL и параметры `data-type`, `data`, `status-code`
и `header`; пропущенный `data-type` — `file`, пропущенный
`status-code` — 200. Строки входят в `mitm.map-local`
конфигурации после её собственных строк, и выполняется только
первая совпадающая строка; запрос не идёт выше по цепочке.

Когда данные — файл, `data`, записанный как URL, берёт
содержимое по этому URL (загрузка в фоне), а `data`,
записанный как относительный путь, берёт соответствующий файл
в `attachments`.
