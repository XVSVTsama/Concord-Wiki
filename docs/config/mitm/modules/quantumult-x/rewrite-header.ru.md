---
description: "Перезапись Quantumult X в MITM Concord: типы request-header и response-header."
---

# <span class="concord-new-title">`request-header` / `response-header`</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-title">`request-header`</span> {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### <span class="concord-new-title">Пробелы</span> {#request-header-spaces}

Оба могут содержать пробелы; выражение — текст перед первым разделителем `request-header `.

### <span class="concord-new-title">Если опущено</span> {#request-header-omitted}

Выражение обязательно; замена может быть пустой, и тогда совпавший текст удаляется.

### <span class="concord-new-title">Направление запроса `mitm.header-rewrite`</span> {#request-header-target}

Попадает в направление запроса `mitm.header-rewrite`; выполняется на стадии перезаписи заголовков запроса, до перезаписи URL.

### <span class="concord-new-title">Область замены</span> {#request-header-scope}

Выражение делает замену по всему тексту заголовков запроса, строка запроса и все заголовки; заменяются все совпадения, а замена может ссылаться на группы захвата.

### <span class="concord-new-title">Что может меняться</span> {#request-header-changes}

Так могут меняться метод, путь и заголовки; целевой хост остаётся исходным.

### <span class="concord-new-title">Порядок выполнения</span> {#request-header-order}

## <span class="concord-new-title">`response-header`</span> {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### <span class="concord-new-title">Пробелы</span> {#response-header-spaces}

### <span class="concord-new-title">Если опущено</span> {#response-header-omitted}

### <span class="concord-new-title">Направление ответа `mitm.header-rewrite`</span> {#response-header-target}

Попадает в направление ответа `mitm.header-rewrite`; выполняется на стадии перезаписи заголовков ответа, до перезаписи тела ответа; выражение и замена могут содержать пробелы, замена может быть пустой.

### <span class="concord-new-title">Область замены</span> {#response-header-scope}

Выражение делает замену по всему тексту заголовков ответа, строка статуса и все заголовки; заменяются все совпадения, а замена может ссылаться на группы захвата.

### <span class="concord-new-title">Что может меняться</span> {#response-header-changes}

Так могут меняться код статуса и заголовки.

### <span class="concord-new-title">Порядок выполнения</span> {#response-header-order}
