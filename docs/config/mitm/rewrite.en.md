---
description: "Concord MITM rewrite lines: url-rewrite, header-rewrite, body-rewrite, map-local, request-body-mock, $1, and request-head/response-head."
---

# Rewrite lines {#rewrite}

```text
^https://ads\.example\.com/ reject-dict
```

Only HTTPS connections whose host is listed in [`hostname`](hostname.md#hostname) and for which the device trusts the CA are decrypted; plaintext HTTP needs no decryption and enters the rewrite flow directly.

## Five lists {#five-lists}

`url-rewrite`, `header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock`

## Blank and comment lines {#blank-and-comment-lines}

```text
# comment

```

### Execution order {#execution-order}

**Request header rewrite → URL rewrite and Map Local → request body mock → request body rewrite → request scripts**; **Response header rewrite → response body rewrite → response scripts**

### First match {#first-match}

The three lists `url-rewrite`, `map-local`, and `request-body-mock` execute only the first matching line.

### All matches {#all-matches}

`header-rewrite` and `body-rewrite` execute all matching lines in list order, so later lines see the changes already made by earlier lines.

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
http-response ^https://api\.example\.com/ "a b" "c d"
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
^https://api\.example\.com/config data-type=json data="{"k":1}"
^(?i)https://ads\.example\.com/ reject-dict
```

URL regular-expression matching uses search semantics: a match anywhere in the full URL counts as a hit; only `^` anchors the match to the start of the URL. Regular expressions are case-sensitive by default; `(?i)` inside the expression enables case-insensitive matching.

## $1 {#ref-1}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

`$1` in the replacement text expands to the contents of capture group 1; when that group did not participate in the match, it expands to an empty string.

## $2 {#ref-2}

```text
^https://old\.example\.com/([^/]+)/(.*)$ https://new.example.com/$2 header
```

`$2` refers to capture group 2 and likewise expands to an empty string when that group did not participate in the match.

## ${host} {#ref-name}

```text
^https://(?<host>[^.]+)\.example\.com/ https://example.com/${host} header
```

`${name}` expands to the text captured by the named capture group `(?<name>…)`; here the example uses `host`.

## $& {#ref-amp}

```text
^https://api\.example\.com/.*$ https://new.example.com/$& header
```

`$&` represents the complete text matched by this regular expression match.

## $0 {#ref-0}

```text
^https://api\.example\.com/.*$ https://new.example.com/$0 header
```

`$0`, like `$&`, denotes the entire matched substring.

## $` {#ref-backtick}

```text
^https://api\.example\.com/.*$ https://new.example.com/$` header
```

Expands to the part of the original text before this match.

## $' {#ref-quote}

```text
^https://api\.example\.com/.*$ https://new.example.com/$' header
```

Expands to the part of the original text after this match.

## $_ {#ref-underscore}

```text
^https://api\.example\.com/.*$ https://new.example.com/$_ header
```

`$_` expands to the entire input text on which the replacement is being performed, not just the matched substring.

## $$ {#ref-dollar}

```text
^https://api\.example\.com/ https://new.example.com/$$ header
```

`$$` outputs a literal dollar sign without triggering variable expansion.

`header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock`, and HTTP scripts support adding a `request-head` condition to a rule; response-side rules can also add `response-head`. `url-rewrite` instead uses the `url-and-header` form, giving a request-header regular expression after the URL.

## request-head {#request-head}

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

Both request-side and response-side rules can carry this condition; it checks the request header text against a regular expression.

## response-head {#response-head}

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Only response-side rules can use this condition; it is evaluated against the response header text.

## Both conditions together {#both-head-conditions}

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

`request-head` and `response-head` can appear together; in that case the line runs only when both conditions match. Each condition may be written at most once, and condition keywords are case-insensitive.

## Head text {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

When the header text is generated, each line ends with CRLF, and one more blank line is appended at the end.

### Request line {#head-text-request-line}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
```

The first request line contains only the method, request target, and HTTP version; the target does not include the hostname. The hostname is placed separately on the next `Host:` line.

### Status line {#head-text-status-line}

```text
HTTP/1.1 404 Not Found
```

### Header name form {#head-text-header-names}

```text
Content-Type: application/json
```

Header names are normalized to hyphen-separated words with the first letter of each part capitalized, for example `Content-Type`.

## Evaluation timing {#head-condition-timing}

At the start of each stage, the rules to run in that stage are selected first. Therefore, header conditions for all lines in the same stage are evaluated against the headers as they were at the start of the stage; rewrites performed earlier within the stage do not change the headers seen by conditions of later lines.
