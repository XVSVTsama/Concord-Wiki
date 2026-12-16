---
description: "Перезапись Quantumult X в MITM Concord: типы request-body, response-body, jsonjq-request-body и jsonjq-response-body."
---

# <span class="concord-new-title">`request-body` / `response-body` / `jsonjq-request-body` / `jsonjq-response-body`</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-title">`request-body`</span> {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### <span class="concord-new-title">Пробелы</span> {#request-body-spaces}

### <span class="concord-new-title">Если опущено</span> {#request-body-omitted}

### <span class="concord-new-title">Направление запроса `mitm.body-rewrite`</span> {#request-body-target}

Попадает в направление запроса `mitm.body-rewrite`; выполняется на стадии перезаписи тела запроса; выражение и замена могут содержать пробелы, замена может быть пустой.

### <span class="concord-new-title">Позиция стадии</span> {#request-body-stage}

Стоит после перезаписи URL и Map Local; стоит до скриптов запроса.

### <span class="concord-new-title">Область замены</span> {#request-body-scope}

Выражение делает замену по телу запроса; заменяются все совпадения, а замена может ссылаться на группы захвата.

### <span class="concord-new-title">`^`, `$` и `.`</span> {#request-body-anchors}

`^` и `$` совпадают с началами и концами строк; `.` не переходит через строки.

### <span class="concord-new-title">Сжатое тело</span> {#request-body-compressed}

Сжатое тело участвует в декодированном виде; переписанное тело — текст UTF-8 без `Content-Encoding`.

### <span class="concord-new-title">Порядок выполнения</span> {#request-body-order}

## <span class="concord-new-title">`response-body`</span> {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### <span class="concord-new-title">Пробелы</span> {#response-body-spaces}

### <span class="concord-new-title">Если опущено</span> {#response-body-omitted}

### <span class="concord-new-title">Направление ответа `mitm.body-rewrite`</span> {#response-body-target}

Попадает в направление ответа `mitm.body-rewrite`; выполняется на стадии перезаписи тела ответа.

### <span class="concord-new-title">Позиция стадии</span> {#response-body-stage}

Стоит после перезаписи заголовков ответа; стоит до скриптов ответа.

### <span class="concord-new-title">Область замены</span> {#response-body-scope}

Выражение делает замену по телу ответа; в остальном — как `request-body`.

## <span class="concord-new-title">`jsonjq-request-body`</span> {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### <span class="concord-new-title">Выражение jq</span> {#jsonjq-request-body-expr}

Значение — одно выражение jq, весь текст после типа, может содержать пробелы; когда всё выражение обёрнуто в пару одинарных или двойных кавычек, кавычки снимаются.

### <span class="concord-new-title">Если опущено</span> {#jsonjq-request-body-omitted}

Выражение обязательно; выражения по умолчанию нет.

### <span class="concord-new-title">Форма jq направления запроса `mitm.body-rewrite`</span> {#jsonjq-request-body-target}

Попадает в форму jq направления запроса `mitm.body-rewrite`; выполняется на стадии перезаписи тела запроса.

### <span class="concord-new-title">Тело</span> {#jsonjq-request-body-body}

Тело запроса — одно значение JSON; первое значение, выданное выражением, становится новым телом.

### <span class="concord-new-title">Без вывода</span> {#jsonjq-request-body-no-output}

Без вывода тело остаётся как было.

### <span class="concord-new-title">Порядок выполнения</span> {#jsonjq-request-body-order}

## <span class="concord-new-title">`jsonjq-response-body`</span> {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### <span class="concord-new-title">Выражение jq</span> {#jsonjq-response-body-expr}

### <span class="concord-new-title">Если опущено</span> {#jsonjq-response-body-omitted}

### <span class="concord-new-title">Форма jq направления ответа `mitm.body-rewrite`</span> {#jsonjq-response-body-target}

Попадает в форму jq направления ответа `mitm.body-rewrite`; выполняется на стадии перезаписи тела ответа.

### <span class="concord-new-title">Тело</span> {#jsonjq-response-body-body}

Тело ответа — одно значение JSON; первое значение, выданное выражением, становится новым телом; выражение, опущение и отсутствие вывода — как в `jsonjq-request-body`.

### <span class="concord-new-title">Без вывода</span> {#jsonjq-response-body-no-output}

### <span class="concord-new-title">Порядок выполнения</span> {#jsonjq-response-body-order}
