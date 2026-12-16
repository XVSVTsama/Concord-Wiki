# <span class="concord-new-title">Перезапись (новый синтаксис)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite-new}

Порядок строки нового стиля — этап, условие, `then`, действия;
действия соединены через `|` и выполняются в порядке записи.

```text
request if <условие> then <действие>[ | <действие>…]
response if <условие> then <действие>[ | <действие>…]
```

Строка `request` выполняется на этапе запроса, строка `response` — на
этапе ответа; когда условие выполняется, запускаются действия после
`then`.

## <span class="concord-new-field">Условия</span> {#condition}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

Одиночный тест — `${переменная} == <значение>` (равенство) или
`${переменная} ~= /<регулярное выражение>/[ims]` (совпадение по
регулярному выражению).

### <span class="concord-new-title">Комбинация</span>

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
```

Тесты комбинируются через `&&`, `\|\|` и скобки. `&&` группируется
раньше `\|\|`.

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

### <span class="concord-new-title">Первая строка</span>

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
```

Условие первой строки — метод запроса `POST` и совпадение URL, действие
— установка заголовка запроса `X-Env`.

### <span class="concord-new-title">Вторая строка</span>

```text
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

Условие второй строки — код состояния 200 и заголовок ответа
`Content-Type`, совпадающий с регулярным выражением JSON, действие —
удаление `data.ads`.

### <span class="concord-new-title">==</span> {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

Одиночный тест записывается `${переменная} == <значение>` и выполняется,
когда переменная равна значению.

### <span class="concord-new-title">~=</span> {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

Одиночный тест записывается `${переменная} ~= /<регулярное
выражение>/[ims]` и выполняется при совпадении. Флаги регулярного
выражения — `i`, `m` и `s`, записываются после него; регулярное
выражение может также задаваться строковым аргументом, как в `${url} ~=
${pattern}`.

Объекты условия строки `request` не включают состояние ответа и
заголовки ответа. Внутри `\|\|` или группы в скобках тесты URL и тесты
заголовков разделены, как и тесты заголовков запроса и ответа; `&&`
верхнего уровня может соединять разные объекты.

### <span class="concord-new-title">${url}</span> {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
```

`${url}` — URL запроса. Значение `==` — строка, выполняется при
равенстве целиком. Значение `~=` — регулярное выражение, выполняется,
когда регулярное выражение совпадает внутри URL.

#### <span class="concord-new-title">url.replace / redirect</span>

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace` и `redirect` записываются после одиночного теста URL по
регулярному выражению, на захваты которого ссылается строка цели.

### <span class="concord-new-title">${request.method}</span> {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`${request.method}` — метод запроса. Значение `==` — строка, например
`"POST"`. Значение `~=` — регулярное выражение, оцениваемое по тексту
метода.

#### <span class="concord-new-title">Строки запроса и ответа</span>

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

И строки запроса, и строки ответа могут тестировать метод запроса.

### <span class="concord-new-title">${response.status}</span> {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` — код состояния ответа, только для строк
`response`. Значение `==` — число, например `200`; значение `~=` —
регулярное выражение, оцениваемое по цифровому тексту кода состояния.

### <span class="concord-new-title">${request.header['X-Env']}</span> {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`${request.header['<имя>']}` — значение заголовка запроса с именем
`<имя>`.

#### <span class="concord-new-title">== null</span>

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

Значение `==` — строка, выполняется при равенстве целиком. `== null`
означает, что заголовка нет.

#### <span class="concord-new-title">~=</span>

```text
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

Значение `~=` — регулярное выражение, оцениваемое по значению заголовка,
где `^` и `$` в регулярном выражении — начало и конец значения
заголовка.

### <span class="concord-new-title">${response.header['Content-Type']}</span> {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<имя>']}` — значение заголовка ответа с именем
`<имя>`, только для строк `response`. `==`, `== null` и `~=`
означают то же, что для заголовка запроса.

### <span class="concord-new-title">${enabled}</span> {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${имя-аргумента}` — значение аргумента, объявленного в `[Argument]`,
объявленного типа: булево для `switch`, число для `type=number`, строка
в остальных случаях.

#### <span class="concord-new-title">== / ~=</span>

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

Значение `==` того же типа, что и аргумент. Для строкового аргумента
значение `~=` — регулярное выражение, оцениваемое по тексту аргумента.

#### <span class="concord-new-title">Проверка и комбинация</span>

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

Тест аргумента определяется текущим значением аргумента при чтении
модуля и комбинируется с остальными тестами через `&&` и `\|\|`.

## <span class="concord-new-field">Захваты</span> {#capture}

`as <имя>` после `~=` захватывает группы регулярного выражения:

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${m.1}` — первая захватывающая группа регулярного выражения: часть пути
старого URL.

### <span class="concord-new-title">as m</span> {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

Захват записывается после одиночного теста URL по регулярному выражению.
Имя захвата отличается от каждого имени аргумента, а имена захватов
отличаются друг от друга.

### <span class="concord-new-title">${m.1}</span> {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${<имя>.<номер группы>}` используется в строке цели `url.replace` /
`redirect`. Номера групп начинаются с 0: `0` — всё совпадение, с `1` —
захватывающие группы регулярного выражения; у `(?:…)` номера группы нет,
у именованной группы он есть.

