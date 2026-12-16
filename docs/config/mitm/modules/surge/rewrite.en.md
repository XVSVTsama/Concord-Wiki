# <span class="concord-new-title">URL, header and body rewrite and Map Local</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

The four sections on this page are each one kind of rewrite
line, with the syntax of [Rewrite lines](../../rewrite.md).
Each section's lines follow the configuration's own lines in
the corresponding list, in module order and then line order.
Omitting a section leaves the corresponding configuration
list unchanged.

| Section | Configuration list | Matching lines |
|---|---|---|
| `[URL Rewrite]` | `mitm.url-rewrite` | The first |
| `[Header Rewrite]` | `mitm.header-rewrite` | All, in order |
| `[Body Rewrite]` | `mitm.body-rewrite` | All, in order |
| `[Map Local]` | `mitm.map-local` | The first |

## <span class="concord-new-field">URL rewrite section ([URL Rewrite])</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

Each line has the syntax of `url-rewrite` in
[Rewrite lines](../../rewrite.md#url-rewrite): a URL regular
expression, a replacement URL, and an action; the action
omitted is `header`, and a reject action holds the
replacement URL's place with `_`. The lines enter the
configuration's `mitm.url-rewrite` after its own lines, and
only the first matching line runs. After a `header` rewrite,
`[Map Local]` judges the new URL; a rejection or redirect
answers directly.

## <span class="concord-new-field">Header rewrite section ([Header Rewrite])</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

Each line has the syntax of `header-rewrite` in
[Rewrite lines](../../rewrite.md#header-rewrite): a direction
prefix, a URL regular expression, and a header action; the
direction prefix omitted is `http-request`. The lines enter
the configuration's `mitm.header-rewrite` after its own
lines, and all matching lines run in order, later lines
seeing the headers earlier lines changed. Request header
rewrite comes before URL rewrite, and response header
rewrite before response body rewrite.

## <span class="concord-new-field">Body rewrite section ([Body Rewrite])</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

Each line has the syntax of `body-rewrite` in
[Rewrite lines](../../rewrite.md#body-rewrite), with the
direction prefix required: in the regular-expression form,
body expressions and replacements come in pairs; in the jq
form, the direction prefix carries a `-jq` suffix followed
by a jq expression. The lines enter the configuration's
`mitm.body-rewrite` after its own lines, and all matching
lines run in order, later lines seeing the body earlier
lines changed.

## <span class="concord-new-field">Local file mapping section ([Map Local])</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
```

Each line has the syntax of `map-local` in
[Rewrite lines](../../rewrite.md#map-local): a URL regular
expression and the `data-type`, `data`, `status-code`, and
`header` parameters; `data-type` omitted is `file` and
`status-code` omitted is 200. The lines enter the
configuration's `mitm.map-local` after its own lines, and
only the first matching line runs; the request does not go
upstream.

When the data is a file, a `data` written as a URL takes its
content from that URL (fetched in the background), and a
`data` written as a relative path takes the corresponding
file in `attachments`.
