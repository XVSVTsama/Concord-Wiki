---
description: "Concord MITM rewrite lines: lists and execution, common syntax, and header conditions."
---

# <span class="concord-new-title">Rewrite lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

```text
^https://ads\.example\.com/ reject-dict
```

The HTTPS host is in [`hostname`](index.md#hostname) and the device trusts the CA. Plaintext HTTP is not decrypted.

## <span class="concord-new-field">Lists and execution</span> {#lists-and-execution}

### <span class="concord-new-field">Five lists</span> {#five-lists}

- `url-rewrite`
- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`

### <span class="concord-new-field">Blank and comment lines</span> {#blank-and-comment-lines}

```text
# comment

```

### <span class="concord-new-field">Execution order</span> {#execution-order}

**Request header rewrite → URL rewrite and Map Local → request body mock → request body rewrite → request scripts**

**Response header rewrite → response body rewrite → response scripts**

### <span class="concord-new-field">First match</span> {#first-match}

- `url-rewrite`
- `map-local`
- `request-body-mock`

The three kinds above run only the first matching line.

### <span class="concord-new-field">All matches</span> {#all-matches}

- `header-rewrite`
- `body-rewrite`

The two kinds above run all lines in list order. Later lines see what earlier lines changed.

## <span class="concord-new-field">Common syntax</span> {#通用语法}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

```text
http-response ^https://api\.example\.com/ "a b" "c d"
```

```text
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
```

```text
^https://api\.example\.com/config data-type=json data="{"k":1}"
```

```text
^https://ads\.example\.com/ reject-dict
```

A line matches when its URL regex matches any part of the whole URL; `^` limits the match to the start.

```text
^(?i)https://ads\.example\.com/ reject-dict
```

Regexes are case-sensitive by default. `(?i)` means case-insensitive.

### <span class="concord-new-field">$1</span> {#ref-1}

Capture group 1; empty when the group did not participate in the match.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

### <span class="concord-new-field">$2</span> {#ref-2}

Capture group 2; empty when the group did not participate in the match.

```text
^https://old\.example\.com/([^/]+)/(.*)$ https://new.example.com/$2 header
```

### <span class="concord-new-field">${host}</span> {#ref-name}

The content of the named capture group `(?<host>…)`

```text
^https://(?<host>[^.]+)\.example\.com/ https://example.com/${host} header
```

### <span class="concord-new-field">$&</span> {#ref-amp}

The whole matched text.

```text
^https://api\.example\.com/.*$ https://new.example.com/$& header
```

### <span class="concord-new-field">$0</span> {#ref-0}

The whole matched text.

```text
^https://api\.example\.com/.*$ https://new.example.com/$0 header
```

### <span class="concord-new-field">$`</span> {#ref-backtick}

The text before the match

```text
^https://api\.example\.com/.*$ https://new.example.com/$` header
```

### <span class="concord-new-field">$'</span> {#ref-quote}

The text after the match

```text
^https://api\.example\.com/.*$ https://new.example.com/$' header
```

### <span class="concord-new-field">$_</span> {#ref-underscore}

The whole text being replaced

```text
^https://api\.example\.com/.*$ https://new.example.com/$_ header
```

### <span class="concord-new-field">$$</span> {#ref-dollar}

A literal `$`

```text
^https://api\.example\.com/ https://new.example.com/$$ header
```

## <span class="concord-new-field">Header conditions</span> {#头部条件}

- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`
- HTTP scripts

The corresponding form in `url-rewrite` is `url-and-header`.

### <span class="concord-new-field">request-head</span> {#request-head}

Both request and response rules may carry it; judged against the request head text.

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

### <span class="concord-new-field">response-head</span> {#response-head}

Response rules may carry it; judged against the response head text.

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

### <span class="concord-new-field">Both conditions together</span> {#both-head-conditions}

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

The two conditions may appear together, and the line runs when both match. Each kind appears at most once, and condition names are case-insensitive.

### <span class="concord-new-field">Head text</span> {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

Lines end with CRLF, and a blank line ends the text.

#### <span class="concord-new-field">Request line</span> {#head-text-request-line}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
```

The request line holds only the method, path, and version, without the host. The host is in the `Host:` line right after it.

#### <span class="concord-new-field">Status line</span> {#head-text-status-line}

```text
HTTP/1.1 404 Not Found
```

#### <span class="concord-new-field">Header name form</span> {#head-text-header-names}

```text
Content-Type: application/json
```

Header names take capitalized form.

### <span class="concord-new-field">When judged</span> {#head-condition-timing}

Within a stage, every line's header conditions are judged against the head as it was at the start of the stage. Rewrites run earlier in the stage do not change the head later lines are judged against.