## <span class="concord-new-field">Действия</span> {#new-actions}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

Действия соединены через `|` и выполняются в порядке записи.

### <span class="concord-new-title">request.… / response.…</span>

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

Действия `request.…` применяются к строкам `request`, действия
`response.…` — к строкам `response`.

### <span class="concord-new-title">Форма массива</span>

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Аргументы действий с заголовками, JSON и заменой тела записываются
массивами равной длины, задавая несколько групп сразу. Каждый аргумент —
массив, все — одной ненулевой длины, группы соответствуют в порядке
массивов:.

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

### <span class="concord-new-title">Значения JSON</span>

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

Значение действия JSON может быть:

- строкой
- числом
- `true` / `false` / `null`
- аргументом `${имя}` (тип сохраняется)

### <span class="concord-new-title">Строки</span>

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

Строка записывается строкой в двойных или обратных кавычках, содержимое
строки в обратных кавычках — буквальная строка.

### <span class="concord-new-title">Путь ключа</span>

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

Пути ключей разделяются точками, `[n]` — элемент массива, допустим
префикс `$`, как в `data.ads[0]` или `$.data.ads`.

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

### <span class="concord-new-title">url.replace</span> {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace("<цель>")` переписывает URL запроса и отправляет дальше.

#### <span class="concord-new-title">Целевая строка</span>

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

Цель — строка в двойных кавычках. `${имя-аргумента}` в ней — текст
значения аргумента, а `${<имя захвата>.<номер группы>}` — захватывающая
группа.

#### <span class="concord-new-title">Позиция</span>

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

Записывается после одиночного теста URL по регулярному выражению,
объекты его условия не включают ответ.

### <span class="concord-new-title">redirect</span> {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

`redirect(302|307, "<цель>")` перенаправляет с этим кодом состояния
на строку цели, ссылки на захваты и аргументы как в `url.replace`.
Записывается после одиночного теста URL по регулярному выражению,
объекты его условия не включают ответ.

### <span class="concord-new-title">reject</span> {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

`reject(<код состояния>[, "<тело>"])` отвечает этим кодом состояния,
тело пусто, когда пропущено. Код состояния — 200–599.

#### <span class="concord-new-title">Объект действия</span>

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

Объекты его условия не включают ответ. Совпадение сразу получает ответ,
и ничего не отправляется вверх по цепочке.

### <span class="concord-new-title">reject_img</span> {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

`reject_img(<код состояния>)` отвечает GIF 1×1 с этим кодом
состояния, 200–599, принимая код состояния единственным аргументом.
Объекты его условия не включают ответ.

### <span class="concord-new-title">reject_dict</span> {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

`reject_dict(<код состояния>)` отвечает `{}` с этим кодом состояния,
200–599, принимая код состояния единственным аргументом. Объекты его
условия не включают ответ.

### <span class="concord-new-title">reject_array</span> {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

`reject_array(<код состояния>)` отвечает `[]` с этим кодом
состояния, 200–599, принимая код состояния единственным аргументом.
Объекты его условия не включают ответ.

### <span class="concord-new-title">reject_video</span> {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

`reject_video(<код состояния>)` отвечает пустым телом `video/mp4` с
этим кодом состояния, 200–599, принимая код состояния единственным
аргументом. Объекты его условия не включают ответ.

### <span class="concord-new-title">request.header.add / response.header.add</span> {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
```

`request.header.add("<имя>", "<значение>")` добавляет заголовок в голову
запроса, а `response.header.add("<имя>", "<значение>")` — в голову
ответа. Когда заголовок с тем же именем уже существует, новое значение
стоит рядом со старым.

#### <span class="concord-new-title">Форма массива</span>

```text
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

Аргументы могут быть массивами равной длины, добавляя несколько групп
сразу.

### <span class="concord-new-title">request.header.set / response.header.set</span> {#header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

`request.header.set("<имя>", "<значение>")` удаляет одноимённые
заголовки запроса, затем добавляет.
`response.header.set("<имя>", "<значение>")` делает то же в голове
ответа. Результат — один заголовок с этим именем и данным значением.

#### <span class="concord-new-title">Форма массива</span>

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Аргументы могут быть массивами равной длины, устанавливая несколько
групп сразу.

### <span class="concord-new-title">request.header.del / response.header.del</span> {#header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

`request.header.del("<имя>")` удаляет названный заголовок запроса, а
`response.header.del("<имя>")` — названный заголовок ответа.
Аргумент может быть массивом, удаляя несколько имён сразу.

### <span class="concord-new-title">request.header.replace / response.header.replace</span> {#header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
```

`request.header.replace("<имя>", /<регулярное выражение>/, "<замена>")`
заменяет по регулярному выражению внутри значения заголовка запроса, а
`response.header.replace` делает то же в заголовке ответа. `$1` и
подобное в замене — захватывающие группы этого регулярного выражения.

#### <span class="concord-new-title">Форма массива</span>

```text
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

