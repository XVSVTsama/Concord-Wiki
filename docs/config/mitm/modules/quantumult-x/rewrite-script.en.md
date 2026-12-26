---
description: "Concord MITM Quantumult X rewrite: the script-request-header, script-request-body, script-response-header, script-response-body, script-echo-response, and script-analyze-echo-response types."
---

# Script types

Quantumult X provides six script rewrite types, running scripts at the header or body of a message in the request or response phase. They all enter `mitm.script` and share the reading rules for script path, name, body objects, and timeout.

## Script path {#rewrite-script-path}

The first whitespace-separated field after the type name is the script path, required: it is either a remote URL or a relative path within a module attachment. The remaining whitespace-separated fields on the line are discarded.

## Script name {#rewrite-script-name}

The script name is the file-name part of the path; before it is computed, `?` or `#` and everything after it in the path are removed.

## `mitm.script` {#rewrite-script-target}

All script lines ultimately land in the `mitm.script` list.

## Within one stage {#rewrite-script-stage}

Within the same request phase or response phase, the first script whose URL regex and header condition both match runs; later matching scripts do not run.

## body {#rewrite-script-body}

In a script, `body` is a string when the body is UTF-8, and otherwise a `Uint8Array` byte array.

## bodyBytes {#rewrite-script-bodybytes}

`bodyBytes` is always an `ArrayBuffer` and can be handled directly as binary. The body returned by `$done` may use `body` or `bodyBytes`; if both are set and `body` equals the original body, `bodyBytes` takes precedence.

## Run timeout {#rewrite-script-timeout}

The script run timeout defaults to 5 seconds; an extra `timeout` field in the script line is discarded as a useless whitespace field and does not change the timeout.

## `script-request-header` {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### Script path {#script-request-header-path}

Required; the first whitespace-separated field after the type name, by the same rule as the Script path section at the top of the page.

### When it runs {#script-request-header-when}

It runs before the request is sent, when the request headers arrive; there is no request body yet at this point, and `$request.body` does not appear.

### `$done` result {#script-request-header-done}

`$done` can rewrite the URL and request headers; it can also answer directly with a response or abort the request.

## `script-request-body` {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### Script path {#script-request-body-path}

Required, with the same rule as the Script path section at the top of the page.

### When it runs {#script-request-body-when}

It runs before the request is sent, with the full request body in `$request.body`; the property does not appear when the body is empty.

### `$done` result {#script-request-body-done}

`$done` can rewrite the URL, request headers, and request body; it can also answer directly with a response or abort the request.

## `script-response-header` {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### Script path {#script-response-header-path}

Required, with the same rule as the Script path section at the top of the page.

### When it runs {#script-response-header-when}

It runs when the response headers arrive, before the body is read; `$response.body` does not appear at this point.

### Context objects {#script-response-header-vars}

The script can access both `$request` and `$response`: `$request` is the original request without a body, and `$response` provides the status code and response headers.

### `$done` result {#script-response-header-done}

`$done` can change the status code and response headers, or abort the response.

## `script-response-body` {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### Script path {#script-response-body-path}

Required, with the same rule as the Script path section at the top of the page.

### When it runs {#script-response-body-when}

It runs after the response returns and before it is handed to the client; the full response body is in `$response.body`, and the property does not appear when the body is empty; `$request` is provided as in `script-response-header`.

### Context objects {#script-response-body-vars}

`$request` is the original request without a body; `$response` carries the status code, response headers, and response body, and the body can be read via `$response.body` or `$response.bodyBytes`.

### `$done` result {#script-response-body-done}

`$done` can change the status code, response headers, and response body, or abort the response.

## `script-echo-response` {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### Script path {#script-echo-response-path}

Required, with the same rule as the Script path section at the top of the page.

### When it runs {#script-echo-response-when}

It runs in the request phase, when the request headers arrive, and the script produces the response; once the script gives a response, the request is not sent upstream.

### `$request.body` {#script-echo-response-body}

The body has not been read at this point, so `$request.body` does not appear.

## `script-analyze-echo-response` {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### Script path {#script-analyze-echo-response-path}

Required, with the same rule as the Script path section at the top of the page.

### When it runs {#script-analyze-echo-response-when}

It likewise runs in the request phase with the script producing the response, but waits for the complete request body before running; once the script gives a response, the request is not sent upstream.

### Difference from `script-echo-response` {#script-analyze-echo-response-diff}

The difference is that it waits for the complete request body: the request body is in `$request.body`, and the property does not appear when the body is empty.
