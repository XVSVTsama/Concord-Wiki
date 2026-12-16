# <span class="concord-new-title">Rewrites</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite}

A rewrite changes a request or response whose URL matches. Two line forms:

```text
<URL regex> url <type> …
<URL regex> <request-header regex> url-and-header <type> …
```

### <span class="concord-new-title">Type case</span> {#type-case}

Types are case-insensitive.

### <span class="concord-new-title">URL regex</span> {#url-regex}

The URL regex contains no spaces. It matches when it matches any part of the full URL.

### <span class="concord-new-title">Regex case</span> {#regex-case}

Regexes are case-sensitive by default. `(?i)` makes one case-insensitive.

### <span class="concord-new-title">Where the types land</span> {#rewrite-targets}

The types land in:

- `mitm.url-rewrite`
- `mitm.header-rewrite`
- `mitm.body-rewrite`
- `mitm.map-local`
- `mitm.script`

### <span class="concord-new-title">Request processing order</span> {#request-order}

```text
request-header rewrite
URL rewrite and Map Local
request-body rewrite
request scripts
```

The processing order is as for the profile's own lines. A request passes through the stages above in order.

### <span class="concord-new-title">Response processing order</span> {#response-order}

```text
response-header rewrite
response-body rewrite
response scripts
```

A response passes through the stages above in order.

### <span class="concord-new-title">Only the first runs</span> {#first-only}

`url-rewrite` and `map-local` run only the first matching line.

### <span class="concord-new-title">All run</span> {#all-run}

`header-rewrite` and `body-rewrite` run all matching lines in list order. Later lines see what earlier ones changed.

## <span class="concord-new-title">`url`</span> {#url}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Position</span> {#url-position}

The value is the literal `url` after the URL regex. The type and that type's parameters follow.

### <span class="concord-new-title">When omitted</span> {#url-omitted}

There is no default form. With a request-header condition, the form is `url-and-header`.

### <span class="concord-new-title">Matching</span> {#url-matching}

The line is judged by the URL regex alone.

### <span class="concord-new-title">What the type decides</span> {#url-type}

The type after `url` decides which list the line lands in and at which stage it runs. See the type sections.

## <span class="concord-new-title">`url-and-header`</span> {#url-and-header}

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### <span class="concord-new-title">Position</span> {#url-and-header-position}

The value is the literal `url-and-header` after the URL regex and the request-header regex. The type and that type's parameters follow.

### <span class="concord-new-title">Request-header regex</span> {#url-and-header-regex}

The header regex may contain spaces. It is all the text between the URL regex and `url-and-header`.

### <span class="concord-new-title">When omitted</span> {#url-and-header-omitted}

Judged by URL alone, the form is `url`.

### <span class="concord-new-title">Matching</span> {#url-and-header-matching}

The line runs only when both the URL and the request-header text match.

### <span class="concord-new-title">Request-header text</span> {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

In the header text, the first line is the request line, and each following line is one `name: value`. Lines end with CRLF, and a final empty line closes it.

### <span class="concord-new-title">Request line</span> {#url-and-header-request-line}

The request line holds only method, path, and version. The host stands on the `Host:` line right after it.

### <span class="concord-new-title">Types it applies to</span> {#url-and-header-types}

Every type may carry this condition, response and script types included. It is always judged against the request headers.

### <span class="concord-new-title">Judging within a stage</span> {#url-and-header-stage}

Within one stage, each line's header condition is judged against the headers as they were at the start of that stage.

## <span class="concord-new-title">`reject`</span> {#reject}

```text
^https://ads\.example\.com/ url reject
```

### <span class="concord-new-title">Parameters</span> {#reject-params}

No parameters. The type part has no default; it is required.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#reject-response}

On a match it answers directly with an empty 404 response. It does not go upstream.

### <span class="concord-new-title">Later stages</span> {#reject-later}

Map Local and the later stages do not run.

### <span class="concord-new-title">First match</span> {#reject-first}

`url-rewrite` runs only the first matching line.

## <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### <span class="concord-new-title">Parameters</span> {#reject-200-params}

No parameters. The type part has no default; it is required.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-200-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#reject-200-response}

On a match it answers directly with an empty 200 response and does not go upstream. Otherwise as `reject`.

## <span class="concord-new-title">`reject-img`</span> {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### <span class="concord-new-title">Parameters</span> {#reject-img-params}

No parameters. The type part has no default; it is required.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-img-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#reject-img-response}

On a match it answers 200 with a 1×1 GIF, `Content-Type: image/gif`. It does not go upstream; otherwise as `reject`.

