# Перезапись (устаревший синтаксис) {#rewrite-legacy}

```text
<URL 正则> [-|_] <动作> <值…>
```

Старая строка `[Rewrite]` начинается с регулярного выражения URL, за которым могут следовать разделитель и действие. Она применяется к открытому HTTP и уже расшифрованному HTTPS и до сопоставления с правилами перезаписывает запрос или сразу отвечает: действия, перезаписывающие URL, продолжают запрос с новым адресом, а действия перенаправления и отказа сразу завершают запрос, больше не обращаясь к вышестоящему серверу.

## "hello world" {#double-quotes}

```text
^https://api\.example\.com/config mock-response-body data="hello world"
```

Двойные кавычки объединяют значение с пробелами в одно целое, сами кавычки в значение не входят; внутри двойных кавычек `\"` обозначает буквальную двойную кавычку.

## 'hello world' {#single-quotes}

```text
^https://api\.example\.com/config mock-response-body data='hello world'
```

Одинарные кавычки действуют как обёртка только в начале поля или после `=`, так же объединяя значение с пробелами в один аргумент.

## - {#separator}

```text
^https://api\.example\.com/ - reject
```

`-` между регулярным выражением и действием служит только разделителем и действию не передаётся; после него должно стоять настоящее действие.

## _ {#separator-underscore}

```text
^https://api\.example\.com/ _ REJECT
```

`_` — такой же разделитель, как `-`. Имена действий не зависят от регистра, например `REJECT` и `reject` равнозначны; действие отказа при совпадении сразу отвечает и больше не отправляет запрос выше.

## reject {#reject}

```text
^https://ads\.example\.com/ reject
```

При совпадении завершает запрос кодом 404 и пустым телом, не отправляя его выше.

## reject-drop {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

В строке перезаписи он даёт такой же пустой ответ 404, как `reject`, и это не то же самое, что молчаливый сброс соединения в фильтрующих правилах.

## reject-no-drop {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

Обрабатывается так же, как пустой ответ 404 у `reject`; в перезаписи поведение не отличается от `reject-drop`.

## reject-200 {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

Отвечает кодом 200 и пустым телом.

## reject-img {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

Возвращает GIF 1×1 с кодом 200 и заголовком `Content-Type: image/gif`.

## reject-tinygif {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

Как и `reject-img`, возвращает код 200 и GIF 1×1.

## reject-dict {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

Возвращает код 200, тело `{}` и тип содержимого `application/json`.

## reject-array {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

Возвращает код 200, тело `[]` и тип содержимого `application/json`.

## reject-video {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

Возвращает код 200 с пустым телом и типом содержимого `video/mp4`.

Запись вида `$1` в цели перенаправления и перезаписи ссылается на группы захвата регулярного выражения URL.

## ^https://old\.example\.com/(.*) https://new.example.com/$1 302 {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

Имя действия можно записать после целевой строки, например сначала регулярное выражение и цель, а в конце код состояния.

## ^https://old\.example\.com/(.*) https://new.example.com/$1 {#target-only}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
```

Если указаны только регулярное выражение и цель без действия, применяется действие `header`: адрес запроса перезаписывается, и запрос отправляется дальше.

## 302 {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

При совпадении сразу возвращает 302, `Location` получает адрес после подстановки в целевую строку; запрос не отправляется выше по исходному URL.

## 307 {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

Поведение такое же, как у `302`, только код состояния — 307.

## header {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
^https://old\.example\.com/(.*) https://new.example.com/$1
```

Это действие заменяет URL запроса целевой строкой и запрашивает вышестоящий сервер по новому URL. Имя действия можно записать после цели; если указана только цель, результат тот же.

## url {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

