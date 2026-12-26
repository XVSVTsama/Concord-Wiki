# Перезапись (новый синтаксис) {#rewrite-new}

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

Строка нового синтаксиса `[Rewrite]` состоит из стадии (`request` или `response`), условия после `if` и действий после `then`, применяется к открытому HTTP и HTTPS, расшифрованному через MITM, и выполняется до сопоставления с правилами. В одной строке через `|` можно записать несколько действий; они попадают в отдельные списки перезаписи для каждого типа, сохраняя порядок записи внутри одного списка.

Условия на стадии `request` могут просматривать только URL, метод запроса, заголовки запроса и аргументы плагина; на стадии `response` доступны также код состояния ответа и заголовки ответа. Действия с префиксом `request.` разрешены только в строках `request`, а с префиксом `response.` — только в строках `response`. Условие, прочитавшее ответ, не может выполнять действия, происходящие до ответа; `response.body.mock(...)` — особое действие, способное сразу выдать ответ, его ограничения см. в [Mock Body](#body-mock).

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

## Комбинация

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

При комбинировании `&&` имеет более высокий приоритет, чем `||`, а скобки могут менять группировку. `&&` верхнего уровня может соединять проверки URL с проверками заголовков; однако части внутри `||` или скобок должны принадлежать к одному типу объекта: проверки URL нельзя смешивать с проверками заголовков, а проверки заголовков запроса — с проверками заголовков ответа. В строке `request` нет доступных для чтения кода состояния и заголовков ответа. Проверки аргументов плагина вычисляются при чтении модуля по текущим значениям аргументов и сворачиваются, подробнее см. в разделе `${enabled}`.

## == {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

`==` сравнивает переменную с заданным значением и выполняется при их равенстве. Форма записи справа зависит от типа переменной: для URL, метода и значений заголовков используется строка (для заголовков также можно указать `null`, означающий отсутствие), для кода состояния ответа — число, а аргумент плагина должен совпадать с объявленным типом.

## ~= {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

`~=` выполняет поиск по регулярному выражению в тексте значения. Регулярное выражение записывается в `/…/`, сразу после него можно указать флаги `i`, `m`, `s`, соответствующие поиску без учёта регистра, многострочному режиму и совпадению `.` с переводом строки; справа также можно записать строковый аргумент, и тогда его текст используется как исходный код регулярного выражения.

## ${url} {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${url}` — полный URL запроса. При `==` строка справа должна полностью совпадать со всей строкой; при `~=` достаточно совпадения регулярного выражения в любом месте URL. `url.replace` и `redirect` требуют, чтобы в условии была ровно одна обычная проверка URL регулярным выражением, не заключённая в `||` или скобки, а целевая строка может ссылаться на захваты этой проверки.

## ${request.method} {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${request.method}` — текст метода запроса. Справа от `==` записывается строка (например, `"POST"`), справа от `~=` — регулярное выражение, по которому ищется совпадение в имени метода, причём `^` и `$` в нём означают начало и конец имени метода. Метод запроса можно проверять и в строках запроса, и в строках ответа.

## ${response.status} {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` — код состояния ответа, используется только в строках `response`. Справа от `==` записывается число (например, `200`); справа от `~=` — регулярное выражение, сопоставляемое с десятичным текстом кода состояния, где `^` и `$` соответствуют началу и концу этой числовой строки.

## ${request.header['X-Env']} {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

`${request.header['<имя>']}` читает значение заголовка запроса с указанным именем, поиск имени заголовка выполняется без учёта регистра. `== null` проверяет отсутствие заголовка, `== "…"` сравнивает полное значение, `~=` сопоставляет значение заголовка с регулярным выражением. Отсутствующий заголовок отличается от существующего с пустым значением: в первом случае получается `null`, во втором — пустая строка. `^` и `$` в регулярном выражении означают начало и конец значения заголовка.

## ${response.header['Content-Type']} {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<имя>']}` читает заголовок ответа с указанным именем, используется только в строках `response`. Он поддерживает те же способы сравнения, что и заголовок запроса: `== null` проверяет отсутствие, `==` сравнивает полную строку, `~=` выполняет сопоставление с регулярным выражением, а имя заголовка по-прежнему ищется без учёта регистра.

## ${enabled} {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${имя-аргумента}` получает значение аргумента, объявленного в `[Argument]`, сохраняя объявленный тип: `switch` — булево значение, `type=number` — число, остальные — строка. При `==` справа должно быть значение того же типа, что и аргумент; для строкового аргумента при `~=` справа записывается регулярное выражение, сопоставляемое с текстом аргумента. Такие проверки при чтении модуля вычисляются по текущим значениям аргументов и сворачиваются: ложные ветви удаляются, а если всё условие ложно, строка не включается. Их можно сочетать с остальными проверками через `&&` и `||`.

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

## as m {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`as m` можно писать только после проверки `~=`, оно задаёт имя результату совпадения этой проверки; захваты, доступные в целевой строке, берутся из регулярного выражения URL. Имя захвата не должно совпадать с объявленными аргументами, а несколько имён захватов в одной строке не должны повторяться.

## ${m.1} {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

В целевой строке `url.replace` и `redirect` конструкция `${<имя захвата>.<номер группы>}` ссылается на захваты регулярного выражения URL. Номера групп начинаются с 0: 0 означает всё совпадение, а с 1 идут группы захвата по порядку; незахватывающая группа `(?:…)` номер группы не занимает, а именованная группа, как обычно, занимает один номер.

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

Несколько действий в одной строке разделяются такой записью с `|`; действия `request.…` используются только в строках `request`, а `response.…` — только в строках `response`.

## request.…

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

Действия, начинающиеся с `request.`, работают с запросом и должны записываться в строках `request`.

## response.…

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

Действия, начинающиеся с `response.`, работают с ответом и должны записываться в строках `response`.

## Форма массива

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Однотипные правки можно пакетно записывать в форме массивов: все аргументы должны быть массивами одинаковой длины, не равной нулю, а при выполнении элементы с одинаковыми индексами объединяются в группу и применяются по порядку. Такая запись используется только для действий редактирования заголовков, тела и JSON.

## Значения JSON

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

Значением в правках JSON может быть строка, число, `true`/`false`, `null`, а также запись `${имя}` для ссылки на аргумент с сохранением его объявленного типа (числовой аргумент остаётся числом, булев — булевым). Строка может быть задана шаблоном в двойных кавычках или исходным текстом в обратных кавычках.

## Путь ключа

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

Путь ключа разделяет ключи объекта точками и выбирает элементы массива через `[n]`, например `data.ads[0]`. `$.` в начале пути означает начало от корня тела, при разборе этот корневой маркер удаляется.

## url.replace {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace` изменяет адрес запроса и продолжает отправку выше по цепочке, не отправляя клиенту перенаправление. Целевая строка должна быть строкой в двойных кавычках: `${имя-аргумента}` подставляет текст аргумента, `${<имя захвата>.<номер группы>}` — захват регулярного выражения URL, а обычные символы `$` сохраняются буквально. Требуется, чтобы в условии была единственная обычная проверка URL регулярным выражением, не охваченная `||` или скобками, и чтобы условие не читало ответ.

## redirect {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

`redirect` сразу возвращает ответ с перенаправлением, код состояния принимается только `302` или `307`, а `Location` получается из целевой строки. Ссылки на аргументы и захваты в целевой строке и ограничения условия такие же, как у `url.replace`; условие также не может читать ответ.

## reject {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

`reject(код_состояния[, тело])` сразу отвечает указанным кодом состояния, не отправляя запрос выше по цепочке. Код состояния должен быть в диапазоне 200–599; если тело не указано, тело пустое, а если указано, оно отправляется как текстовое тело. Условие этого действия не может читать информацию ответа.

## reject_img {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

`reject_img(код_состояния)` возвращает GIF 1×1 с указанным кодом состояния, код состояния — от 200 до 599; условие не может читать информацию ответа.

## reject_dict {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

`reject_dict(код_состояния)` возвращает JSON-объект `{}` с этим кодом состояния и типом содержимого `application/json`; код состояния — от 200 до 599, условие не может читать информацию ответа.

## reject_array {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

`reject_array(код_состояния)` возвращает JSON-массив `[]` с этим кодом состояния и типом содержимого `application/json`; код состояния — от 200 до 599, условие не может читать информацию ответа.

## reject_video {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

`reject_video(код_состояния)` возвращает этот код состояния и пустое тело `video/mp4`; код состояния — от 200 до 599, условие не может читать информацию ответа.

## request.header.add {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

`request.header.add` добавляет значение заголовка к запросу; если у заголовка с тем же именем уже есть значение, старое значение сохраняется, а новое отправляется как дополнительное. При записи в виде массивов для каждой позиции выполняется одно добавление с именем и значением из этой позиции.

## response.header.add {#response-header-add}

```text
response if ${url} ~= /api/ then response.header.add("X-Env", "prod")
response if ${url} ~= /api/ then response.header.add(["X-A", "X-B"], ["1", "2"])
```

`response.header.add` добавляет значение в заголовки ответа; существующее значение заголовка с тем же именем не перезаписывается.

## request.header.set {#header-set}

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then request.header.set(["X-A", "X-B"], ["1", "2"])
```

`request.header.set` сначала удаляет все заголовки запроса с тем же именем, затем записывает указанное значение, так что в итоге у этого имени остаётся только одно значение.

## response.header.set {#response-header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

`response.header.set` сначала удаляет существующие заголовки ответа с тем же именем, затем добавляет новое значение, чтобы у этого имени в итоге осталось только одно значение.

## request.header.del {#header-del}

```text
request if ${url} ~= /api/ then request.header.del("Server")
```

`request.header.del` удаляет заголовок запроса с указанным именем; если его нет, изменений не вносится.

## response.header.del {#response-header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

`response.header.del` удаляет заголовок ответа с указанным именем; если его нет, изменений не вносится.

## request.header.replace {#header-replace}

```text
request if ${url} ~= /api/ then request.header.replace("Server", /nginx/, "concord")
request if ${url} ~= /api/ then request.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

`request.header.replace` заменяет значение указанного заголовка запроса по регулярному выражению; регулярное выражение записывается в `/…/` и может иметь флаги, а `$1` и подобные в строке замены ссылаются на группы захвата этого регулярного выражения. Если заголовка нет, изменений не вносится.

## response.header.replace {#response-header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

`response.header.replace` заменяет значение указанного заголовка ответа по регулярному выражению, а `$1` и подобные в строке замены ссылаются на группы захвата; если заголовка нет, всё остаётся как есть.

## request.body.replace {#body-replace}

```text
request if ${url} ~= /api/ then request.body.replace(/"ad":true/, "\"ad\":false")
request if ${url} ~= /api/ then request.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

`request.body.replace` изменяет тело запроса по регулярному выражению, где в строке замены можно использовать `$1` и подобные ссылки на группы захвата текущего регулярного выражения. При передаче нескольких пар регулярного выражения и замены они по порядку применяются к одному и тому же телу, и следующая пара видит результат предыдущей.

## response.body.replace {#response-body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

`response.body.replace` выполняет замену по регулярному выражению в теле ответа; несколько пар замен обрабатываются последовательно, и следующая пара применяется к телу, изменённому предыдущей.

## request.json.add {#json-add}

```text
request if ${url} ~= /api/ then request.json.add("data.vip", true)
request if ${url} ~= /api/ then request.json.add(["data.vip", "data.level"], [true, 3])
```

`request.json.add` записывает значение по пути ключа в JSON запроса: отсутствующий путь создаётся, а существующее значение перезаписывается. Форма массива выполняет группы правок по порядку, применяя их к одному и тому же телу.

## response.json.add {#response-json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

`response.json.add` записывает значение по пути ключа в JSON ответа: отсутствующий путь создаётся, а существующее значение перезаписывается; форма массива по очереди применяется к одному и тому же телу.

## request.json.replace {#json-replace}

```text
request if ${url} ~= /api/ then request.json.replace("data.vip", true)
request if ${url} ~= /api/ then request.json.replace(["data.vip", "data.level"], [true, 3])
```

`request.json.replace` записывает новое значение только тогда, когда путь ключа уже существует и текущее значение не равно `null`; группа правок с отсутствующим путём или значением `null` пропускается, а остальные группы выполняются как обычно.

## response.json.replace {#response-json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

`response.json.replace` выполняет такую же условную запись по пути ключа в JSON ответа: заменяет, только если путь существует и текущее значение не равно `null`, иначе оставляет всё как есть.

## request.json.delete {#json-delete}

```text
request if ${url} ~= /api/ then request.json.delete("data.ads")
```

`request.json.delete` удаляет указанный путь ключа из JSON запроса.

## response.json.delete {#response-json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

`response.json.delete` удаляет указанный путь ключа из JSON ответа.

## request.json.jq {#json-jq}

```text
request if ${url} ~= /api/ then request.json.jq("del(.data.ads)")
```

`request.json.jq` преобразует тело JSON запроса выражением jq. Если выражение является строкой в двойных кавычках, `${имя-аргумента}` в нём заменяется текстовым значением аргумента, что позволяет подставлять настраиваемые элементы в фильтр.

## response.json.jq {#response-json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

`response.json.jq` преобразует тело JSON ответа выражением jq; `${имя-аргумента}` в выражении в двойных кавычках также заменяется текстовым значением аргумента.

## request.json.jq_file {#json-jq-file}

```text
request if ${url} ~= /api/ then request.json.jq_file("clean.jq")
```

`request.json.jq_file` читает выражение jq из указанного файла ресурсов и применяет его к телу JSON запроса; путь к файлу разрешается так же, как путь скрипта, и может указывать на вложение модуля или удалённый адрес.

## response.json.jq_file {#response-json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

`response.json.jq_file` читает выражение jq из файла ресурсов для преобразования тела JSON ответа; способ разрешения файла такой же, как в направлении запроса.

## request.body.mock {#body-mock}

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
```

`request.body.mock(тип, данные[, base64])` при срабатывании заменяет тело запроса указанными данными и затем отправляет его выше по цепочке.

Аргумент типа использует тот же набор значений, что и устаревший `data-type` (например, `json`, `text`, `png`), и определяет `Content-Type` запроса.

У mock в направлении запроса нет аргумента кода состояния.

Последний булев аргумент указывает, закодированы ли данные в base64: при `true` второй аргумент является текстом base64, и как тело запроса отправляется только декодированное содержимое.

Условие этого действия не может читать информацию ответа.

## response.body.mock {#response-body-mock}

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

`response.body.mock(тип, данные[, код_состояния[, base64]])` сразу использует указанные данные как ответ, не обращаясь выше по цепочке.

Аргумент типа использует допустимые значения устаревшего `data-type` и задаёт тип содержимого ответа.

Код состояния можно опустить, по умолчанию он равен 200, а его значение должно быть в диапазоне 200–599.

Если последний булев аргумент равен `true`, второй аргумент декодируется из base64 и затем используется как тело.

Эту строку можно записывать только отдельно или совместно только с действиями `response.header.…`; в одной строке может быть только один mock ответа. Условие mock ответа не может читать код состояния или заголовки ответа.

## request.body.mock_file {#body-mock-file}

```text
request if ${url} ~= /api\/config/ then request.body.mock_file("json", "config.json")
request if ${url} ~= /logo/ then request.body.mock_file("png", "logo.txt", 200, true)
```

`request.body.mock_file(тип, путь_к_файлу[, base64])` читает данные из указанного файла ресурсов и заменяет ими тело запроса; если последний булев аргумент равен `true`, содержимое файла сначала декодируется из base64.

## response.body.mock_file {#response-body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

`response.body.mock_file(тип, путь_к_файлу[, код_состояния[, base64]])` сразу отвечает содержимым файла ресурсов; код состояния можно опустить (по умолчанию 200), а если последний булев аргумент равен `true`, содержимое файла декодируется из base64. На него также распространяются ограничения строки для mock ответа.

## "${host}\n" {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

В строке в двойных кавычках `${имя-аргумента}` заменяется текстовым значением аргумента, причём числовые и булевы аргументы тоже переводятся в текстовую запись; `\${` даёт буквальное `${` и не считается ссылкой на аргумент. Экранирующие последовательности поддерживают `\n`, `\r`, `\t`, а остальные `\x` обрабатываются как сам символ `x`.

## `${host}` {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

Строка в обратных кавычках используется буквально и не разбирает ссылки на аргументы `${…}`; две обратные кавычки подряд обозначают один символ обратной кавычки. Путь скрипта и значения `tag` и `img_url` являются фиксированными строками, а строка в двойных кавычках без ссылок на аргументы действует так же, как строка в обратных кавычках.