## <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Parameters</span> {#reject-dict-params}

No parameters. The type part has no default; it is required.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-dict-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#reject-dict-response}

On a match it answers 200 with `{}`, `Content-Type: application/json`. It does not go upstream; otherwise as `reject`.

## <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### <span class="concord-new-title">Parameters</span> {#reject-array-params}

No parameters. The type part has no default; it is required.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-array-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#reject-array-response}

On a match it answers 200 with `[]`, `Content-Type: application/json`. It does not go upstream; otherwise as `reject`.

## <span class="concord-new-title">`302`</span> {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### <span class="concord-new-title">Target</span> {#302-target-value}

The value is one target, containing no spaces. The target is required; there is no default target.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#302-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#302-response}

On a match it answers 302 with an empty body.

### <span class="concord-new-title">`Location`</span> {#302-location}

`Location` is the result of replacing the part of the URL the regex matched with the target. The unmatched parts before and after are kept.

### <span class="concord-new-title">Capture groups</span> {#302-capture}

The target may reference capture groups, as `$1` above.

### <span class="concord-new-title">Later stages</span> {#302-later}

The request does not go upstream. Map Local and the later stages do not run.

## <span class="concord-new-title">`307`</span> {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### <span class="concord-new-title">Target</span> {#307-target-value}

The value is one target, containing no spaces. The target is required; there is no default target.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#307-target}

It lands in `mitm.url-rewrite`.

### <span class="concord-new-title">Response</span> {#307-response}

On a match it answers 307. Otherwise as `302`.

## <span class="concord-new-title">`request-header`</span> {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### <span class="concord-new-title">Form</span> {#request-header-form}

The value is `<regex> request-header <replacement>`. The type is repeated between the regex and the replacement.

### <span class="concord-new-title">Spaces</span> {#request-header-spaces}

Both may contain spaces. The regex is the text before the first `request-header ` separator.

### <span class="concord-new-title">When omitted</span> {#request-header-omitted}

The regex is required. The replacement may be empty, deleting the matched text.

### <span class="concord-new-title">Request direction of `mitm.header-rewrite`</span> {#request-header-target}

It lands in the request direction of `mitm.header-rewrite`. It runs at the request-header rewrite stage, before URL rewrite.

### <span class="concord-new-title">Replacement scope</span> {#request-header-scope}

The regex replaces over the whole request-header text, request line and all headers. Every match is replaced, and the replacement may reference capture groups.

### <span class="concord-new-title">What can change</span> {#request-header-changes}

Method, path, and headers can change this way. The target host stays the original one.

### <span class="concord-new-title">Run order</span> {#request-header-order}

All matching lines run in list order. Later lines see the headers earlier ones changed.

## <span class="concord-new-title">`response-header`</span> {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### <span class="concord-new-title">Form</span> {#response-header-form}

The value is `<regex> response-header <replacement>`. The type is repeated between the regex and the replacement.

### <span class="concord-new-title">Spaces</span> {#response-header-spaces}

Both may contain spaces.

### <span class="concord-new-title">When omitted</span> {#response-header-omitted}

The regex is required. The replacement may be empty, deleting the matched text.

### <span class="concord-new-title">Response direction of `mitm.header-rewrite`</span> {#response-header-target}

It lands in the response direction of `mitm.header-rewrite`. It runs at the response-header rewrite stage, before response-body rewrite.

### <span class="concord-new-title">Replacement scope</span> {#response-header-scope}

The regex replaces over the whole response-header text, status line and all headers. Every match is replaced, and the replacement may reference capture groups.

### <span class="concord-new-title">What can change</span> {#response-header-changes}

Status code and headers can change this way.

### <span class="concord-new-title">Run order</span> {#response-header-order}

All matching lines run in list order.

## <span class="concord-new-title">`request-body`</span> {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### <span class="concord-new-title">Form</span> {#request-body-form}

The value is `<regex> request-body <replacement>`. The type is repeated between the regex and the replacement.

### <span class="concord-new-title">Spaces</span> {#request-body-spaces}

Both may contain spaces.

### <span class="concord-new-title">When omitted</span> {#request-body-omitted}

The regex is required. The replacement may be empty, deleting the matched text.

### <span class="concord-new-title">Request direction of `mitm.body-rewrite`</span> {#request-body-target}

It lands in the request direction of `mitm.body-rewrite`. It runs at the request-body rewrite stage.

### <span class="concord-new-title">Stage position</span> {#request-body-stage}

It sits after URL rewrite and Map Local. It sits before request scripts.

### <span class="concord-new-title">Replacement scope</span> {#request-body-scope}

