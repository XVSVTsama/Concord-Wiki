# <span class="concord-new-title">Перезаписи</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

```text
<регулярное выражение URL> url <тип> …
<регулярное выражение URL> <регулярное выражение заголовков запроса> url-and-header <тип> …
```

### <span class="concord-new-title">Регистр типов</span> {#type-case}

Типы не зависят от регистра.

### <span class="concord-new-title">Регулярное выражение URL</span> {#url-regex}

Регулярное выражение URL не содержит пробелов; оно совпадает, когда совпадает с любой частью полного URL.

### <span class="concord-new-title">Регистр выражений</span> {#regex-case}

Выражения по умолчанию учитывают регистр; `(?i)` делает выражение независимым от регистра.

### <span class="concord-new-title">Куда попадают типы</span> {#rewrite-targets}

Типы попадают в `mitm.url-rewrite`, `mitm.header-rewrite`, `mitm.body-rewrite`, `mitm.map-local` и `mitm.script`.

**перезапись заголовков запроса → перезапись URL и Map Local → перезапись тела запроса → скрипты запроса**

**перезапись заголовков ответа → перезапись тела ответа → скрипты ответа**

Порядок обработки — как у собственных строк профиля.

### <span class="concord-new-title">Выполняется только первая</span> {#first-only}

`url-rewrite` и `map-local` выполняют только первую совпавшую строку.

### <span class="concord-new-title">Выполняются все</span> {#all-run}

`header-rewrite` и `body-rewrite` выполняют все совпавшие строки в порядке списка; поздние строки видят то, что изменили ранние.

- [`url` / `url-and-header`](rewrite-url.md)
- [`reject` / `reject-200` / `reject-img` / `reject-dict` / `reject-array`](rewrite-reject.md)
- [`302` / `307`](rewrite-redirect.md)
- [`request-header` / `response-header`](rewrite-header.md)
- [`request-body` / `response-body` / `jsonjq-request-body` / `jsonjq-response-body`](rewrite-body.md)
- [`echo-response`](rewrite-echo-response.md)
- [`script-request-header` / `script-request-body` / `script-response-header` / `script-response-body` / `script-echo-response` / `script-analyze-echo-response`](rewrite-script.md)
