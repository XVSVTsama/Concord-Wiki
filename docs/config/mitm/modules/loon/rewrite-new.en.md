# <span class="concord-new-title">Rewrite (new syntax)</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-new}

The order of a new-style line is phase, condition, `then`, actions, with
actions joined by `|` and running in written order:

```text
request if <condition> then <action>[ | <action>…]
response if <condition> then <action>[ | <action>…]
```

A `request` line runs in the request phase and a `response` line in the
response phase; when the condition holds, the actions after `then` run.

## <span class="concord-new-field">Conditions</span> {#condition}

A single test is `${variable} == <value>` (equal) or
`${variable} ~= /<regex>/[ims]` (regex match), combined with `&&`,
`\|\|`, and parentheses; `&&` groups before `\|\|`.

| Variable | `==` value | `~=` value | Meaning |
|---|---|---|---|
| `${url}` | String (whole-string equality) | Regex | The request URL |
| `${request.method}` | String | Regex | The request method |
| `${response.status}` | Number | Regex | The response status code; `response` lines only |
| `${request.header['<name>']}` | String or `null` | Regex | A request header; `== null` means the header does not exist |
| `${response.header['<name>']}` | String or `null` | Regex | A response header; `response` lines only; `== null` as above |
| `${argument-name}` | A value of the same type | Regex (the argument is a string) | A declared argument |

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

The first line's condition is the request method `POST` and a URL match,
and its action sets the request header `X-Env`; the second line's
condition is status code 200 and a response `Content-Type` header
matching the JSON regex, and its action deletes `data.ads`.

The regex of `~=` can also be given by a string argument:
`${url} ~= ${pattern}`. The regex flags are `i`, `m`, and `s`,
written after the regex.

The subjects of a `request` line's condition do not include the
response status or response headers. Inside `\|\|` or a
parenthesized group, URL tests and header tests are separate, as are
request-header and response-header tests; top-level `&&` can join
different subjects.

### <span class="concord-new-title">Request URL (${url})</span> {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
```

`${url}` is the request URL. The `==` value is a string and holds
on whole-string equality; the `~=` value is a regex and holds when
the regex matches within the URL. `url.replace` and `redirect` are
written after a single URL regex test, whose captures the target
string references.

### <span class="concord-new-title">Request method (${request.method})</span> {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`${request.method}` is the request method. The `==` value is a
string such as `"POST"`; the `~=` value is a regex judged against
the method text. Both request and response lines can test the
request method.

### <span class="concord-new-title">Response status code (${response.status})</span> {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` is the response status code, for `response`
lines only. The `==` value is a number such as `200`; the `~=`
value is a regex judged against the status code's digit text.

### <span class="concord-new-title">Request header (${request.header['<name>']})</span> {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`${request.header['<name>']}` is the value of the request header
named `<name>`. The `==` value is a string and holds on
whole-string equality; `== null` means the header does not exist.
The `~=` value is a regex judged against the header value, where
`^` and `$` in the regex are the start and end of the header value.

### <span class="concord-new-title">Response header (${response.header['<name>']})</span> {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<name>']}` is the value of the response header
named `<name>`, for `response` lines only. `==`, `== null`, and
`~=` mean the same as for a request header.

### <span class="concord-new-title">Argument value (${argument-name})</span> {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${argument-name}` is the value of an argument declared in
`[Argument]`, of the declared type: boolean for `switch`, a number
for `type=number`, a string otherwise. The `==` value has the same
type as the argument; for a string argument the `~=` value is a
regex judged against the argument text. An argument test is decided
by the argument's current value when the module is read, and combines
with the other tests through `&&` and `\|\|`.

## <span class="concord-new-field">Captures</span> {#capture}

