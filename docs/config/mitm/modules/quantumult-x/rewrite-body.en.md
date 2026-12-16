---
description: "Concord MITM Quantumult X rewrite: the request-body, response-body, jsonjq-request-body, and jsonjq-response-body types."
---

# <span class="concord-new-title">`request-body` / `response-body` / `jsonjq-request-body` / `jsonjq-response-body`</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-title">`request-body`</span> {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### <span class="concord-new-title">Spaces</span> {#request-body-spaces}

### <span class="concord-new-title">When omitted</span> {#request-body-omitted}

### <span class="concord-new-title">Request direction of `mitm.body-rewrite`</span> {#request-body-target}

It lands in the request direction of `mitm.body-rewrite`; it runs at the request-body rewrite stage; the regex and replacement may contain spaces, and the replacement may be empty.

### <span class="concord-new-title">Stage position</span> {#request-body-stage}

It sits after URL rewrite and Map Local; it sits before request scripts.

### <span class="concord-new-title">Replacement scope</span> {#request-body-scope}

The regex replaces over the request body; every match is replaced, and the replacement may reference capture groups.

### <span class="concord-new-title">`^`, `$`, and `.`</span> {#request-body-anchors}

`^` and `$` match at line starts and ends; `.` does not cross lines.

### <span class="concord-new-title">Compressed body</span> {#request-body-compressed}

A compressed body takes part decoded; the rewritten body is UTF-8 text without `Content-Encoding`.

### <span class="concord-new-title">Run order</span> {#request-body-order}

## <span class="concord-new-title">`response-body`</span> {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### <span class="concord-new-title">Spaces</span> {#response-body-spaces}

### <span class="concord-new-title">When omitted</span> {#response-body-omitted}

### <span class="concord-new-title">Response direction of `mitm.body-rewrite`</span> {#response-body-target}

It lands in the response direction of `mitm.body-rewrite`; it runs at the response-body rewrite stage.

### <span class="concord-new-title">Stage position</span> {#response-body-stage}

It sits after response-header rewrite; it sits before response scripts.

### <span class="concord-new-title">Replacement scope</span> {#response-body-scope}

The regex replaces over the response body; otherwise as `request-body`.

## <span class="concord-new-title">`jsonjq-request-body`</span> {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### <span class="concord-new-title">jq expression</span> {#jsonjq-request-body-expr}

The value is one jq expression, all the text after the type, which may contain spaces; when the whole expression is wrapped in a pair of single or double quotes, the quotes come off.

### <span class="concord-new-title">When omitted</span> {#jsonjq-request-body-omitted}

The expression is required; there is no default expression.

### <span class="concord-new-title">Request-direction jq form of `mitm.body-rewrite`</span> {#jsonjq-request-body-target}

It lands in the request-direction jq form of `mitm.body-rewrite`; it runs at the request-body rewrite stage.

### <span class="concord-new-title">Body</span> {#jsonjq-request-body-body}

The request body is a single JSON value; the first value the expression produces becomes the new body.

### <span class="concord-new-title">With no output</span> {#jsonjq-request-body-no-output}

With no output, the body stays as it was.

### <span class="concord-new-title">Run order</span> {#jsonjq-request-body-order}

## <span class="concord-new-title">`jsonjq-response-body`</span> {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### <span class="concord-new-title">jq expression</span> {#jsonjq-response-body-expr}

### <span class="concord-new-title">When omitted</span> {#jsonjq-response-body-omitted}

### <span class="concord-new-title">Response-direction jq form of `mitm.body-rewrite`</span> {#jsonjq-response-body-target}

It lands in the response-direction jq form of `mitm.body-rewrite`; it runs at the response-body rewrite stage.

### <span class="concord-new-title">Body</span> {#jsonjq-response-body-body}

The response body is a single JSON value; the first value the expression produces becomes the new body; the expression, omission, and no-output cases work as in `jsonjq-request-body`.

### <span class="concord-new-title">With no output</span> {#jsonjq-response-body-no-output}

### <span class="concord-new-title">Run order</span> {#jsonjq-response-body-order}
