# <span class="concord-new-title">Rewrites</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

A rewrite changes a request or response whose URL matches.
Two line forms:

```text
<URL regex> url <type> …
<URL regex> <request-header regex> url-and-header <type> …
```

Types are case-insensitive. The URL regex contains no spaces and
matches when it matches any part of the full URL; regexes are
case-sensitive by default, and `(?i)` makes one
case-insensitive. The types land in `mitm.url-rewrite`,
`mitm.header-rewrite`, `mitm.body-rewrite`, `mitm.map-local`,
and `mitm.script`, in the same processing order as the
profile's own lines: a request passes through request-header
rewrite, URL rewrite and Map Local, request-body rewrite, and
request scripts; a response passes through response-header
rewrite, response-body rewrite, and response scripts.
`url-rewrite` and `map-local` run only the first matching line;
`header-rewrite` and `body-rewrite` run all matching lines in
list order, later lines seeing what earlier ones changed.

| Type | Parameters | Lands in |
|---|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | None | `url-rewrite` |
| `302`, `307` | One target | `url-rewrite` |
| `request-header`, `response-header` | `<regex> <type> <replacement>` | `header-rewrite` |
| `request-body`, `response-body` | `<regex> <type> <replacement>` | `body-rewrite` |
| `jsonjq-request-body`, `jsonjq-response-body` | jq expression | `body-rewrite` |
| `echo-response` | `<Content-Type>[\r\n<name>: <value>…] echo-response <file>` | `map-local` |
| `script-request-header`, `script-request-body`, `script-response-header`, `script-response-body`, `script-echo-response`, `script-analyze-echo-response` | Script path | `script` |

## <span class="concord-new-title">Match by URL only (url)</span> {#url}

Values: the literal `url` after the URL regex, followed by the type and that type's parameters. When omitted: there is no default form; with a request-header condition, the form is `url-and-header`.

```text
^https://ads\.example\.com/ url reject-dict
```

The line is judged by the URL regex alone. The type after `url`
decides which list the line lands in and at which stage it runs;
see the type sections.

## <span class="concord-new-title">Match by URL and request headers (url-and-header)</span> {#url-and-header}

Values: the literal `url-and-header` after the URL regex and the request-header regex, followed by the type and that type's parameters. The header regex may contain spaces; it is all the text between the URL regex and `url-and-header`. When omitted: judged by URL alone, the form is `url`.

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

The line runs only when both the URL and the request-header text
match. In the header text, the first line is the request line,
each following line is one `name: value`, lines end with CRLF,
and a final empty line closes it; the request line holds only
method, path, and version, with the host on the `Host:` line
right after. Every type may carry this condition, response and
script types included: it is always judged against the request
headers. Within one stage, each line's header condition is
judged against the headers as they were at the start of that
stage.

## <span class="concord-new-title">Reject with empty 404 (reject)</span> {#reject}

Values: no parameters. When omitted: the type part has no default; it is required.

```text
^https://ads\.example\.com/ url reject
```

Lands in `mitm.url-rewrite`. On a match it answers directly with
an empty 404 response and does not go upstream; Map Local and
the later stages do not run. `url-rewrite` runs only the first
matching line.

## <span class="concord-new-title">Empty 200 response (reject-200)</span> {#reject-200}

Values: no parameters. When omitted: the type part has no default; it is required.

```text
^https://ads\.example\.com/ url reject-200
```

Lands in `mitm.url-rewrite`. On a match it answers directly with
an empty 200 response and does not go upstream; otherwise as
`reject`.

## <span class="concord-new-title">Return a 1×1 GIF (reject-img)</span> {#reject-img}

Values: no parameters. When omitted: the type part has no default; it is required.

```text
^https://ads\.example\.com/banner url reject-img
```

Lands in `mitm.url-rewrite`. On a match it answers 200 with a
1×1 GIF, `Content-Type: image/gif`, and does not go upstream;
otherwise as `reject`.

## <span class="concord-new-title">Return an empty JSON object (reject-dict)</span> {#reject-dict}

Values: no parameters. When omitted: the type part has no default; it is required.

```text
^https://ads\.example\.com/ url reject-dict
```