`as <name>` after `~=` captures the regex's groups:

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${m.1}` is the regex's first capturing group: the path part of the old
URL.

`${<name>.<group-number>}` is used in the target string of
`url.replace` / `redirect`. Group numbers start at 0: `0` is the
whole match, `1` onwards are the regex's capturing groups; `(?:…)`
has no group number and a named group has one.

A capture is written after a single URL regex test. A capture name
differs from every argument name, and capture names differ from each
other.

## <span class="concord-new-field">Actions</span> {#new-actions}

Actions are joined by `|` and run in written order. `request.…`
actions apply to `request` lines and `response.…` actions to
`response` lines. The arguments of header, JSON, and body-replacement
actions can be written as equal-length arrays, giving several groups
at once; every argument is an array, all of the same non-zero length,
the groups corresponding in array order:

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

A JSON action's value can be a string, a number, `true`/`false`/`null`,
or an argument `${name}` (type preserved). A string is written as a
double-quoted or backtick string, the backtick string's content being
a literal string. Key paths are dot-separated, `[n]` is an array item,
and a `$` prefix is allowed, as in `data.ads[0]` or `$.data.ads`.

### <span class="concord-new-title">Rewrite request URL (url.replace)</span> {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace("<target>")` rewrites the request URL and sends it on.
The target is a double-quoted string; `${argument-name}` in it is the
argument value's text and `${<capture-name>.<group-number>}` is a
capture group. It is written after a single URL regex test, and its
condition subjects do not include the response.

### <span class="concord-new-title">Redirect (redirect)</span> {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

`redirect(302|307, "<target>")` redirects with that status code to
the target string, capture and argument references as in
`url.replace`. It is written after a single URL regex test, and its
condition subjects do not include the response.

### <span class="concord-new-title">Reject with a status code (reject)</span> {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

`reject(<status-code>[, "<body>"])` answers with that status code,
the body empty when omitted. The status code is 200–599. Its
condition subjects do not include the response; a match is answered
at once and nothing is sent upstream.

### <span class="concord-new-title">Reject with a 1×1 GIF (reject_img)</span> {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

`reject_img(<status-code>)` answers a 1×1 GIF with that status code,
200–599, taking the status code as its only argument. Its condition
subjects do not include the response.

### <span class="concord-new-title">Reject with an empty object (reject_dict)</span> {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

`reject_dict(<status-code>)` answers `{}` with that status code,
200–599, taking the status code as its only argument. Its condition
subjects do not include the response.

### <span class="concord-new-title">Reject with an empty array (reject_array)</span> {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

`reject_array(<status-code>)` answers `[]` with that status code,
200–599, taking the status code as its only argument. Its condition
subjects do not include the response.

### <span class="concord-new-title">Reject with an empty video (reject_video)</span> {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

`reject_video(<status-code>)` answers an empty `video/mp4` body
with that status code, 200–599, taking the status code as its only
argument. Its condition subjects do not include the response.

### <span class="concord-new-title">Add request/response headers (request.header.add / response.header.add)</span> {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
```

`request.header.add("<name>", "<value>")` adds a header to the
request head and `response.header.add("<name>", "<value>")` to the
response head. When a header of the same name already exists, the
new value stands alongside the old. The arguments can be
equal-length arrays adding several groups at once.

### <span class="concord-new-title">Set request/response headers (request.header.set / response.header.set)</span> {#header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

`request.header.set("<name>", "<value>")` deletes same-named
request headers, then adds; `response.header.set("<name>",
"<value>")` does the same on the response head. The result is one
header of that name with the given value. The arguments can be
equal-length arrays setting several groups at once.

### <span class="concord-new-title">Delete request/response headers (request.header.del / response.header.del)</span> {#header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

`request.header.del("<name>")` deletes the named request header and
`response.header.del("<name>")` the named response header. The
argument can be an array deleting several names at once.

### <span class="concord-new-title">Regex-replace request/response header values (request.header.replace / response.header.replace)</span> {#header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
```

`request.header.replace("<name>", /<regex>/, "<replacement>")`
regex-replaces within the request header's value, and
`response.header.replace` does the same on a response header. `$1`
and the like in the replacement are that regex's capture groups. The
arguments can be equal-length arrays giving several groups at once.

