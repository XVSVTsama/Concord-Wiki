# <span class="concord-new-title">Перезапись (новый синтаксис)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite-new}

```text
request if <условие> then <действие>[ | <действие>…]
response if <условие> then <действие>[ | <действие>…]
```

## <span class="concord-new-field">Условия</span> {#condition}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

### <span class="concord-new-title">Комбинация</span>

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

`&&` комбинируется раньше `\|\|`; объекты условия строки `request` не включают статус ответа и заголовки ответа, внутри `\|\|` и групп в скобках проверки URL и проверки заголовков разделены, а проверки заголовков запроса и проверки заголовков ответа разделены, и `&&` верхнего уровня может соединять разные объекты.

### <span class="concord-new-title">==</span> {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

Выполняется, когда переменная и значение равны.

### <span class="concord-new-title">~=</span> {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

Флаги регулярного выражения — `i`, `m` и `s`, записываются после регулярного выражения; регулярное выражение можно также задать строковым аргументом, как в `${url} ~= ${pattern}`.

### <span class="concord-new-title">${url}</span> {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${url}` — URL запроса; значение `==` — строка и выполняется при равенстве всей строки, а значение `~=` — регулярное выражение и выполняется при совпадении регулярного выражения в URL. `url.replace` и `redirect` записываются после одной проверки URL регулярным выражением, на захваты которой может ссылаться целевая строка.

### <span class="concord-new-title">${request.method}</span> {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${request.method}` — метод запроса; значение `==` — строка (например, `"POST"`), а значение `~=` — регулярное выражение, проверяемое по тексту метода. И строки запроса, и строки ответа могут проверять метод запроса.

### <span class="concord-new-title">${response.status}</span> {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` — код состояния ответа, используется только в строках `response`; значение `==` — число (например, `200`), а значение `~=` — регулярное выражение, проверяемое по числовому тексту кода состояния.

### <span class="concord-new-title">${request.header['X-Env']}</span> {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

`${request.header['<имя>']}` — значение заголовка запроса с именем `<имя>`; `== null` означает, что этого заголовка нет, а значение `~=` — регулярное выражение, проверяемое по значению заголовка, где `^` и `$` в регулярном выражении — начало и конец значения заголовка.

### <span class="concord-new-title">${response.header['Content-Type']}</span> {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<имя>']}` — значение заголовка ответа с именем `<имя>`, используется только в строках `response`; `==`, `== null` и `~=` означают то же, что для заголовков запроса.

### <span class="concord-new-title">${enabled}</span> {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${имя-аргумента}` — значение аргумента, объявленного в `[Argument]`, объявленного типа (булево для `switch`, число для `type=number`, в остальных случаях строка); значение `==` — того же типа, что и аргумент, для строкового аргумента значение `~=` — регулярное выражение, проверяемое по тексту аргумента, а проверка аргумента оценивается по текущему значению аргумента при чтении модуля и комбинируется с остальными проверками через `&&` и `\|\|`.

## <span class="concord-new-field">Захваты</span> {#capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

### <span class="concord-new-title">as m</span> {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

Имя захвата отличается от имён аргументов, а имена захватов отличаются друг от друга.

### <span class="concord-new-title">${m.1}</span> {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${<имя>.<номер группы>}` используется в целевой строке `url.replace` / `redirect`; номера групп начинаются с 0, `0` — всё совпадение, а с `1` — группы захвата регулярного выражения, у `(?:…)` номера группы нет, а у именованной группы номер группы есть.

## <span class="concord-new-field">Действия</span> {#new-actions}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

Выполняются в порядке записи; действия `request.…` действуют в строках `request`, а `response.…` — в строках `response`.

### <span class="concord-new-title">request.… / response.…</span>

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

### <span class="concord-new-title">Форма массива</span>

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Каждый аргумент — массив одинаковой ненулевой длины, а каждая группа соответствует в порядке массива и действует по очереди.

### <span class="concord-new-title">Значения JSON</span>

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

Значение — строка, число, `true` / `false` / `null` или аргумент `${имя}` (тип сохраняется).

### <span class="concord-new-title">Путь ключа</span>

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

### <span class="concord-new-title">url.replace</span> {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

Перезаписывает URL запроса и продолжает отправку; в целевой строке `${имя-аргумента}` — текст значения аргумента, а `${<имя захвата>.<номер группы>}` — группа захвата, записывается после одной проверки URL регулярным выражением, а объекты условия не включают ответ.

### <span class="concord-new-title">redirect</span> {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

Перенаправляет на целевую строку с этим кодом состояния, со ссылками на захваты и аргументы как в `url.replace`; записывается после одной проверки URL регулярным выражением, а объекты условия не включают ответ.

