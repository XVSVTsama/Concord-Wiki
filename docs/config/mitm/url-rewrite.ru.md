---
description: "Строка перезаписи url-rewrite MITM в Concord: замена URL, перенаправления и действия отклонения."
---

# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
^https://ads\.example\.com/ reject-dict
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

Выполняется только первая совпавшая строка. Имена действий признаются только в нижнем регистре. Действие по умолчанию `header`, переписать URL и продолжать отправку `_` — заполнитель на месте URL замены, эффект тот же. Выполняется, когда совпадают и URL, и текст заголовков запроса

## <span class="concord-new-field">Область замены</span> {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

URL замены заменяет только совпавшую часть, несовпавший текст до и после сохраняется. Могут использоваться ссылки на группы захвата.

## <span class="concord-new-field">`header` / `302` / `307`</span> {#url-rewrite-with-replacement}

`header`, `302`, `307` URL замены обязателен и не равен `_`.

## <span class="concord-new-field">`reject` / `reject-200` / `reject-img` / `reject-tinygif` / `reject-dict` / `reject-array`</span> {#url-rewrite-reject-actions}

Эти действия не несут URL замены.

## <span class="concord-new-field">После header</span> {#after-header-action}

После перезаписи `header` совпадение Map Local проверяется по новому URL. `url-rewrite` повторно не выполняется.

## <span class="concord-new-field">После отклонения или перенаправления</span> {#after-reject-or-redirect}

Отклонения и перенаправления отвечают напрямую. Map Local и последующие этапы больше не выполняются.

## <span class="concord-new-field">header</span> {#header}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Переписать URL запроса и продолжать отправку, не уведомляя клиента

## <span class="concord-new-field">302</span> {#302}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

Ответить 302, `Location` — URL замены, тело пустое

## <span class="concord-new-field">307</span> {#307}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

Ответить 307, в остальном как `302`

## <span class="concord-new-field">reject</span> {#reject}

```text
^https://tracker\.example\.com/ _ reject
```

Ответить пустым ответом 404, наверх не отправлять

## <span class="concord-new-field">reject-200</span> {#reject-200}

```text
^https://api\.example\.com/ _ reject-200
```

Ответить пустым ответом 200

## <span class="concord-new-field">reject-img</span> {#reject-img}

```text
^https://ads\.example\.com/banner reject-img
```

Ответить 200 с GIF 1×1, `Content-Type: image/gif`

## <span class="concord-new-field">reject-tinygif</span> {#reject-tinygif}

```text
^https://ads\.example\.com/banner reject-tinygif
```

Ответить 200 с GIF 1×1, `Content-Type: image/gif`

## <span class="concord-new-field">reject-dict</span> {#reject-dict}

```text
^https://ads\.example\.com/ reject-dict
```

Ответить 200 с `{}`, `Content-Type: application/json`

## <span class="concord-new-field">reject-array</span> {#reject-array}

```text
^https://ads\.example\.com/list reject-array
```

Ответить 200 с `[]`, `Content-Type: application/json`