The regex replaces over the request body. Every match is replaced, and the replacement may reference capture groups.

### <span class="concord-new-title">`^`, `$`, and `.`</span> {#request-body-anchors}

`^` and `$` match at line starts and ends. `.` does not cross lines.

### <span class="concord-new-title">Compressed body</span> {#request-body-compressed}

A compressed body takes part decoded. The rewritten body is UTF-8 text without `Content-Encoding`.

### <span class="concord-new-title">Run order</span> {#request-body-order}

All matching lines run in list order. Later lines see the body earlier ones changed.

## <span class="concord-new-title">`response-body`</span> {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### <span class="concord-new-title">Form</span> {#response-body-form}

The value is `<regex> response-body <replacement>`. The type is repeated between the regex and the replacement.

### <span class="concord-new-title">Spaces</span> {#response-body-spaces}

Both may contain spaces.

### <span class="concord-new-title">When omitted</span> {#response-body-omitted}

The regex is required. The replacement may be empty, deleting the matched text.

### <span class="concord-new-title">Response direction of `mitm.body-rewrite`</span> {#response-body-target}

It lands in the response direction of `mitm.body-rewrite`. It runs at the response-body rewrite stage.

### <span class="concord-new-title">Stage position</span> {#response-body-stage}

It sits after response-header rewrite. It sits before response scripts.

### <span class="concord-new-title">Replacement scope</span> {#response-body-scope}

The regex replaces over the response body. Otherwise as `request-body`.

## <span class="concord-new-title">`jsonjq-request-body`</span> {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### <span class="concord-new-title">jq expression</span> {#jsonjq-request-body-expr}

The value is one jq expression, all the text after the type, which may contain spaces. When the whole expression is wrapped in a pair of single or double quotes, the quotes come off.

### <span class="concord-new-title">When omitted</span> {#jsonjq-request-body-omitted}

The expression is required. There is no default expression.

### <span class="concord-new-title">Request-direction jq form of `mitm.body-rewrite`</span> {#jsonjq-request-body-target}

It lands in the request-direction jq form of `mitm.body-rewrite`. It runs at the request-body rewrite stage.

### <span class="concord-new-title">Body</span> {#jsonjq-request-body-body}

The request body is a single JSON value. The first value the expression produces becomes the new body.

### <span class="concord-new-title">With no output</span> {#jsonjq-request-body-no-output}

With no output, the body stays as it was.

### <span class="concord-new-title">Run order</span> {#jsonjq-request-body-order}

All matching lines run in list order.

## <span class="concord-new-title">`jsonjq-response-body`</span> {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### <span class="concord-new-title">jq expression</span> {#jsonjq-response-body-expr}

The value is one jq expression, all the text after the type, which may contain spaces. When the whole expression is wrapped in a pair of single or double quotes, the quotes come off.

### <span class="concord-new-title">When omitted</span> {#jsonjq-response-body-omitted}

The expression is required. There is no default expression.

### <span class="concord-new-title">Response-direction jq form of `mitm.body-rewrite`</span> {#jsonjq-response-body-target}

It lands in the response-direction jq form of `mitm.body-rewrite`. It runs at the response-body rewrite stage.

### <span class="concord-new-title">Body</span> {#jsonjq-response-body-body}

The response body is a single JSON value. The first value the expression produces becomes the new body.

### <span class="concord-new-title">With no output</span> {#jsonjq-response-body-no-output}

With no output, the body stays as it was.

### <span class="concord-new-title">Run order</span> {#jsonjq-response-body-order}

All matching lines run in list order.

## <span class="concord-new-title">`echo-response`</span> {#echo-response}

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### <span class="concord-new-title">Form</span> {#echo-response-form}

The value is `<Content-Type>[\r\n<name>: <value>…] echo-response <file>`. The type is repeated between the response headers and the file.

### <span class="concord-new-title">First header segment</span> {#echo-response-first}

The first header segment is the Content-Type.

### <span class="concord-new-title">Further header segments</span> {#echo-response-rest}

Each following segment, separated by a literal `\r\n`, is `<name>: <value>`. A name may appear in several segments, all kept in the response.

### <span class="concord-new-title">File</span> {#echo-response-file}

The file is a relative path (a module attachment) or a URL.

### <span class="concord-new-title">When omitted</span> {#echo-response-omitted}

The Content-Type segment and the file are required. The other response headers may be omitted.

### <span class="concord-new-title">`mitm.map-local`</span> {#echo-response-target}

It lands in `mitm.map-local`.

### <span class="concord-new-title">Response</span> {#echo-response-response}

On a match it answers directly with that file as the body, status 200. The request does not go upstream.

