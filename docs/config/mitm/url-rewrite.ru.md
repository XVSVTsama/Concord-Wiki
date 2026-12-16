---
description: "Строка перезаписи url-rewrite MITM в Concord: замена URL, перенаправления и действия отклонения."
---

# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

Выполняется только первая совпавшая строка. Имена действий признаются
только в нижнем регистре.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1
```

Действие по умолчанию `header`, переписать URL и продолжать отправку

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

```text
^https://ads\.example\.com/ reject-dict
```

```text
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
```

`_` — заполнитель на месте URL замены, эффект тот же

```text
^https://api\.example\.com/config url reject-dict
```

```text
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

Выполняется, когда совпадают и URL, и текст заголовков запроса

## <span class="concord-new-field">Область замены</span> {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

URL замены заменяет только совпавшую часть, несовпавший текст до и после сохраняется. Могут использоваться ссылки на группы захвата.

## <span class="concord-new-field">Действия с URL замены</span> {#url-rewrite-with-replacement}

- `header`
- `302`
- `307`

URL замены обязателен и не равен `_`.

## <span class="concord-new-field">Действия отклонения</span> {#url-rewrite-reject-actions}

```text
^https://tracker\.example\.com/ _ reject
```

Действия отклонения не несут URL замены.

## <span class="concord-new-field">После header</span> {#after-header-action}

После перезаписи `header` совпадение Map Local проверяется по новому URL. `url-rewrite` повторно не выполняется.

## <span class="concord-new-field">После отклонения или перенаправления</span> {#after-reject-or-redirect}

Отклонения и перенаправления отвечают напрямую. Map Local и последующие этапы больше не выполняются.

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header</span> {#header}

Переписать URL запроса и продолжать отправку, не уведомляя клиента

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## <span class="concord-new-field">302</span> {#302}

Ответить 302, `Location` — URL замены, тело пустое

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

## <span class="concord-new-field">307</span> {#307}

Ответить 307, в остальном как `302`

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

## <span class="concord-new-field">reject</span> {#reject}

Ответить пустым ответом 404, наверх не отправлять

```text
^https://tracker\.example\.com/ _ reject
```

## <span class="concord-new-field">reject-200</span> {#reject-200}

Ответить пустым ответом 200

```text
^https://api\.example\.com/ _ reject-200
```

## <span class="concord-new-field">reject-img</span> {#reject-img}

Ответить 200 с GIF 1×1, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-img
```

## <span class="concord-new-field">reject-tinygif</span> {#reject-tinygif}

Ответить 200 с GIF 1×1, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-tinygif
```

## <span class="concord-new-field">reject-dict</span> {#reject-dict}

Ответить 200 с `{}`, `Content-Type: application/json`

```text
^https://ads\.example\.com/ reject-dict
```

## <span class="concord-new-field">reject-array</span> {#reject-array}

Ответить 200 с `[]`, `Content-Type: application/json`

```text
^https://ads\.example\.com/list reject-array
```