Это другой вариант записи, по смыслу совпадающий с формой `url` в разделе [Строки перезаписи](../../url-rewrite.md#url-rewrite).

Действия над заголовками и телом могут иметь префикс `request-` или `response-`, ограничивающий их направлением запроса или ответа соответственно; без префикса они по умолчанию применяются к запросу. Если в одной строке записано несколько групп действий, они по порядку записи обрабатывают одно и то же сообщение.

## request- {#request-prefix}

```text
^https://api\.example\.com/ request-header-add X-Env prod
```

Префикс `request-` ограничивает следующие за ним действия над заголовками запросом.

## response- {#response-prefix}

```text
^https://api\.example\.com/ response-header-add X-Env prod
```

Префикс `response-` ограничивает следующие за ним действия над заголовками ответом.

## Без префикса {#no-prefix}

```text
^https://api\.example\.com/ header-add X-Env prod
```

Без префикса действия над заголовками действуют на заголовки запроса.

## header-add {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

При совпадении перечисленные пары имени и значения заголовка добавляются к заголовкам сообщения; если заголовок с таким именем уже есть, старое значение сохраняется, а новое отправляется вместе с ним как дополнительное значение.

## header-replace {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

При совпадении значение уже существующего заголовка с этим именем заменяется заданным значением; если такого заголовка в сообщении нет, он не добавляется.

## header-del {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

При совпадении перечисленные заголовки удаляются; отсутствовавшие заголовки не затрагиваются.

## header-replace-regex {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

При совпадении значение заголовка с этим именем заменяется по регулярному выражению, а `$1` и подобные в строке замены ссылаются на группы захвата этого регулярного выражения; если заголовка нет, ничего не делается.

В одной строке можно записать несколько пар замен по регулярному выражению или несколько групп правки JSON; они по порядку записи применяются к одному и тому же телу.

## request- {#request-body-prefix}

```text
^https://api\.example\.com/ request-body-json-del data.ads
```

Префикс тела `request-` ограничивает действие телом запроса.

## response- {#response-body-prefix}

```text
^https://api\.example\.com/ response-body-json-del data.ads
```

Префикс тела `response-` ограничивает действие телом ответа.

## Без префикса {#no-body-prefix}

```text
^https://api\.example\.com/ body-json-del data.ads
```

Без префикса действия над телом по умолчанию изменяют тело запроса.

## data.ads[0] {#key-path}

```text
^https://api\.example\.com/ response-body-json-add data.ads[0] true $.data.level 3
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.note "text"
^https://api\.example\.com/ response-body-json-add data.note hello\x20world
```

Значение после пути ключа сначала пытаются разобрать как JSON, поэтому числа, логические значения, `null`, объекты, массивы и строки в кавычках сохраняют соответствующий тип JSON; то, что не удаётся разобрать как JSON, становится строкой. В строке `\xNN` обозначает соответствующий байт, например `\x20` — пробел.

Путь ключа разделяет ключи точками и выбирает элементы массива через `[n]`; `$.` в начале пути означает начало от корня тела и при разборе отбрасывается.

## body-replace-regex {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

При совпадении к телу по порядку записи применяется каждая пара замен по регулярному выражению; в строке замены каждой пары `$1` и подобные ссылаются на группы захвата регулярного выражения этой пары.

## body-json-jq {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

При совпадении JSON-данные в теле преобразуются заданным выражением jq. Если выражение заключено ровно в одну пару кавычек, она сначала снимается, а затем выражение передаётся jq на разбор.

## body-json-add {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

При совпадении каждое значение записывается по соответствующему пути ключа: отсутствующий путь создаётся, а существующее значение перезаписывается новым.

## body-json-replace {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

При совпадении новое значение записывается только по уже существующему пути ключа с текущим значением не `null`; пары с отсутствующим путём или значением `null` остаются без изменений, а остальные обрабатываются дальше.

## body-json-del {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

При совпадении удаляются все перечисленные пути ключей.

Оба действия mock используют аргументы вида `ключ=значение`, имена аргументов не зависят от регистра, а при повторе действует последнее значение. `mock-request-body` заменяет тело запроса, отправляемого выше, заданными данными, а `mock-response-body` сразу отвечает данными.

## mock-request-body {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

При совпадении тело запроса заменяется данными из аргументов и после установки типа содержимого по `data-type` отправляется выше; это действие не использует аргумент кода состояния.

## mock-response-body {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

При совпадении сразу формирует ответ из данных из аргументов, не обращаясь выше; `status-code` определяет код состояния (по умолчанию 200), а `data-type` — тип содержимого.

## data-type {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` задаёт тип содержимого тела, при сравнении регистр не учитывается, по умолчанию — `text`. Допустимые значения: `json`, `text`, `text/event-stream`, `css`, `html`, `javascript`, `plain`, `png`, `gif`, `jpeg`, `tiff`, `svg`, `mp4` и `form-data`.

Каждое значение соответствует фиксированному `Content-Type`: например, `json` — `application/json`, `text` и `plain` — `text/plain; charset=utf-8`; `css`, `html` и `javascript` также имеют параметр кодировки UTF-8, а остальные типы медиа соответствуют стандартным типам по расширению.

## data {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
^https://api\.example\.com/config mock-response-body data-type=text data="hello world"
```

`data` — встроенное содержимое тела, по умолчанию пустое; если содержимое содержит пробелы, его заключают в кавычки, чтобы объединить в одно значение.

## data-path {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
^https://api\.example\.com/logo mock-response-body data-type=png data-path=logo.txt mock-data-is-base64=true
```

`data-path` задаёт путь к файлу с телом. Если он указан, напрямую используется содержимое этого файла, а `data` игнорируется. Если одновременно указан `mock-data-is-base64=true`, текст файла декодируется из base64, и именно результат декодирования становится телом.

## mock-data-is-base64 {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

`mock-data-is-base64` принимает только `true` (без учёта регистра); в этом случае содержимое `data` или `data-path` сначала декодируется из base64, а затем считается фактическим телом. Если аргумент опущен или записано другое значение, данные используются как есть.

## status-code {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` задаёт код состояния ответа `mock-response-body`, допустимый диапазон — 200–599, по умолчанию 200; `mock-request-body` игнорирует этот аргумент.
