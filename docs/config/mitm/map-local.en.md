---
description: "Concord MITM rewrite line map-local: answer a matching URL with fixed data without sending the request upstream."
---

# <span class="concord-new-title">map-local</span> <span class="concord-new-badge">✦ New in Concord</span> {#map-local}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Only the first matching line runs, and the request does not go upstream.

```text
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

## <span class="concord-new-field">Parameter form</span> {#map-local-parameter-form}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Parameters may be in any order, and parameter names are case-insensitive.

## <span class="concord-new-field">Same parameter several times</span> {#map-local-duplicate-parameter}

When the same parameter appears several times, the last one is the one that takes effect.

## <span class="concord-new-field">data-type</span> {#data-type}

`text`, `json`, `base64`, `tiny-gif`, `file`, lowercase only; default `file`

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">text</span> {#data-type-text}

A text body, answered as written. Default `Content-Type`: `text/plain; charset=utf-8`.

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

### <span class="concord-new-field">json</span> {#data-type-json}

A text body, answered as written. Default `Content-Type`: `application/json`.

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">base64</span> {#data-type-base64}

A base64-encoded body, decoded before answering. Default `Content-Type`: `application/octet-stream`.

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

### <span class="concord-new-field">tiny-gif</span> {#data-type-tiny-gif}

`data` does not affect the answer; always answers a 1×1 GIF. Default `Content-Type`: `image/gif`.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

### <span class="concord-new-field">file</span> {#data-type-file}

A file name in the resource directory (`mitm/resources/` under the home directory). Default `Content-Type`: Depends on the extension; other extensions give `application/octet-stream`.

```text
^https://cdn\.example\.com/app\.js data=app.js
```

The extension-based default `Content-Type` for `file` covers these extensions:

- `avif`
- `css`
- `gif`
- `htm`, `html`
- `jpeg`, `jpg`
- `js`, `mjs`
- `json`
- `pdf`
- `png`
- `svg`
- `wasm`
- `webp`
- `xml`
- `txt`

## <span class="concord-new-field">data</span> {#data}

The body data; what it means depends on `data-type`. With `tiny-gif` this parameter does not affect the answer and may be omitted; otherwise it defaults to empty

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

## <span class="concord-new-field">status-code</span> {#status-code}

An integer from 200 to 999, default 200

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

## <span class="concord-new-field">header</span> {#map-local-header}

The response headers. Without a `Content-Type` among them, the `data-type` default is used

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
```

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="Name: value|Name2: value2"
```

When the value contains a `:`, each `|`-separated part becomes one response header.

```text
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

When the value contains no `:`, each line of the base64-decoded result becomes one response header.

The same header name may appear several times, and all of them stay in
the answer.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```
