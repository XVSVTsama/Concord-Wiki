---
description: "Concord MITM Quantumult X rewrite: the script-request-header, script-request-body, script-response-header, script-response-body, script-echo-response, and script-analyze-echo-response types."
---

# <span class="concord-new-title">`script-request-header` / `script-request-body` / `script-response-header` / `script-response-body` / `script-echo-response` / `script-analyze-echo-response`</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-title">Script path</span> {#rewrite-script-path}

The first parameter field of a script type is the script path, required: a remote URL, or a relative path (a module attachment).

## <span class="concord-new-title">Script name</span> {#rewrite-script-name}

The script name is the file-name part of the path; anything after `?` or `#` in the path does not count into the name.

## <span class="concord-new-title">`mitm.script`</span> {#rewrite-script-target}

Scripts land in `mitm.script`.

## <span class="concord-new-title">Within one stage</span> {#rewrite-script-stage}

Within one stage, the first line whose pattern and header condition both match runs; the rest do not.

## <span class="concord-new-title">`body` and `bodyBytes`</span> {#rewrite-script-body}

In the script, `body` is a string, bytes when not UTF-8; `bodyBytes` stands beside it.

## <span class="concord-new-title">Run timeout</span> {#rewrite-script-timeout}

The run timeout defaults to 5 seconds.

## <span class="concord-new-title">`script-request-header`</span> {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### <span class="concord-new-title">Script path</span> {#script-request-header-path}

### <span class="concord-new-title">When it runs</span> {#script-request-header-when}

It runs before the request is sent, when the request headers arrive; `$request.body` does not appear.

### <span class="concord-new-title">`$done` result</span> {#script-request-header-done}

The `$done` result can change the URL and request headers; it can also answer directly with a response, or abort the request.

## <span class="concord-new-title">`script-request-body`</span> {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### <span class="concord-new-title">Script path</span> {#script-request-body-path}

### <span class="concord-new-title">When it runs</span> {#script-request-body-when}

It runs before the request is sent; the full request body is in `$request.body`; the property does not appear when the body is empty.

### <span class="concord-new-title">`$done` result</span> {#script-request-body-done}

The `$done` result can change the URL, request headers, and request body; it can also answer directly with a response, or abort the request.

## <span class="concord-new-title">`script-response-header`</span> {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### <span class="concord-new-title">Script path</span> {#script-response-header-path}

### <span class="concord-new-title">When it runs</span> {#script-response-header-when}

It runs after the response returns, when the response headers arrive; `$response.body` does not appear.

### <span class="concord-new-title">`$request` and `$response`</span> {#script-response-header-vars}

The script has both `$request` and `$response`; `$request` is the original request, without body.

### <span class="concord-new-title">`$done` result</span> {#script-response-header-done}

The `$done` result can change the status code and response headers; it can also abort the response.

## <span class="concord-new-title">`script-response-body`</span> {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### <span class="concord-new-title">Script path</span> {#script-response-body-path}

### <span class="concord-new-title">When it runs</span> {#script-response-body-when}

It runs after the response returns and before it reaches the client; the full response body is in `$response.body`; the property does not appear when the body is empty; `$request` works as in `script-response-header`.

### <span class="concord-new-title">`$request` and `$response`</span> {#script-response-body-vars}

### <span class="concord-new-title">`$done` result</span> {#script-response-body-done}

The `$done` result can change the status code, response headers, and response body; it can also abort the response.

## <span class="concord-new-title">`script-echo-response`</span> {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Script path</span> {#script-echo-response-path}

### <span class="concord-new-title">When it runs</span> {#script-echo-response-when}

It runs in the request phase, when the request headers arrive, and the script produces the response; the request does not go upstream.

### <span class="concord-new-title">`$request.body`</span> {#script-echo-response-body}

`$request.body` does not appear.

## <span class="concord-new-title">`script-analyze-echo-response`</span> {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Script path</span> {#script-analyze-echo-response-path}

### <span class="concord-new-title">When it runs</span> {#script-analyze-echo-response-when}

It runs in the request phase and the script produces the response; the request does not go upstream.

### <span class="concord-new-title">Difference from `script-echo-response`</span> {#script-analyze-echo-response-diff}

It differs in waiting for the full request body; the body is in `$request.body`; the property does not appear when the body is empty.
