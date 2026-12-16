---
description: "Concord MITM rewrite line url-rewrite: URL replacement, redirects, and reject actions."
---

# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

Only the first matching line runs. Action names are lowercase only.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1
```

The default action `header`: rewrite the URL and keep sending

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

`_` stands in for the replacement URL; same effect

```text
^https://api\.example\.com/config url reject-dict
```

```text
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

Runs when both the URL and the request header text match

## <span class="concord-new-field">Replacement scope</span> {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

The replacement URL replaces only the matched part; the unmatched text before and after is kept. Capture group references may be used.

## <span class="concord-new-field">Actions with a replacement URL</span> {#url-rewrite-with-replacement}

- `header`
- `302`
- `307`

The replacement URL is required and is not `_`.

## <span class="concord-new-field">Reject actions</span> {#url-rewrite-reject-actions}

```text
^https://tracker\.example\.com/ _ reject
```

Reject actions carry no replacement URL.

## <span class="concord-new-field">After header</span> {#after-header-action}

After a `header` rewrite, Map Local matching is judged against the new URL. `url-rewrite` does not run again.

## <span class="concord-new-field">After a reject or redirect</span> {#after-reject-or-redirect}

Rejects and redirects answer directly. Map Local and the later stages no longer run.

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header</span> {#header}

Rewrite the request URL and keep sending, without telling the client

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## <span class="concord-new-field">302</span> {#302}

Answer 302, with `Location` set to the replacement URL and an empty body

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

## <span class="concord-new-field">307</span> {#307}

Answer 307; otherwise the same as `302`

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

## <span class="concord-new-field">reject</span> {#reject}

Answer with a 404 empty response; nothing goes upstream

```text
^https://tracker\.example\.com/ _ reject
```

## <span class="concord-new-field">reject-200</span> {#reject-200}

Answer with a 200 empty response

```text
^https://api\.example\.com/ _ reject-200
```

## <span class="concord-new-field">reject-img</span> {#reject-img}

Answer 200 with a 1×1 GIF, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-img
```

## <span class="concord-new-field">reject-tinygif</span> {#reject-tinygif}

Answer 200 with a 1×1 GIF, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-tinygif
```

## <span class="concord-new-field">reject-dict</span> {#reject-dict}

Answer 200 with `{}`, `Content-Type: application/json`

```text
^https://ads\.example\.com/ reject-dict
```

## <span class="concord-new-field">reject-array</span> {#reject-array}

Answer 200 with `[]`, `Content-Type: application/json`

```text
^https://ads\.example\.com/list reject-array
```