### <span class="concord-new-title">reject</span> {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

Отвечает этим кодом состояния, тело при пропуске пусто, код состояния — от 200 до 599; объекты условия не включают ответ, а при совпадении сразу отвечает без отправки выше.

### <span class="concord-new-title">reject_img</span> {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

Отвечает GIF 1×1 этим кодом состояния, код состояния — от 200 до 599, а объекты условия не включают ответ.

### <span class="concord-new-title">reject_dict</span> {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

Отвечает `{}` этим кодом состояния, код состояния — от 200 до 599, а объекты условия не включают ответ.

### <span class="concord-new-title">reject_array</span> {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

Отвечает `[]` этим кодом состояния, код состояния — от 200 до 599, а объекты условия не включают ответ.

### <span class="concord-new-title">reject_video</span> {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

Отвечает пустым телом `video/mp4` этим кодом состояния, код состояния — от 200 до 599, а объекты условия не включают ответ.

### <span class="concord-new-title">request.header.add / response.header.add</span> {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

Добавляет заголовок к заголовкам запроса или ответа, а при уже существующем заголовке с тем же именем новое значение сосуществует со старым.

### <span class="concord-new-title">request.header.set / response.header.set</span> {#header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Удаляет заголовки с тем же именем и затем добавляет, так что у этого заголовка остаётся одно заданное значение.

### <span class="concord-new-title">request.header.del / response.header.del</span> {#header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

Удаляет этот заголовок запроса или ответа.

### <span class="concord-new-title">request.header.replace / response.header.replace</span> {#header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

Применяет замену по регулярному выражению к значению заголовка запроса или ответа, а `$1` и подобные в строке замены — группы захвата этого регулярного выражения.

### <span class="concord-new-title">request.body.replace / response.body.replace</span> {#body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

Применяет замену по регулярному выражению к телу запроса или ответа, а `$1` и подобные в строке замены — группы захвата этого регулярного выражения; несколько пар действуют на одно и то же тело по очереди.

### <span class="concord-new-title">request.json.add / response.json.add</span> {#json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

Записывает значение по пути ключа JSON запроса или ответа, записывает и при отсутствующем пути и перезаписывает существующее значение; форма массива действует на одно и то же тело по очереди.

### <span class="concord-new-title">request.json.replace / response.json.replace</span> {#json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

Записывает значение по пути ключа JSON запроса или ответа; при отсутствующем пути или текущем значении `null` оно не записывается.

### <span class="concord-new-title">request.json.delete / response.json.delete</span> {#json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

Удаляет этот путь JSON запроса или ответа.

### <span class="concord-new-title">request.json.jq / response.json.jq</span> {#json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

Преобразует тело JSON запроса или ответа выражением jq, где `${имя-аргумента}` — текст значения аргумента.

### <span class="concord-new-title">request.json.jq_file / response.json.jq_file</span> {#json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

Выражение — содержимое этого файла, действует на тело JSON запроса или ответа.

### <span class="concord-new-title">request.body.mock / response.body.mock</span> {#body-mock}

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

`request.body.mock` отправляет данные выше вместо тела запроса, а `response.body.mock` отвечает напрямую данными; тип содержимого принимает те же допустимые значения, что и устаревший `data-type`, код состояния подмены ответа по умолчанию 200 и составляет от 200 до 599, подмена запроса не несёт кода состояния, а последнее булево значение — флаг base64, при `true` данные закодированы в base64. Подмена ответа одна в своей строке или в той же строке, что и `response.header.…`, одна подмена ответа на строку, а объекты условия не включают ответ.

### <span class="concord-new-title">request.body.mock_file / response.body.mock_file</span> {#body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

Данные — содержимое этого файла; когда флаг base64 равен `true`, содержимое файла — данные, закодированные в base64.

## <span class="concord-new-field">Строки</span> {#strings}

### <span class="concord-new-title">"${host}\n"</span> {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

В строке в двойных кавычках `${имя-аргумента}` обозначает текст значения аргумента, числовые и булевы аргументы — также в текстовой форме, а `\${` — буквальное `${`, а не ссылка на аргумент; `\n`, `\r` и `\t` — формы экранирования, а любое другое `\x` обозначает `x`.

### <span class="concord-new-title">`${host}`</span> {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

Содержимое строки в обратных кавычках используется буквально, `${}` — не ссылка на аргумент, а две обратные кавычки обозначают одну обратную кавычку; путь скрипта и значения `tag` и `img_url` — фиксированные строки, а строка в двойных кавычках без ссылки на аргумент — та же, что строка в обратных кавычках.
