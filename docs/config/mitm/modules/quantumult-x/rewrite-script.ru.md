---
description: "Перезапись Quantumult X в MITM Concord: типы script-request-header, script-request-body, script-response-header, script-response-body, script-echo-response и script-analyze-echo-response."
---

# Типы скриптов

Quantumult X предоставляет шесть типов скриптовой перезаписи, которые запускают скрипт на стадии запроса или ответа — у заголовков или тела сообщения. Все они попадают в `mitm.script` и используют общие правила чтения пути скрипта, имени, объекта тела и тайм-аута.

## Путь скрипта {#rewrite-script-path}

Первое поле, отделённое пробелом после имени типа, — путь скрипта; он обязателен: это либо удалённый URL, либо относительный путь во вложении модуля. Остальные поля той же строки, разделённые пробелами, отбрасываются.

## Имя скрипта {#rewrite-script-name}

Имя скрипта берётся из части пути с именем файла; перед этим из пути удаляются `?` или `#` и всё, что идёт после них.

## `mitm.script` {#rewrite-script-target}

Все строки скриптов в итоге попадают в список `mitm.script`.

## Внутри одной стадии {#rewrite-script-stage}

На одной стадии запроса или ответа выполняется первый скрипт, у которого совпали и регулярное выражение URL, и условие на заголовки; остальные совпавшие скрипты больше не выполняются.

## body {#rewrite-script-body}

`body` в скрипте — строка, если тело является UTF-8, иначе — массив байтов `Uint8Array`.

## bodyBytes {#rewrite-script-bodybytes}

`bodyBytes` всегда является `ArrayBuffer` и позволяет работать с двоичными данными напрямую. В теле, возвращаемом `$done`, можно указать `body` или `bodyBytes`; если указаны оба и `body` совпадает с исходным телом, используется `bodyBytes`.

## Тайм-аут выполнения {#rewrite-script-timeout}

Тайм-аут выполнения скрипта по умолчанию — 5 секунд; дополнительное поле `timeout` в строке скрипта отбрасывается как лишнее поле, разделённое пробелами, и тайм-аут не меняет.

## `script-request-header` {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### Путь скрипта {#script-request-header-path}

Обязателен; берётся первое поле после имени типа, отделённое пробелом; правило то же, что в разделе «Путь скрипта» в начале страницы.

### Когда выполняется {#script-request-header-when}

Выполняется до отправки запроса, когда пришли заголовки запроса; тела запроса на этот момент ещё нет, поэтому `$request.body` не появляется.

### Результат `$done` {#script-request-header-done}

`$done` может переписать URL и заголовки запроса, а также напрямую вернуть ответ или прервать запрос.

## `script-request-body` {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### Путь скрипта {#script-request-body-path}

Обязателен, правило то же, что в разделе «Путь скрипта» в начале страницы.

### Когда выполняется {#script-request-body-when}

Выполняется до отправки запроса; полное тело запроса находится в `$request.body`; при пустом теле это свойство не появляется.

### Результат `$done` {#script-request-body-done}

`$done` может переписать URL, заголовки и тело запроса, а также напрямую вернуть ответ или прервать запрос.

## `script-response-header` {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### Путь скрипта {#script-response-header-path}

Обязателен, правило то же, что в разделе «Путь скрипта» в начале страницы.

### Когда выполняется {#script-response-header-when}

Выполняется, когда пришли заголовки ответа, а тело ещё не прочитано; в этот момент `$response.body` не появляется.

### Объекты контекста {#script-response-header-vars}

Скрипту доступны одновременно `$request` и `$response`: `$request` — исходный запрос без тела, а `$response` предоставляет код статуса и заголовки ответа.

### Результат `$done` {#script-response-header-done}

`$done` может изменить код статуса и заголовки ответа, а также прервать ответ.

## `script-response-body` {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### Путь скрипта {#script-response-body-path}

Обязателен, правило то же, что в разделе «Путь скрипта» в начале страницы.

### Когда выполняется {#script-response-body-when}

Выполняется после возврата ответа и до передачи клиенту; полное тело ответа находится в `$response.body`, при пустом теле это свойство не появляется; `$request` предоставляется так же, как в `script-response-header`.

### Объекты контекста {#script-response-body-vars}

`$request` — исходный запрос без тела; `$response` содержит код статуса, заголовки и тело ответа, а читать тело можно через `$response.body` или `$response.bodyBytes`.

### Результат `$done` {#script-response-body-done}

`$done` может изменить код статуса, заголовки и тело ответа, а также прервать ответ.

## `script-echo-response` {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### Путь скрипта {#script-echo-response-path}

Обязателен, правило то же, что в разделе «Путь скрипта» в начале страницы.

### Когда выполняется {#script-echo-response-when}

Выполняется на стадии запроса, когда пришли заголовки запроса, и скрипт генерирует ответ; после того как скрипт выдал ответ, запрос не отправляется наверх.

### `$request.body` {#script-echo-response-body}

В этот момент тело ещё не прочитано, поэтому `$request.body` не появляется.

## `script-analyze-echo-response` {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### Путь скрипта {#script-analyze-echo-response-path}

Обязателен, правило то же, что в разделе «Путь скрипта» в начале страницы.

### Когда выполняется {#script-analyze-echo-response-when}

Тоже выполняется на стадии запроса, и скрипт генерирует ответ, но выполняется только после получения полного тела запроса; после того как скрипт выдал ответ, запрос не отправляется наверх.

### Отличие от `script-echo-response` {#script-analyze-echo-response-diff}

Разница в том, что он ждёт полное тело запроса: тело запроса находится в `$request.body`, а при пустом теле это свойство не появляется.
