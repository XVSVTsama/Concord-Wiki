---
description: "Concord MITM Quantumult X rewrite: the request-header and response-header types."
---

# Header rewrite

Quantumult X has two whole-header rewrites: `request-header` and `response-header`. They apply regex replacement to the entire header text, rewriting the request headers or response headers respectively.

## `request-header` {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### Spaces {#request-header-spaces}

The regex and the replacement string may both contain spaces; a later `request-header ` in the line serves as the separator: the regex is the text before the first separator, and the replacement is the text after it.

### When omitted {#request-header-omitted}

The regex is required; the replacement string may be left empty, in which case matched text is deleted.

### Request direction of `mitm.header-rewrite` {#request-header-target}

It lands in the request side of `mitm.header-rewrite`, running at the request-header rewrite stage, before URL rewrite and Map Local.

### Replacement scope {#request-header-scope}

Replacement applies to the entire request-header text: the request line and all headers are in scope; every match is replaced, and the replacement string may reference capture groups such as `$1`.

### What can change {#request-header-changes}

This can rewrite the request method, path, and headers. Changing the `Host` line to point at another host has no effect and the original host is kept; `Content-Length` and `Transfer-Encoding` also keep their original values. If the replacement result is not valid header text, the change is dropped.

### Run order {#request-header-order}

All matching `request-header` lines run in list order at the request-header rewrite stage; each line takes the current header text as input, so a later line sees the result of an earlier one; each line's condition is judged against the state at the start of the stage.

## `response-header` {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### Spaces {#response-header-spaces}

The regex and replacement string may both contain spaces, by the same rule as `request-header`: the regex is the text before the first `response-header ` separator, and the replacement is the text after it.

### When omitted {#response-header-omitted}

The regex is required; the replacement may be empty, in which case matched text is deleted.

### Response direction of `mitm.header-rewrite` {#response-header-target}

It lands in the response side of `mitm.header-rewrite`, running at the response-header rewrite stage, before response-body rewrite; the regex and replacement may contain spaces, and the replacement may be empty.

### Replacement scope {#response-header-scope}

Replacement applies to the entire response-header text, status line and all response headers included; every match is replaced, and the replacement string may reference capture groups.

### What can change {#response-header-changes}

This can rewrite the status code and response headers; `Content-Length` and `Transfer-Encoding` are not changed, and if the replacement result is not valid header text the whole change is dropped.

### Run order {#response-header-order}

All matching `response-header` lines run in list order at the response-header rewrite stage, each later line based on the header text left by the earlier one; their conditions are judged at the start of the stage.