### <span class="concord-new-title">Regex-replace request/response body (request.body.replace / response.body.replace)</span> {#body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
```

`request.body.replace(/<regex>/, "<replacement>")` regex-replaces
within the request body, and `response.body.replace` within the
response body. `$1` and the like in the replacement are that regex's
capture groups. The arguments can be equal-length arrays, the pairs
acting on the same body in turn.

### <span class="concord-new-title">Write request/response JSON key paths (request.json.add / response.json.add)</span> {#json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
```

`request.json.add("<key-path>", <value>)` writes the value at the
key path in the request JSON, and `response.json.add` does the same
in the response JSON. It writes even if the path is absent, and an
existing value is overwritten by the new one. The arguments can be
equal-length arrays giving several groups at once, acting on the
same body in turn.

### <span class="concord-new-title">Replace existing request/response JSON key paths (request.json.replace / response.json.replace)</span> {#json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
```

`request.json.replace("<key-path>", <value>)` writes the value at
the key path in the request JSON, and `response.json.replace` does
the same in the response JSON. It does not write if the path is
absent or its current value is `null`. The arguments can be
equal-length arrays giving several groups at once.

### <span class="concord-new-title">Delete request/response JSON key paths (request.json.delete / response.json.delete)</span> {#json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

`request.json.delete("<key-path>")` deletes that path in the
request JSON and `response.json.delete` in the response JSON. The
argument can be an array deleting several paths at once.

### <span class="concord-new-title">Transform request/response JSON with jq (request.json.jq / response.json.jq)</span> {#json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

`request.json.jq("<jq expression>")` transforms the request JSON
body with a jq expression, and `response.json.jq` the response JSON
body. The expression is a string; `${argument-name}` in it is the
argument value's text.

### <span class="concord-new-title">Transform request/response JSON with a jq file (request.json.jq_file / response.json.jq_file)</span> {#json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

In `request.json.jq_file("<jq file>")` the expression is that file's
contents, acting on the request JSON body; `response.json.jq_file`
does the same on the response JSON body. The file path is a string.

### <span class="concord-new-title">Mock request/response body (request.body.mock / response.body.mock)</span> {#body-mock}

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
```

`request.body.mock("<content-type>", "<data>"[, true|false])`
substitutes the request body sent upstream;
`response.body.mock("<content-type>", "<data>"[, <status-code>[,
true|false]])` answers with the data directly. Content types are the
legacy `data-type` values. A response mock's status code defaults to
200 and is 200–599; a request mock carries no status code. The
trailing boolean is the base64 marker: when `true`, the data is
base64-encoded data. A response mock is alone on its line or on the
same line as `response.header.…`, one response mock per line, and
its condition subjects do not include the response.

### <span class="concord-new-title">Mock request/response body from a file (request.body.mock_file / response.body.mock_file)</span> {#body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
```

The argument order of `request.body.mock_file(…)` and
`response.body.mock_file(…)` is as in `body.mock`, with the second
argument a file path and the data that file's contents. With the
base64 marker `true`, the file contents are base64-encoded data.

## <span class="concord-new-field">Strings</span> {#strings}

### <span class="concord-new-title">Double-quoted strings</span>

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}")
```

In a double-quoted string, `${argument-name}` stands for the argument
value's text, numeric and boolean arguments in their text form as
well; `\n`, `\r`, and `\t` are escape forms and any other `\x`
stands for `x`; `\${` is a literal `${`, not an argument reference.

### <span class="concord-new-title">Backtick strings</span>

```text
response if ${url} ~= /api/ then response.header.set(`X-Host`, `${host}`)
```

A backtick string's content is used literally, `${}` in it is not an
argument reference, and two backticks stand for one backtick.

A script path and the `tag` and `img_url` values are fixed strings;
a double-quoted string without an argument reference in them is the
same as a backtick string.