Аргументы могут быть массивами равной длины, задавая несколько групп
сразу.

### <span class="concord-new-title">request.body.replace / response.body.replace</span> {#body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
```

`request.body.replace(/<регулярное выражение>/, "<замена>")` заменяет по
регулярному выражению внутри тела запроса, а `response.body.replace` —
внутри тела ответа. `$1` и подобное в замене — захватывающие группы
этого регулярного выражения.

#### <span class="concord-new-title">Форма массива</span>

```text
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

Аргументы могут быть массивами равной длины, пары действуют на то же
тело по очереди.

### <span class="concord-new-title">request.json.add / response.json.add</span> {#json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
```

`request.json.add("<путь ключа>", <значение>)` записывает значение по
пути ключа в JSON запроса, а `response.json.add` делает то же в JSON
ответа. Записывает, даже если пути нет, и существующее значение
перезаписывается новым.

#### <span class="concord-new-title">Форма массива</span>

```text
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

Аргументы могут быть массивами равной длины, задавая несколько групп
сразу и действуя на то же тело по очереди.

### <span class="concord-new-title">request.json.replace / response.json.replace</span> {#json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
```

`request.json.replace("<путь ключа>", <значение>)` записывает значение
по пути ключа в JSON запроса, а `response.json.replace` делает то же в
JSON ответа. Не записывает, если пути нет или его текущее значение
`null`.

#### <span class="concord-new-title">Форма массива</span>

```text
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

Аргументы могут быть массивами равной длины, задавая несколько групп
сразу.

### <span class="concord-new-title">request.json.delete / response.json.delete</span> {#json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

`request.json.delete("<путь ключа>")` удаляет этот путь в JSON
запроса, а `response.json.delete` — в JSON ответа. Аргумент может
быть массивом, удаляя несколько путей сразу.

### <span class="concord-new-title">request.json.jq / response.json.jq</span> {#json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

`request.json.jq("<выражение jq>")` преобразует тело JSON запроса
выражением jq, а `response.json.jq` — тело JSON ответа. Выражение —
строка; `${имя-аргумента}` в нём — текст значения аргумента.

### <span class="concord-new-title">request.json.jq_file / response.json.jq_file</span> {#json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

В `request.json.jq_file("<файл jq>")` выражение — содержимое этого
файла, действующее на тело JSON запроса; `response.json.jq_file`
делает то же на теле JSON ответа. Путь файла — строка.

### <span class="concord-new-title">request.body.mock / response.body.mock</span> {#body-mock}

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
```

#### <span class="concord-new-title">request.body.mock</span>

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
```

`request.body.mock("<тип содержимого>", "<данные>"[, true|false])`
подменяет тело запроса, отправляемое вверх.

#### <span class="concord-new-title">response.body.mock</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
```

`response.body.mock("<тип содержимого>", "<данные>"[, <код состояния>[, true|false]])`
отвечает данными напрямую.

#### <span class="concord-new-title">Тип содержимого</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
```

Типы содержимого — значения устаревшего `data-type`.

#### <span class="concord-new-title">Код состояния</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 201)
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
```

Код состояния подмены ответа по умолчанию 200, диапазон 200–599. Подмена
запроса кода состояния не несёт.

#### <span class="concord-new-title">Флаг base64</span>

```text
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
```

Завершающее булево значение — маркер base64: при `true` данные
закодированы в base64.

#### <span class="concord-new-title">Строка подмены ответа</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

Подмена ответа находится одна в своей строке или в одной строке с
`response.header.…`, одна подмена ответа на строку, объекты её условия
не включают ответ.

### <span class="concord-new-title">request.body.mock_file / response.body.mock_file</span> {#body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
```

Порядок аргументов `request.body.mock_file(…)` и
`response.body.mock_file(…)` как в `body.mock`, второй аргумент — путь
файла, а данные — содержимое этого файла.

#### <span class="concord-new-title">Флаг base64</span>

```text
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

При маркере base64 `true` содержимое файла закодировано в base64.

## <span class="concord-new-field">Строки</span> {#strings}

### <span class="concord-new-title">"${host}\n"</span> {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

В строке в двойных кавычках `${имя-аргумента}` обозначает текст значения
аргумента, числовые и булевы аргументы — также в текстовой форме; `\${`
— буквальный `${`, а не ссылка на аргумент. `\n`, `\r` и `\t` —
escape-формы, а любое другое `\x` обозначает `x`.

### <span class="concord-new-title">`${host}`</span> {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
```

Содержимое строки в обратных кавычках используется буквально, `${}` в
ней не является ссылкой на аргумент, а две обратные кавычки обозначают
одну обратную кавычку. Путь скрипта и значения `tag` и `img_url` —
фиксированные строки; строка в двойных кавычках без ссылки на аргумент в
них — то же, что строка в обратных кавычках.
