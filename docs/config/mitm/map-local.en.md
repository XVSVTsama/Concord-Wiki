---
description: "Concord MITM rewrite line map-local: answer a matching URL with fixed data without sending the request upstream."
---

# map-local {#map-local}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

The first matching rule determines the response, and the request is not sent to the upstream server.

`key=value` parameters may appear in any order, and parameter names are compared case-insensitively.

## Same parameter repeated {#map-local-duplicate-parameter}

When the same parameter is given more than once, later values override earlier values, and the last one is used in the end.

## data-type {#data-type}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

Supported values are `text`, `json`, `base64`, `tiny-gif`, and `file`, all of which must be lowercase; when this parameter is omitted, it defaults to `file`.

### text {#data-type-text}

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

Returns the text in `data` directly as the body; when no type is specified in `header`, `Content-Type` defaults to `text/plain; charset=utf-8`.

### json {#data-type-json}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

The body likewise uses the `data` text directly, with no additional parsing or formatting; the default `Content-Type` is `application/json`.

### base64 {#data-type-base64}

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

`data` is decoded from Base64 and returned as a binary body; the default `Content-Type` is `application/octet-stream`.

### tiny-gif {#data-type-tiny-gif}

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

Always returns a 1×1 GIF; specifying `data` does not change the result; the default `Content-Type` is `image/gif`.

### file {#data-type-file}

```text
^https://cdn\.example\.com/app\.js data=app.js
```

`data` is the name of a file in the resource directory (`mitm/resources/` under the home directory); that file is read as the response body.

The default `Content-Type` is derived from the file extension, and unrecognized extensions fall back to `application/octet-stream`.

Extensions for which a type can be derived include: `avif`, `css`, `gif`, `htm`, `html`, `jpeg`, `jpg`, `js`, `mjs`, `json`, `pdf`, `png`, `svg`, `wasm`, `webp`, `xml`, `txt`.

## data {#data}

The data for the response body; its exact meaning depends on `data-type`. With `tiny-gif`, this parameter does not affect the response and may be omitted; for other types it defaults to an empty string.

## status-code {#status-code}

Response status code; an integer from 200 to 999 is allowed, default 200.

## header {#map-local-header}

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

Specifies additional response headers. If `Content-Type` is not provided here, the default for `data-type` is used. When the parameter value contains `:`, it is split by `|`, and each segment specifies one `Name: value` header; when it contains no `:`, the whole value is treated as Base64, decoded, and split by newlines into multiple headers. Headers with the same name may appear multiple times, and all of these values are preserved in the response.