Lands in `mitm.url-rewrite`. On a match it answers 200 with
`{}`, `Content-Type: application/json`, and does not go
upstream; otherwise as `reject`.

## <span class="concord-new-title">Return an empty JSON array (reject-array)</span> {#reject-array}

Values: no parameters. When omitted: the type part has no default; it is required.

```text
^https://ads\.example\.com/list url reject-array
```

Lands in `mitm.url-rewrite`. On a match it answers 200 with
`[]`, `Content-Type: application/json`, and does not go
upstream; otherwise as `reject`.

## <span class="concord-new-title">302 redirect (302)</span> {#302}

Values: one target, containing no spaces. When omitted: the target is required; there is no default target.

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

Lands in `mitm.url-rewrite`. On a match it answers 302 with an
empty body; `Location` is the result of replacing the part of
the URL the regex matched with the target, the unmatched parts
before and after kept. The target may reference capture groups,
as `$1` above. The request does not go upstream; Map Local and
the later stages do not run.

## <span class="concord-new-title">307 redirect (307)</span> {#307}

Values: one target, containing no spaces. When omitted: the target is required; there is no default target.

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

Lands in `mitm.url-rewrite`. On a match it answers 307;
otherwise as `302`.

## <span class="concord-new-title">Request header rewrite (request-header)</span> {#request-header}

Values: `<regex> request-header <replacement>`, the type repeated between the regex and the replacement; both may contain spaces, and the regex is the text before the first `request-header ` separator. When omitted: the regex is required; the replacement may be empty, deleting the matched text.

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

Lands in the request direction of `mitm.header-rewrite` and
runs at the request-header rewrite stage, before URL rewrite.
The regex replaces over the whole request-header text (request
line and all headers), every match replaced, and the replacement
may reference capture groups; method, path, and headers can
change this way, while the target host stays the original one.
All matching lines run in list order, later lines seeing the
headers earlier ones changed.

## <span class="concord-new-title">Response header rewrite (response-header)</span> {#response-header}

Values: `<regex> response-header <replacement>`, the type repeated between the regex and the replacement; both may contain spaces. When omitted: the regex is required; the replacement may be empty, deleting the matched text.

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

Lands in the response direction of `mitm.header-rewrite` and
runs at the response-header rewrite stage, before response-body
rewrite. The regex replaces over the whole response-header text
(status line and all headers), every match replaced, and the
replacement may reference capture groups; status code and
headers can change this way. All matching lines run in list
order.

## <span class="concord-new-title">Request body rewrite (request-body)</span> {#request-body}

Values: `<regex> request-body <replacement>`, the type repeated between the regex and the replacement; both may contain spaces. When omitted: the regex is required; the replacement may be empty, deleting the matched text.

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

Lands in the request direction of `mitm.body-rewrite` and runs
at the request-body rewrite stage, after URL rewrite and Map
Local and before request scripts. The regex replaces over the
request body, every match replaced, and the replacement may
reference capture groups; `^` and `$` match at line starts and
ends, and `.` does not cross lines. A compressed body takes
part decoded; the rewritten body is UTF-8 text without
`Content-Encoding`. All matching lines run in list order, later
lines seeing the body earlier ones changed.

## <span class="concord-new-title">Response body rewrite (response-body)</span> {#response-body}

Values: `<regex> response-body <replacement>`, the type repeated between the regex and the replacement; both may contain spaces. When omitted: the regex is required; the replacement may be empty, deleting the matched text.

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

Lands in the response direction of `mitm.body-rewrite` and runs
at the response-body rewrite stage, after response-header
rewrite and before response scripts. The regex replaces over
the response body; otherwise as `request-body`.

## <span class="concord-new-title">jq request body rewrite (jsonjq-request-body)</span> {#jsonjq-request-body}

Values: one jq expression, all the text after the type, which may contain spaces; when the whole expression is wrapped in a pair of single or double quotes, the quotes come off. When omitted: the expression is required; there is no default expression.

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

Lands in the request-direction jq form of `mitm.body-rewrite`
and runs at the request-body rewrite stage. The request body is
a single JSON value; the first value the expression produces
becomes the new body, and with no output the body stays as it
was. All matching lines run in list order.

