---
description: "Concord MITM Quantumult X rewrite: the request-body, response-body, jsonjq-request-body, and jsonjq-response-body types."
---

# Body rewrite

Body rewrite has two groups: `request-body` and `response-body` for regex replacement, and `jsonjq-request-body` and `jsonjq-response-body` for rewriting JSON with jq. They enter `mitm.body-rewrite` on the request or response side respectively.

## `request-body` {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### Spaces {#request-body-spaces}

The regex and replacement string may both contain spaces. A later `request-body ` in the line is the separator: before it is the regex, after it is the replacement string.

### When omitted {#request-body-omitted}

The regex is required; the replacement string may be left empty, in which case matched text is deleted.

### Request direction of `mitm.body-rewrite` {#request-body-target}

It enters the request side of `mitm.body-rewrite`, running at the request-body rewrite stage; the regex and replacement may contain spaces, and the replacement may be empty.

### Stage position {#request-body-stage}

Request-body rewrite sits after URL rewrite and Map Local, and before request scripts.

### Replacement scope {#request-body-scope}

The regex applies to the entire request body; every match is replaced, and the replacement string may reference capture groups such as `$1`.

### `^`, `$`, and `.` {#request-body-anchors}

The regex runs in multiline mode: `^` and `$` match the start and end of each line respectively, and `.` does not match across lines.

### Compressed body {#request-body-compressed}

A gzip- or deflate-compressed body is first decoded to text before rewriting; once a rewrite occurs, the body is sent as UTF-8 and `Content-Encoding` is removed. A body that is not valid UTF-8 is not rewritten.

### Run order {#request-body-order}

All request-direction body rewrites run in list order; a body changed by an earlier line becomes the input to later lines, and the final result is sent.

## `response-body` {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### Spaces {#response-body-spaces}

The regex and replacement string may both contain spaces, split by a later `response-body ` into two parts, by the same rule as `request-body`.

### When omitted {#response-body-omitted}

The regex is required and the replacement may be empty; an empty replacement deletes matched text.

### Response direction of `mitm.body-rewrite` {#response-body-target}

It enters the response side of `mitm.body-rewrite`, running at the response-body rewrite stage.

### Stage position {#response-body-stage}

Response-body rewrite comes after response-header rewrite and before response scripts.

### Replacement scope {#response-body-scope}

The regex applies to the entire response body; all other behavior (multiline, capture groups, compression handling, and sequential execution) is the same as for `request-body`.

## `jsonjq-request-body` {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### jq expression {#jsonjq-request-body-expr}

The jq expression is all the text after the type name, spaces allowed; if the whole expression is wrapped in a matching pair of single or double quotes, the outermost quotes are stripped before use.

### When omitted {#jsonjq-request-body-omitted}

The expression is required, with no default; if it is left empty the line is unreadable.

### Request-direction jq form of `mitm.body-rewrite` {#jsonjq-request-body-target}

It enters the request side of `mitm.body-rewrite` in jq form, running at the request-body rewrite stage.

### Body {#jsonjq-request-body-body}

The request body must be a single JSON value; the first value output by the jq expression becomes the new body. If the body is not valid JSON it stays unchanged.

### With no output {#jsonjq-request-body-no-output}

When the expression produces no output at all, the body stays as it was.

### Run order {#jsonjq-request-body-order}

It runs in list order with the other request-direction body rewrites: the jq line uses the body produced by earlier lines, and its output is passed to later lines.

## `jsonjq-response-body` {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### jq expression {#jsonjq-response-body-expr}

The expression is written as for `jsonjq-request-body`: all text after the type, spaces allowed, and a matching pair of outer quotes around the whole expression is stripped.

### When omitted {#jsonjq-response-body-omitted}

The expression is required; if it is left empty the line is unreadable.

### Response-direction jq form of `mitm.body-rewrite` {#jsonjq-response-body-target}

It enters the response side of `mitm.body-rewrite` in jq form, running at the response-body rewrite stage.

### Body {#jsonjq-response-body-body}

The response body must be a single JSON value, and the first value output by the expression becomes the new body; if it is not JSON the body stays unchanged; the expression is read as in the request direction.

### With no output {#jsonjq-response-body-no-output}

When the expression produces no output, the response body stays as it was.

### Run order {#jsonjq-response-body-order}

It runs in list order with the other response-direction body rewrites, with later lines processing the body rewritten by earlier ones.