### <span class="concord-new-title">`Content-Type`</span> {#echo-response-content-type}

The response `Content-Type` is the value written in the line.

### <span class="concord-new-title">First match</span> {#echo-response-first-match}

`map-local` runs only the first matching line.

## <span class="concord-new-field">Script rewrites</span> {#rewrite-script}

### <span class="concord-new-title">Script path</span> {#rewrite-script-path}

The first field of a script type's parameter is the script path: a remote URL, or a relative path (a module attachment).

### <span class="concord-new-title">Script name</span> {#rewrite-script-name}

The script name is the file-name part of the path. Anything after `?` or `#` in the path does not count into the name.

### <span class="concord-new-title">`mitm.script`</span> {#rewrite-script-target}

Scripts land in `mitm.script`.

### <span class="concord-new-title">Within one stage</span> {#rewrite-script-stage}

Within one stage, the first line whose pattern and header condition both match runs. The rest do not.

### <span class="concord-new-title">`body` and `bodyBytes`</span> {#rewrite-script-body}

In the script, `body` is a string, bytes when not UTF-8. `bodyBytes` stands beside it.

### <span class="concord-new-title">Run timeout</span> {#rewrite-script-timeout}

The run timeout defaults to 5 seconds.

## <span class="concord-new-title">`script-request-header`</span> {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### <span class="concord-new-title">Script path</span> {#script-request-header-path}

The value is the script path, required. It does not wait for the full body.

### <span class="concord-new-title">When it runs</span> {#script-request-header-when}

It runs before the request is sent, when the request headers arrive. `$request.body` does not appear.

### <span class="concord-new-title">`$done` result</span> {#script-request-header-done}

The `$done` result can change the URL and request headers. It can also answer directly with a response, or abort the request.

## <span class="concord-new-title">`script-request-body`</span> {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### <span class="concord-new-title">Script path</span> {#script-request-body-path}

The value is the script path, required. It waits for the full request body.

### <span class="concord-new-title">When it runs</span> {#script-request-body-when}

It runs before the request is sent. The full request body is in `$request.body`; the property does not appear when the body is empty.

### <span class="concord-new-title">`$done` result</span> {#script-request-body-done}

The `$done` result can change the URL, request headers, and request body. It can also answer directly with a response, or abort the request.

## <span class="concord-new-title">`script-response-header`</span> {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### <span class="concord-new-title">Script path</span> {#script-response-header-path}

The value is the script path, required. It does not wait for the full body.

### <span class="concord-new-title">When it runs</span> {#script-response-header-when}

It runs after the response returns, when the response headers arrive. `$response.body` does not appear.

### <span class="concord-new-title">`$request` and `$response`</span> {#script-response-header-vars}

The script has both `$request` and `$response`. `$request` is the original request, without body.

### <span class="concord-new-title">`$done` result</span> {#script-response-header-done}

The `$done` result can change the status code and response headers. It can also abort the response.

## <span class="concord-new-title">`script-response-body`</span> {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### <span class="concord-new-title">Script path</span> {#script-response-body-path}

The value is the script path, required. It waits for the full response body.

### <span class="concord-new-title">When it runs</span> {#script-response-body-when}

It runs after the response returns and before it reaches the client. The full response body is in `$response.body`; the property does not appear when the body is empty.

### <span class="concord-new-title">`$request` and `$response`</span> {#script-response-body-vars}

The script has both `$request` and `$response`. `$request` is the original request, without body.

### <span class="concord-new-title">`$done` result</span> {#script-response-body-done}

The `$done` result can change the status code, response headers, and response body. It can also abort the response.

## <span class="concord-new-title">`script-echo-response`</span> {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Script path</span> {#script-echo-response-path}

The value is the script path, required. It does not wait for the full body.

### <span class="concord-new-title">When it runs</span> {#script-echo-response-when}

It runs in the request phase, when the request headers arrive, and the script produces the response. The request does not go upstream.

### <span class="concord-new-title">`$request.body`</span> {#script-echo-response-body}

`$request.body` does not appear.

## <span class="concord-new-title">`script-analyze-echo-response`</span> {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">Script path</span> {#script-analyze-echo-response-path}

The value is the script path, required. It waits for the full request body.

### <span class="concord-new-title">When it runs</span> {#script-analyze-echo-response-when}

It runs in the request phase and the script produces the response. The request does not go upstream.

### <span class="concord-new-title">Difference from `script-echo-response`</span> {#script-analyze-echo-response-diff}

It differs in waiting for the full request body. The body is in `$request.body`; the property does not appear when the body is empty.
