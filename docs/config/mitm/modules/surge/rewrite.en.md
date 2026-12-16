# <span class="concord-new-title">URL, header and body rewrite and Map Local</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

Each section's lines follow the configuration's own lines in the corresponding list, in module order and then line order.

Omitting a section leaves the corresponding configuration list unchanged.

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

### <span class="concord-new-title">Action omitted</span>

```text
[URL Rewrite]
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

The action omitted is `header`.

### <span class="concord-new-title">Reject actions</span>

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

A reject action holds the replacement URL's place with `_`.

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.url-rewrite` after its own lines.

Only the first matching line runs.

### <span class="concord-new-title">After a `header` rewrite</span>

After a `header` rewrite, `[Map Local]` judges the new URL.

A rejection or redirect answers directly.

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

### <span class="concord-new-title">Direction prefix omitted</span>

```text
[Header Rewrite]
^https://api\.example\.com/ header-add X-Client concord
```

The direction prefix omitted is `http-request`.

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.header-rewrite` after its own lines.

All matching lines run in order, later lines seeing the headers earlier lines changed.

### <span class="concord-new-title">Order with URL and body rewrite</span>

Request header rewrite comes before URL rewrite.

Response header rewrite comes before response body rewrite.

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

The direction prefix is required.

### <span class="concord-new-title">Regular-expression form</span>

```text
[Body Rewrite]
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-title">jq form</span>

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.body-rewrite` after its own lines.

All matching lines run in order, later lines seeing the body earlier lines changed.

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

- `data-type`
- `data`
- `status-code`
- `header`

### <span class="concord-new-title">Parameters omitted</span>

`data-type` omitted is `file`.

`status-code` omitted is 200.

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.map-local` after its own lines.

Only the first matching line runs; the request does not go upstream.

### <span class="concord-new-title">Source of file data</span>

```text
[Map Local]
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
^https://cdn\.example\.com/app\.js data=app.js
```

When the data is a file, a `data` written as a URL takes its content from that URL, fetched in the background.

A `data` written as a relative path takes the corresponding file in `attachments`.
