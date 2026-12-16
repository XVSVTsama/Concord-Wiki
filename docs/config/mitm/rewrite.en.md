---
description: "Concord MITM rewrite lines: url-rewrite, header-rewrite, body-rewrite, map-local and request-body-mock syntax."
---

# <span class="concord-new-title">Rewrite lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

The following line in `mitm.url-rewrite` replaces an ad endpoint's
response with an empty JSON object:

```text
^https://ads\.example\.com/ reject-dict
```

The HTTPS host is in [`hostname`](index.md#hostname), and the device
trusts the CA; plaintext HTTP is not decrypted.

The five kinds of rewrites are in the five lists under `mitm`, one line each. A list may contain blank lines and comment lines starting with `#`.

A request passes in order through request header rewrite, URL rewrite and Map Local, request body mock, request body rewrite, and request scripts. A response passes in order through response header rewrite, response body rewrite, and response scripts.

`url-rewrite`, `map-local`, and `request-body-mock` run only the first matching line. `header-rewrite` and `body-rewrite` all run in list order, and later lines see what earlier lines changed.

## <span class="concord-new-field">Common syntax</span> {#通用语法}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

Fields are separated by spaces or tabs.

```text
http-response ^https://api\.example\.com/ "a b" "c d"
```

A fragment in double quotes is one field and may contain spaces; the quotes themselves are removed.

```text
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
```

Inside quotes, only `\"` is unescaped to `"`; other backslashes stay as written, and a regex may contain `\d` directly.

```text
^https://api\.example\.com/config data-type=json data="{"k":1}"
```

In the `data="…"` form, the quoted value after `=` may contain spaces and keeps the quotes inside it; JSON is written as `data="{"k":1}"`.

```text
^https://ads\.example\.com/ reject-dict
```

A line matches when its URL regex matches any part of the whole URL; `^` limits the match to the start.

```text
^(?i)https://ads\.example\.com/ reject-dict
```

Regexes are case-sensitive by default. `(?i)` means case-insensitive.

URL replacement, header regex replacement, whole-head replacement, and
body regex replacement use these references:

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

`header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock`, and
HTTP scripts carry a header condition after the URL regex and before the
action. The corresponding `url-rewrite` form is `url-and-header`.

### <span class="concord-new-field">request-head</span> {#request-head}

Request and response rules may carry it; judged against the request header text

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

### <span class="concord-new-field">response-head</span> {#response-head}

Response rules may carry it; judged against the response header text

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Both conditions may appear together, and both must match for the rule to
run; each condition appears at most once. Condition names are
case-insensitive.

A header condition is judged against the following text: the first line
is the request line or status line, then one `Name: value` per line, with
CRLF line endings and a final blank line. Header names in that text are
in capitalized form, such as `Content-Type`. The request line holds only the
method, path, and version, such as `GET /api/list?page=1 HTTP/1.1`,
without the host; the host is in the `Host:` line right after it. A status
line looks like `HTTP/1.1 404 Not Found`.

Within one stage, every line's header conditions are judged against
the headers as the stage began; rewrites that run earlier in the stage do
not change the headers later lines' conditions are judged against.

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

This line adds `X-Seen: yes` to the response when the request carries
`X-App-Version: 2.x` and the response status is 200.

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

The first line rewrites the URL and keeps sending; the second answers
with a 307 redirect; the third answers directly with a 1×1 GIF, without
going upstream.

Only the first matching line runs. Action names are lowercase only.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1
```

The default action `header`: rewrite the URL and keep sending

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

The same, with the action after the replacement URL

```text
^https://ads\.example\.com/ reject-dict
```

A reject action, without a replacement URL

```text
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
```

`_` stands in for the replacement URL; same effect

```text
^https://api\.example\.com/config url reject-dict
```

The action follows `url`

```text
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

Runs when both the URL and the request header text match

The replacement URL replaces only the matched part; the unmatched text
before and after stays, and capture groups may be referenced. The
replacement URL for `header`, `302`, and `307` is required and is not
`_`.

`header`, `302`, and `307` carry a replacement URL; reject actions do
not carry one.

After a `header` rewrite, Map Local matching is judged against the new
URL; `url-rewrite` does not run again. Rejects and redirects answer
directly, and Map Local and later stages no longer run.

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

### <span class="concord-new-field">header</span> {#header}

Rewrite the request URL and keep sending, without telling the client

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

### <span class="concord-new-field">302</span> {#302}

Answer 302, with `Location` set to the replacement URL and an empty body

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

### <span class="concord-new-field">307</span> {#307}

Answer 307; otherwise the same as `302`

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

### <span class="concord-new-field">reject</span> {#reject}

Answer with a 404 empty response; nothing goes upstream

```text
^https://tracker\.example\.com/ _ reject
```

### <span class="concord-new-field">reject-200</span> {#reject-200}

Answer with a 200 empty response

```text
^https://api\.example\.com/ _ reject-200
```

### <span class="concord-new-field">reject-img</span> {#reject-img}

Answer 200 with a 1×1 GIF, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-img
```

### <span class="concord-new-field">reject-tinygif</span> {#reject-tinygif}

Answer 200 with a 1×1 GIF, `Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-tinygif
```

### <span class="concord-new-field">reject-dict</span> {#reject-dict}

Answer 200 with `{}`, `Content-Type: application/json`

```text
^https://ads\.example\.com/ reject-dict
```

### <span class="concord-new-field">reject-array</span> {#reject-array}

Answer 200 with `[]`, `Content-Type: application/json`

```text
^https://ads\.example\.com/list reject-array
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

The following two lines add `X-Client: concord` to requests and delete
`X-Powered-By` from responses, respectively:

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

The direction prefix defaults to `http-request`. The prefix and action
names are case-insensitive. All matching lines run in list order, and
later lines see the headers earlier lines changed.

The value in `header-add` and `header-replace` is all remaining text to
the end of the line and may contain spaces. Regex replacements may
reference capture groups. The headers stay unchanged when the target
header of `header-replace-regex` is absent or nothing matches.

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

Header actions look headers up by name case-insensitively.

After a whole-head replacement, a request's method and path and a response's status code may differ from the original values, the path starts with `/`, and the target host is still the original host.

### <span class="concord-new-field">header-add</span> {#header-add}

Append a header. An existing header of the same name stays alongside, not overwritten

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

### <span class="concord-new-field">header-replace</span> {#header-replace}

Replace all values of the named header with this one. The headers stay unchanged when that header was not there to begin with

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

### <span class="concord-new-field">header-del</span> {#header-del}

Delete all values of the named header. The headers stay unchanged when it was not there to begin with

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

### <span class="concord-new-field">header-replace-regex</span> {#header-replace-regex}

Regex-replace each value of the named header, replacing every match in the value

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

### <span class="concord-new-field">header-text-replace</span> {#header-text-replace}

Regex-replace the whole header text, replacing every match; the method, path, status code, and headers may be changed

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

The following line sets `vip` to `true` and `level` to `9` in the
response JSON:

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

The direction prefix is required. All matching lines run in list order,
and later lines see the body earlier lines changed. A compressed body
takes part in matching and rewriting as its decoded text; the rewritten
body is UTF-8 text and carries no `Content-Encoding`.

### <span class="concord-new-field">Regex form</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
```

Body regexes and replacements appear in pairs, and there may be several
pairs; they run pair by pair in order, each pair seeing the previous
pair's result. `^` and `$` match at each line's start and end,
respectively; `.` does not cross lines, and `(?s)` means
crossing lines. Every match in the body is replaced, and the replacement
may reference capture groups. A regex or replacement containing spaces is
wrapped in double quotes.

### <span class="concord-new-field">jq form</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

The jq expression is all remaining text to the end of the line and may
contain spaces and quotes; when the whole thing is wrapped in one pair of
quotes, the quotes are removed. The body is a single JSON value. The
first value the expression gives becomes the new body; with no output,
such as `empty`, the body stays as it was. The body
JSON nesting limit is 128 levels, and the whole-stage time limit is
5 seconds.

## <span class="concord-new-field">map-local</span> {#map-local}

The following line returns fixed JSON for a config endpoint:

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Only the first matching line runs, and the request does not go upstream.

```text
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

Parameters may be in any order, and parameter names are case-insensitive.
A parameter takes a form such as `data-type=json`. When the same parameter appears
several times, the last one is the one that takes effect.

### <span class="concord-new-field">data-type</span> {#data-type}

`text`, `json`, `base64`, `tiny-gif`, `file`, lowercase only; default `file`

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

#### <span class="concord-new-field">text</span> {#data-type-text}

A text body, answered as written. Default `Content-Type`: `text/plain; charset=utf-8`.

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

#### <span class="concord-new-field">json</span> {#data-type-json}

A text body, answered as written. Default `Content-Type`: `application/json`.

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

#### <span class="concord-new-field">base64</span> {#data-type-base64}

A base64-encoded body, decoded before answering. Default `Content-Type`: `application/octet-stream`.

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

#### <span class="concord-new-field">tiny-gif</span> {#data-type-tiny-gif}

`data` does not affect the answer; always answers a 1×1 GIF. Default `Content-Type`: `image/gif`.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

#### <span class="concord-new-field">file</span> {#data-type-file}

A file name in the resource directory (`mitm/resources/` under the home directory). Default `Content-Type`: Depends on the extension; other extensions give `application/octet-stream`.

```text
^https://cdn\.example\.com/app\.js data=app.js
```

The extension-based default `Content-Type` for `file` covers avif, css,
gif, htm/html, jpeg/jpg, js/mjs, json, pdf, png, svg, wasm, webp, xml,
and txt.

### <span class="concord-new-field">data</span> {#data}

The body data; what it means depends on `data-type`. With `tiny-gif` this parameter does not affect the answer and may be omitted; otherwise it defaults to empty

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">status-code</span> {#status-code}

An integer from 200 to 999, default 200

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

### <span class="concord-new-field">header</span> {#map-local-header}

The response headers. Without a `Content-Type` among them, the `data-type` default is used

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
```

`header` has two forms:

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="Name: value|Name2: value2"
```

when the value contains a `:`, each `|`-separated part becomes one response header, as in `header="Name: value|Name2: value2"`;

```text
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

when the value contains no `:`, each line of the base64-decoded result becomes one response header, as in `header=<base64>`.

The same header name may appear several times, and all of them stay in
the answer.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

The parameters are the same as [`map-local`](#map-local), and the
parameter set does not contain `status-code`. Only the first matching
line runs; its data is sent upstream as the request body, including for
requests that originally had no body.

In the request headers sent upstream, the headers given by `header` replace original request headers of the same name; without a `Content-Type`, the request carries the `data-type` default. `Content-Encoding`, `Transfer-Encoding`, and `Trailer` no longer appear, and the length matches the new body.

Subsequent request body rewrites and request scripts see the replaced body.
