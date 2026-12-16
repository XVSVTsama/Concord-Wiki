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

Одиночный тест — `${переменная} == <значение>` (равенство) или
`${переменная} ~= /<регулярное выражение>/[ims]` (совпадение по
регулярному выражению), комбинируется через `&&`, `\|\|` и скобки; `&&`
группируется раньше `\|\|`.

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

Условие первой строки — метод запроса `POST` и совпадение URL, действие —
установка заголовка запроса `X-Env`; условие второй строки — код состояния
200 и заголовок ответа `Content-Type`, совпадающий с регулярным выражением
JSON, действие — удаление `data.ads`.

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
равенстве целиком; значение `~=` — регулярное выражение, выполняется,
когда регулярное выражение совпадает внутри URL. `url.replace` и
`redirect` записываются после одиночного теста URL по регулярному
выражению, на захваты которого ссылается строка цели.

### <span class="concord-new-title">${request.method}</span> {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`${request.method}` — метод запроса. Значение `==` — строка,
например `"POST"`; значение `~=` — регулярное выражение, оцениваемое
по тексту метода. И строки запроса, и строки ответа могут тестировать
метод запроса.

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
`<имя>`. Значение `==` — строка, выполняется при равенстве целиком;
`== null` означает, что заголовка нет. Значение `~=` — регулярное
выражение, оцениваемое по значению заголовка, где `^` и `$` в
регулярном выражении — начало и конец значения заголовка.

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

`${имя-аргумента}` — значение аргумента, объявленного в
`[Argument]`, объявленного типа: булево для `switch`, число для
`type=number`, строка в остальных случаях. Значение `==` того же
типа, что и аргумент; для строкового аргумента значение `~=` —
регулярное выражение, оцениваемое по тексту аргумента. Тест аргумента
определяется текущим значением аргумента при чтении модуля и
комбинируется с остальными тестами через `&&` и `\|\|`.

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

Действия соединены через `|` и выполняются в порядке записи. Действия
`request.…` применяются к строкам `request`, действия `response.…` —
к строкам `response`. Аргументы действий с заголовками, JSON и заменой
тела записываются массивами равной длины, задавая несколько групп
сразу; каждый аргумент — массив, все — одной ненулевой длины, группы
соответствуют в порядке массивов:

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Значение действия JSON может быть строкой, числом,
`true`/`false`/`null` или аргументом `${имя}` (тип сохраняется).
Строка записывается строкой в двойных или обратных кавычках,
содержимое строки в обратных кавычках — буквальная строка. Пути ключей
разделяются точками, `[n]` — элемент массива, допустим префикс `$`,
как в `data.ads[0]` или `$.data.ads`.

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

### <span class="concord-new-title">url.replace</span> {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace("<цель>")` переписывает URL запроса и отправляет дальше.
Цель — строка в двойных кавычках; `${имя-аргумента}` в ней — текст
значения аргумента, а `${<имя захвата>.<номер группы>}` —
захватывающая группа. Записывается после одиночного теста URL по
регулярному выражению, объекты его условия не включают ответ.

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
тело пусто, когда пропущено. Код состояния — 200–599. Объекты его
условия не включают ответ; совпадение сразу получает ответ, и ничего
не отправляется вверх по цепочке.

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

`request.header.add("<имя>", "<значение>")` добавляет заголовок в
голову запроса, а `response.header.add("<имя>", "<значение>")` — в
голову ответа. Когда заголовок с тем же именем уже существует, новое
значение стоит рядом со старым. Аргументы могут быть массивами равной
длины, добавляя несколько групп сразу.

### <span class="concord-new-title">request.header.set / response.header.set</span> {#header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

`request.header.set("<имя>", "<значение>")` удаляет одноимённые
заголовки запроса, затем добавляет; `response.header.set("<имя>",
"<значение>")` делает то же в голове ответа. Результат — один
заголовок с этим именем и данным значением. Аргументы могут быть
массивами равной длины, устанавливая несколько групп сразу.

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
Аргументы могут быть массивами равной длины, задавая несколько групп
сразу.

### <span class="concord-new-title">request.body.replace / response.body.replace</span> {#body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
```

`request.body.replace(/<регулярное выражение>/, "<замена>")`
заменяет по регулярному выражению внутри тела запроса, а
`response.body.replace` — внутри тела ответа. `$1` и подобное в
замене — захватывающие группы этого регулярного выражения. Аргументы
могут быть массивами равной длины, пары действуют на то же тело по
очереди.

### <span class="concord-new-title">request.json.add / response.json.add</span> {#json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
```

`request.json.add("<путь ключа>", <значение>)` записывает значение
по пути ключа в JSON запроса, а `response.json.add` делает то же в
JSON ответа. Записывает, даже если пути нет, и существующее значение
перезаписывается новым. Аргументы могут быть массивами равной длины,
задавая несколько групп сразу и действуя на то же тело по очереди.

### <span class="concord-new-title">request.json.replace / response.json.replace</span> {#json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
```

`request.json.replace("<путь ключа>", <значение>)` записывает
значение по пути ключа в JSON запроса, а `response.json.replace`
делает то же в JSON ответа. Не записывает, если пути нет или его
текущее значение `null`. Аргументы могут быть массивами равной длины,
задавая несколько групп сразу.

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

`request.body.mock("<тип содержимого>", "<данные>"[, true|false])`
подменяет тело запроса, отправляемое вверх;
`response.body.mock("<тип содержимого>", "<данные>"[, <код
состояния>[, true|false]])` отвечает данными напрямую. Типы
содержимого — значения устаревшего `data-type`. Код состояния
подмены ответа по умолчанию 200, диапазон 200–599; подмена запроса
кода состояния не несёт. Завершающее булево значение — маркер base64:
при `true` данные закодированы в base64. Подмена ответа находится
одна в своей строке или в одной строке с `response.header.…`, одна
подмена ответа на строку, объекты её условия не включают ответ.

### <span class="concord-new-title">request.body.mock_file / response.body.mock_file</span> {#body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
```

Порядок аргументов `request.body.mock_file(…)` и
`response.body.mock_file(…)` как в `body.mock`, второй аргумент —
путь файла, а данные — содержимое этого файла. При маркере base64
`true` содержимое файла закодировано в base64.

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

