---
description: "Concord MITM rewrite line url-rewrite: URL replacement, redirects, and reject actions."
---

# url-rewrite {#url-rewrite}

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

`url-rewrite` runs only the first matching rule. Action names are case-sensitive and must be lowercase; when the action is omitted, it defaults to `header`, which rewrites the request target to the replacement URL and continues sending. Reject actions do not need a replacement URL; `_` may be used as a placeholder. With `url-and-header`, the rule runs only when both the URL and the request header text match.

## Replacement scope {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

A URL rewrite replaces only the first matched segment; unmatched content before and after it is kept as-is. Capture groups may be referenced in the replacement text.

## Actions with a replacement URL {#url-rewrite-with-replacement}

`header`, `302`, and `307` all require a valid replacement URL, and `_` cannot be used.

## Actions without a replacement URL {#url-rewrite-reject-actions}

`reject`, `reject-200`, `reject-img`, `reject-tinygif`, `reject-dict`, and `reject-array` do not use a replacement URL; they generate a response directly.

## After header {#after-header-action}

After the `header` action rewrites the target, subsequent Map Local matching is evaluated against the new URL; the `url-rewrite` list itself is not run again.

## After a reject or redirect {#after-reject-or-redirect}

Reject and redirect actions generate a response immediately; Map Local, request body processing, and subsequent stages no longer run.

## header {#header}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Only rewrites the request target to the replacement URL and continues sending; the client receives no redirect or any other indication.

## 302 {#302}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

Returns status code 302 directly, with `Location` set to the replacement URL and an empty body.

## 307 {#307}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

Returns status code 307 directly, with `Location` also set to the replacement URL and an empty body.

## reject {#reject}

```text
^https://tracker\.example\.com/ _ reject
```

Returns an empty response with status code 404; the request is not sent upstream.

## reject-200 {#reject-200}

```text
^https://api\.example\.com/ _ reject-200
```

Returns an empty response with status code 200.

## reject-img {#reject-img}

```text
^https://ads\.example\.com/banner reject-img
```

Returns 200 with a 1×1 GIF image as the body and `Content-Type: image/gif`.

## reject-tinygif {#reject-tinygif}

```text
^https://ads\.example\.com/banner reject-tinygif
```

`reject-tinygif` is the same as `reject-img`: it returns 200 with a 1×1 GIF and `Content-Type: image/gif`.

## reject-dict {#reject-dict}

```text
^https://ads\.example\.com/ reject-dict
```

Returns 200 with `{}` as the body and `Content-Type: application/json`.

## reject-array {#reject-array}

```text
^https://ads\.example\.com/list reject-array
```

Returns 200 with `[]` as the body and `Content-Type: application/json`.
