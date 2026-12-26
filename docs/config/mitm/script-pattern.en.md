---
description: "Concord MITM script parameters: pattern, request-head, and response-head."
---

# Match conditions

## pattern {#pattern}

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

HTTP scripts must provide `pattern`, a regular expression matched against the request URL.

### Search matching {#pattern-search}

Matching is performed against the complete URL using an unanchored search; `^` and `$` anchor the start and end of the string respectively according to regular-expression semantics.

### Case {#pattern-case}

Matching is case-sensitive by default; inline flags such as `(?i)` in the expression make matching case-insensitive.

### Legacy lines {#pattern-legacy}

Legacy script lines parsed from modules are the exception; see [legacy lines](script-legacy.md#legacy).

## request-head {#request-head}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

An optional regular expression condition for request headers, used to filter requests further beyond the URL pattern.

### Match condition {#request-head-match}

The script runs only when both `pattern` and `request-head` match; here the match is against the request head text written in a fixed format.

### No match {#request-head-no-match}

If this rule's conditions are not satisfied, matching continues with the next script instead of stopping there.

### Both HTTP types {#request-head-http-types}

Both `http-request` and `http-response` can carry this condition; in a response script it matches the original request headers of this exchange.

### Request head text {#request-head-text}

```text
POST /api/list HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

The text seen by `request-head` is arranged as the request line, `Host:`, and the header lines, each line ending with CRLF, and ends with one final blank line.

## response-head {#response-head}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

An optional regular expression condition for response headers, used only in `http-response` scripts.

### Match condition {#response-head-match}

A response script runs only when both the URL pattern and this condition match.

### Response head text {#response-head-text}

```text
HTTP/1.1 200 OK
Content-Type: application/json

```

The text matched by `response-head` consists of the status line and the response headers, each line likewise ending with CRLF, followed by one final blank line.
