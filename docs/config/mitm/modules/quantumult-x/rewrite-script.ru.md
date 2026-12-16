---
description: "Перезапись Quantumult X в MITM Concord: типы script-request-header, script-request-body, script-response-header, script-response-body, script-echo-response и script-analyze-echo-response."
---

# <span class="concord-new-title">`script-request-header` / `script-request-body` / `script-response-header` / `script-response-body` / `script-echo-response` / `script-analyze-echo-response`</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-title">Путь скрипта</span> {#rewrite-script-path}

Первое поле параметра скриптового типа — путь скрипта, обязательный: удалённый URL или относительный путь (вложение модуля).

## <span class="concord-new-title">Имя скрипта</span> {#rewrite-script-name}

Имя скрипта — часть пути с именем файла; всё после `?` или `#` в пути в имя не входит.

## <span class="concord-new-title">`mitm.script`</span> {#rewrite-script-target}

Скрипты попадают в `mitm.script`.

## <span class="concord-new-title">Внутри одной стадии</span> {#rewrite-script-stage}

Внутри одной стадии выполняется первая строка, у которой совпали и шаблон, и условие на заголовки; остальные не выполняются.

## <span class="concord-new-title">`body` и `bodyBytes`</span> {#rewrite-script-body}

В скрипте `body` — строка, байты, когда не UTF-8; рядом — `bodyBytes`.

## <span class="concord-new-title">Тайм-аут выполнения</span> {#rewrite-script-timeout}

Тайм-аут выполнения по умолчанию — 5 секунд.

## <span class="concord-new-title">`script-request-header`</span> {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-request-header-path}

### <span class="concord-new-title">Когда выполняется</span> {#script-request-header-when}

Выполняется до отправки запроса, когда пришли заголовки запроса; `$request.body` не появляется.

### <span class="concord-new-title">Результат `$done`</span> {#script-request-header-done}

Результат `$done` может изменить URL и заголовки запроса; он может также ответить напрямую ответом или прервать запрос.

## <span class="concord-new-title">`script-request-body`</span> {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-request-body-path}

### <span class="concord-new-title">Когда выполняется</span> {#script-request-body-when}

Выполняется до отправки запроса; полное тело запроса — в `$request.body`; при пустом теле свойство не появляется.

### <span class="concord-new-title">Результат `$done`</span> {#script-request-body-done}

Результат `$done` может изменить URL, заголовки и тело запроса; он может также ответить напрямую ответом или прервать запрос.

## <span class="concord-new-title">`script-response-header`</span> {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-response-header-path}

### <span class="concord-new-title">Когда выполняется</span> {#script-response-header-when}

Выполняется после возврата ответа, когда пришли заголовки ответа; `$response.body` не появляется.

### <span class="concord-new-title">`$request` и `$response`</span> {#script-response-header-vars}

В скрипте есть и `$request`, и `$response`; `$request` — исходный запрос, без тела.

### <span class="concord-new-title">Результат `$done`</span> {#script-response-header-done}

Результат `$done` может изменить код статуса и заголовки ответа; он может также прервать ответ.

## <span class="concord-new-title">`script-response-body`</span> {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-response-body-path}

### <span class="concord-new-title">Когда выполняется</span> {#script-response-body-when}

Выполняется после возврата ответа и до передачи клиенту; полное тело ответа — в `$response.body`; при пустом теле свойство не появляется; `$request` — как в `script-response-header`.

### <span class="concord-new-title">`$request` и `$response`</span> {#script-response-body-vars}

### <span class="concord-new-title">Результат `$done`</span> {#script-response-body-done}

Результат `$done` может изменить код статуса, заголовки и тело ответа; он может также прервать ответ.

## <span class="concord-new-title">`script-echo-response`</span> {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-echo-response-path}

### <span class="concord-new-title">Когда выполняется</span> {#script-echo-response-when}

Выполняется на фазе запроса, когда пришли заголовки запроса, и скрипт порождает ответ; запрос не идёт вверх по цепочке.

### <span class="concord-new-title">`$request.body`</span> {#script-echo-response-body}

`$request.body` не появляется.

## <span class="concord-new-title">`script-analyze-echo-response`</span> {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Путь скрипта</span> {#script-analyze-echo-response-path}

### <span class="concord-new-title">Когда выполняется</span> {#script-analyze-echo-response-when}

Выполняется на фазе запроса, и скрипт порождает ответ; запрос не идёт вверх по цепочке.

### <span class="concord-new-title">Отличие от `script-echo-response`</span> {#script-analyze-echo-response-diff}

Отличается ожиданием полного тела запроса; тело находится в `$request.body`; при пустом теле свойство не появляется.
