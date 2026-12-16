---
description: "Concord MITM script parameters: pattern, request-head, and response-head."
---

# <span class="concord-new-title">pattern / request-head / response-head</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-field">pattern</span> {#pattern}

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

The URL pattern of HTTP scripts, required.

### <span class="concord-new-field">Search matching</span> {#pattern-search}

It search-matches the complete URL. `^` and `$` are the pattern's own anchors.

### <span class="concord-new-field">Case</span> {#pattern-case}

Matching is case-sensitive. `(?i)` makes it case-insensitive.

### <span class="concord-new-field">Legacy lines</span> {#pattern-legacy}

Legacy lines in modules are the exception; see [Legacy lines](script-legacy.md#legacy).

## <span class="concord-new-field">request-head</span> {#request-head}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

A condition pattern for the request head, optional.

### <span class="concord-new-field">Match condition</span> {#request-head-match}

The line runs when both `pattern` and it match. It matches the request head text.

### <span class="concord-new-field">No match</span> {#request-head-no-match}

When it does not match, the next script continues matching.

### <span class="concord-new-field">Both HTTP types</span> {#request-head-http-types}

Both HTTP types may write it. In `http-response` it matches the original request's head.

### <span class="concord-new-field">Request head text</span> {#request-head-text}

```text
POST /api/list HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

CRLF line endings, and a final blank line.

## <span class="concord-new-field">response-head</span> {#response-head}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

A condition pattern for the response head, optional, used by `http-response`.

### <span class="concord-new-field">Match condition</span> {#response-head-match}

The line runs when both `pattern` and it match.

### <span class="concord-new-field">Response head text</span> {#response-head-text}

```text
HTTP/1.1 200 OK
Content-Type: application/json

```

CRLF line endings, and a final blank line.