## <span class="concord-new-title">jq response body rewrite (jsonjq-response-body)</span> {#jsonjq-response-body}

Values: one jq expression, all the text after the type, which may contain spaces; when the whole expression is wrapped in a pair of single or double quotes, the quotes come off. When omitted: the expression is required; there is no default expression.

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

Lands in the response-direction jq form of `mitm.body-rewrite`
and runs at the response-body rewrite stage. The response body
is a single JSON value; the first value the expression produces
becomes the new body, and with no output the body stays as it
was. All matching lines run in list order.

## <span class="concord-new-title">Respond with file contents (echo-response)</span> {#echo-response}

Values: `<Content-Type>[\r\n<name>: <value>…] echo-response <file>`, the type repeated between the response headers and the file. The first header segment is the Content-Type; each following segment, separated by a literal `\r\n`, is `<name>: <value>`, and a name may appear in several segments, all kept in the response. The file is a relative path (a module attachment) or a URL. When omitted: the Content-Type segment and the file are required; the other response headers may be omitted.

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

Lands in `mitm.map-local`. On a match it answers directly with
that file as the body, status 200, and the request does not go
upstream; the response `Content-Type` is the value written in
the line. `map-local` runs only the first matching line.

## <span class="concord-new-field">Script rewrites</span> {#rewrite-script}

The first field of a script type's parameter is the script path:
a remote URL, or a relative path (a module attachment). The
script name is the file-name part of the path; anything after
`?` or `#` in the path does not count into the name. Scripts
land in `mitm.script`; within one stage, the first line whose
pattern and header condition both match runs, and the rest do
not. In the script, `body` is a string (bytes when not UTF-8),
with `bodyBytes` beside it. The run timeout defaults to 5
seconds.

| Type | Phase | Waits for the full body |
|---|---|---|
| `script-request-header` | Request | No |
| `script-request-body` | Request | Yes |
| `script-response-header` | Response | No |
| `script-response-body` | Response | Yes |
| `script-echo-response` | Request | No |
| `script-analyze-echo-response` | Request | Yes |

## <span class="concord-new-title">Request header script (script-request-header)</span> {#script-request-header}

Values: the script path. When omitted: the script path is required; it does not wait for the full body.

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

Runs before the request is sent, when the request headers
arrive; `$request.body` does not appear. The `$done` result can
change the URL and request headers, answer directly with a
response, or abort the request.

## <span class="concord-new-title">Request body script (script-request-body)</span> {#script-request-body}

Values: the script path. When omitted: the script path is required; it waits for the full request body.

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

Runs before the request is sent, with the full request body in
`$request.body` (the property does not appear when the body is
empty). The `$done` result can change the URL, request headers,
and request body, answer directly with a response, or abort the
request.

## <span class="concord-new-title">Response header script (script-response-header)</span> {#script-response-header}

Values: the script path. When omitted: the script path is required; it does not wait for the full body.

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

Runs after the response returns, when the response headers
arrive; `$response.body` does not appear. The script has both
`$request` (the original request, without body) and `$response`.
The `$done` result can change the status code and response
headers, or abort the response.

## <span class="concord-new-title">Response body script (script-response-body)</span> {#script-response-body}

Values: the script path. When omitted: the script path is required; it waits for the full response body.

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

Runs after the response returns and before it reaches the
client, with the full response body in `$response.body` (the
property does not appear when the body is empty). The script has
both `$request` (the original request, without body) and
`$response`. The `$done` result can change the status code,
response headers, and response body, or abort the response.

## <span class="concord-new-title">Script-generated response (script-echo-response)</span> {#script-echo-response}

Values: the script path. When omitted: the script path is required; it does not wait for the full body.

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

Runs in the request phase, when the request headers arrive, and
the script produces the response; the request does not go
upstream. `$request.body` does not appear.

## <span class="concord-new-title">Script response after reading the request body (script-analyze-echo-response)</span> {#script-analyze-echo-response}

Values: the script path. When omitted: the script path is required; it waits for the full request body.

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

Runs in the request phase and the script produces the response;
the request does not go upstream. It differs from
`script-echo-response` in waiting for the full request body,
which is in `$request.body` (the property does not appear when
the body is empty).
