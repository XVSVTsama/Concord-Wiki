# Rewrite (new syntax) {#rewrite-new}

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

A new `[Rewrite]` line consists of a phase (`request` or `response`), an `if` condition, and the actions after `then`; it applies to plain HTTP and HTTPS decrypted by MITM, and takes effect before rule matching. One line can contain multiple actions written with `|`; these actions enter the rewrite list for their respective type, keeping their written order within the same list.

A condition in the `request` phase can inspect only the URL, request method, request headers, and plugin arguments; the `response` phase can also inspect the response status code and response headers. Actions prefixed with `request.` are only allowed on `request` lines, and those prefixed with `response.` only on `response` lines. A condition that reads the response cannot then execute actions that take place before the answer; `response.body.mock(...)` is a special action that can give an answer directly, with restrictions in [Mock Body](#body-mock).

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

## Combination

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

In combinations, `&&` has higher precedence than `||`, and parentheses can change grouping. A top-level `&&` can join URL tests with header tests; but parts inside `||` or parentheses must belong to the same kind of object: URL tests cannot be mixed with header tests, nor can request-header tests be mixed with response-header tests. `request` lines have no readable response status or response headers. Plugin argument tests are folded by the current argument values when the module is read; see the `${enabled}` section for details.

## == {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

`==` compares a variable with a given value and holds when the two are equal. The right-hand side depends on the variable type: URL, method, and header values use strings (headers can also use `null` for missing), response status codes use numbers, and plugin arguments must match their declared type.

## ~= {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

`~=` performs a regex search in the value's text. A regex is written in `/…/`, optionally followed immediately by the `i`, `m`, or `s` flags, corresponding to case-insensitive, multiline, and letting `.` match newlines; the right-hand side can also be a string argument, in which case that argument's text is used as the regex source.

## ${url} {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${url}` is the full request URL. With `==`, the string on the right must equal the entire string exactly; with `~=`, the regex only needs to match anywhere in the URL. `url.replace` and `redirect` require exactly one plain URL regex test in the condition that is not wrapped in `||` or parentheses, and the target string can reference that test's captures.

## ${request.method} {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${request.method}` is the request method text. The right-hand side of `==` is a string (such as `"POST"`), the right-hand side of `~=` is a regex searched in the method name, and `^` and `$` in the regex refer to the start and end of the method name. Both request and response lines can test the request method.

## ${response.status} {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` is the response status code and can only be used on `response` lines. The right-hand side of `==` is a number (for example `200`); the right-hand side of `~=` is a regex matched against the decimal text of the status code, where `^` and `$` correspond to the start and end of that numeric text.

## ${request.header['X-Env']} {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

`${request.header['<name>']}` reads the value of the request header with that name; header-name lookup is case-insensitive. `== null` tests for a missing header, `== "…"` compares the full value, and `~=` performs a regex match on the header value. A missing header differs from one present with an empty value: the former yields `null`, while the latter yields an empty string. In the regex, `^` and `$` are the start and end of the header value.

## ${response.header['Content-Type']} {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<name>']}` reads the response header with that name and is only used on `response` lines. It supports the same comparison forms as request headers: `== null` tests for missing, `==` compares the full string, and `~=` performs a regex match; header-name lookup is still case-insensitive.

## ${enabled} {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${argument-name}` takes the value of an argument declared in `[Argument]`, preserving the declared type: `switch` is boolean, `type=number` is a number, and the rest are strings. With `==`, the right-hand side must have the same type as the argument; with `~=` on a string argument, the right-hand side is a regex matched against the argument text. Such tests are evaluated and folded by the current argument value when the module is read: false branches are removed, and when the whole condition is false the line is not enabled. They can be combined with other tests using `&&` and `||`.

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

## as m {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`as m` can only be written after a `~=` test and names the match result of that test; captures usable in the target string come from the URL regex. A capture name cannot duplicate a declared argument name, and multiple capture names on the same line cannot repeat either.

## ${m.1} {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

In the target string of `url.replace` and `redirect`, `${<capture-name>.<group-number>}` references a capture of the URL regex. Group numbers start at 0: 0 is the whole match, and 1 onward are the capture groups in order; the non-capturing group `(?:…)` takes no group number, and a named group takes one group number as usual.

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

Multiple actions on the same line are separated with this `|` notation; `request.…` actions are only used on `request` lines, and `response.…` only on `response` lines.

## request.…

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

Actions beginning with `request.` operate on the request and must be written on `request` lines.

## response.…

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

Actions beginning with `response.` operate on the response and must be written on `response` lines.

## Array form

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Edits of the same kind can be written in array form in bulk: every argument must be an array, all arrays must have the same non-empty length, and at execution the items at corresponding indices form a group that is applied in order. This form is only used for header, body, and JSON edit actions.

## JSON values

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

A JSON edit value can be a string, a number, `true`/`false`, or `null`, or `${name}` referencing an argument while keeping its declared type (a number argument stays a number, and a boolean argument stays a boolean). A string can come from either a double-quoted template or raw backtick text.

## Key path

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

A key path separates object keys with dots and selects array elements with `[n]`, for example `data.ads[0]`. A leading `$.` at the start of a path indicates starting from the body root, and parsing removes this root marker.

## url.replace {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace` rewrites the request address and then continues sending upstream, without sending a redirect to the client. The target string must be a double-quoted string: `${argument-name}` fills in the argument text, `${<capture-name>.<group-number>}` fills in a URL regex capture, and a plain `$` character is kept literally. It requires exactly one URL regex test in the condition that is not wrapped in `||` or parentheses, and the condition cannot read the response.

## redirect {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

`redirect` returns a redirect response directly; the status code only accepts `302` or `307`, and `Location` is derived from the target string. The target string references arguments and captures the same way as in `url.replace`, and the condition restrictions are the same too; the condition likewise cannot read the response.

## reject {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

`reject(status code[, body])` answers immediately with the given status code and does not send the request upstream. The status code must be between 200–599; when no body is given the body is empty, and when a body is given it is sent as a text body. This action's condition cannot read response information.

## reject_img {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

`reject_img(status code)` returns a 1×1 GIF with the given status code, where the status code is in the range 200–599; the condition cannot read response information.

## reject_dict {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

`reject_dict(status code)` returns the JSON object `{}` with that status code and content type `application/json`; the status code is in the range 200–599, and the condition cannot read response information.

## reject_array {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

`reject_array(status code)` returns the JSON array `[]` with that status code and content type `application/json`; the status code is in the range 200–599, and the condition cannot read response information.

## reject_video {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

`reject_video(status code)` returns that status code with an empty `video/mp4` body; the status code is in the range 200–599, and the condition cannot read response information.

## request.header.add {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

`request.header.add` appends a header value to the request; when a header with the same name already has a value, the old value is kept and the new value is sent as an additional value. In array form, each entry performs one addition using the name and value at the corresponding position.

## response.header.add {#response-header-add}

```text
response if ${url} ~= /api/ then response.header.add("X-Env", "prod")
response if ${url} ~= /api/ then response.header.add(["X-A", "X-B"], ["1", "2"])
```

`response.header.add` appends a value to the response headers; an existing value of a header with the same name is not overwritten.

## request.header.set {#header-set}

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then request.header.set(["X-A", "X-B"], ["1", "2"])
```

`request.header.set` first removes all request headers with the same name, then writes the given value, so only this one value remains for that name.

## response.header.set {#response-header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

`response.header.set` first deletes existing response headers with the same name and then adds the new value, so that only one value remains for that name in the end.

## request.header.del {#header-del}

```text
request if ${url} ~= /api/ then request.header.del("Server")
```

`request.header.del` deletes the request header with the given name, and does nothing when it does not exist.

## response.header.del {#response-header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

`response.header.del` deletes the response header with the given name, and does nothing when it does not exist.

## request.header.replace {#header-replace}

```text
request if ${url} ~= /api/ then request.header.replace("Server", /nginx/, "concord")
request if ${url} ~= /api/ then request.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

`request.header.replace` replaces the value of the given request header with a regex; the regex is written in `/…/` and may carry flags, and `$1` and the like in the replacement string reference that regex's capture groups. If the header does not exist, nothing changes.

## response.header.replace {#response-header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

`response.header.replace` replaces the value of the given response header with a regex, and `$1` and the like in the replacement string reference capture groups; if the header does not exist, it is left as is.

## request.body.replace {#body-replace}

```text
request if ${url} ~= /api/ then request.body.replace(/"ad":true/, "\"ad\":false")
request if ${url} ~= /api/ then request.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

`request.body.replace` rewrites the request body with a regex, and `$1` and the like in the replacement string can reference the current regex's capture groups. When multiple regex-and-replacement pairs are passed, they act on the same body in order, with each later pair seeing the result of the earlier pair.

## response.body.replace {#response-body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

`response.body.replace` performs regex replacement on the response body; multiple replacement pairs are processed serially in order, with each later pair based on the body rewritten by the earlier pair.

## request.json.add {#json-add}

```text
request if ${url} ~= /api/ then request.json.add("data.vip", true)
request if ${url} ~= /api/ then request.json.add(["data.vip", "data.level"], [true, 3])
```

`request.json.add` writes the value to the key path in the request JSON: a missing path is created, and an existing value is overwritten. The array form performs each group of edits in order, acting on the same body.

## response.json.add {#response-json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

`response.json.add` writes the value to the key path in the response JSON, creating it when the path is missing and overwriting when a value exists; the array form acts on the same body sequentially.

## request.json.replace {#json-replace}

```text
request if ${url} ~= /api/ then request.json.replace("data.vip", true)
request if ${url} ~= /api/ then request.json.replace(["data.vip", "data.level"], [true, 3])
```

`request.json.replace` writes the new value only when the key path already exists and its current value is not `null`; an edit whose path is missing or whose value is `null` is skipped, while the other edits run as usual.

## response.json.replace {#response-json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

`response.json.replace` performs the same conditional write on key paths in the response JSON: it replaces only when the path exists and its current value is not `null`, and leaves it as is otherwise.

## request.json.delete {#json-delete}

```text
request if ${url} ~= /api/ then request.json.delete("data.ads")
```

`request.json.delete` deletes the given key path from the request JSON.

## response.json.delete {#response-json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

`response.json.delete` deletes the given key path from the response JSON.

## request.json.jq {#json-jq}

```text
request if ${url} ~= /api/ then request.json.jq("del(.data.ads)")
```

`request.json.jq` transforms the request JSON body with a jq expression. When the expression is a double-quoted string, `${argument-name}` in it is replaced with the argument's text value, which makes it convenient to splice configurable values into the filter.

## response.json.jq {#response-json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

`response.json.jq` transforms the response JSON body with a jq expression; `${argument-name}` in a double-quoted expression is likewise filled with the argument's text value.

## request.json.jq_file {#json-jq-file}

```text
request if ${url} ~= /api/ then request.json.jq_file("clean.jq")
```

`request.json.jq_file` reads a jq expression from the given resource file and applies it to the request JSON body; the file path is resolved the same way as a script path and can point to a module attachment or a remote address.

## response.json.jq_file {#response-json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

`response.json.jq_file` reads a jq expression from the resource file to transform the response JSON body; the file resolution is the same as in the request direction.

## request.body.mock {#body-mock}

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
```

`request.body.mock(type, data[, base64])` replaces the request body with the given data after a match, then sends it upstream.

The type argument uses the same set of values as legacy `data-type` (such as `json`, `text`, `png`) and determines the request's `Content-Type`.

A mock in the request direction has no status code argument.

The trailing boolean argument indicates whether the data is base64-encoded: when `true`, the second argument is base64 text, and the decoded content is what gets sent as the request body.

The action's condition cannot read response information.

## response.body.mock {#response-body-mock}

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

`response.body.mock(type, data[, status code[, base64]])` answers directly with the given data and does not contact upstream.

The type argument follows the allowed values of legacy `data-type` and sets the response's content type.

The status code can be omitted and defaults to 200; it must be in the range 200–599.

When the trailing boolean argument is `true`, the second argument is base64-decoded before being used as the body.

This line can only be written alone or together only with `response.header.…` actions; a line can contain only one response mock. A response mock's condition cannot read the response status or response headers.

## request.body.mock_file {#body-mock-file}

```text
request if ${url} ~= /api\/config/ then request.body.mock_file("json", "config.json")
request if ${url} ~= /logo/ then request.body.mock_file("png", "logo.txt", 200, true)
```

`request.body.mock_file(type, file path[, base64])` reads data from the given resource file to replace the request body, and the request direction takes no status code; when the trailing boolean argument is `true`, the file content is first base64-decoded.

## response.body.mock_file {#response-body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

`response.body.mock_file(type, file path[, status code[, base64]])` answers directly with the contents of the resource file; the status code can be omitted (default 200), and when the trailing boolean is `true`, the file content is base64-decoded. It is likewise subject to the same line restrictions as a response mock.

## "${host}\n" {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

In a double-quoted string, `${argument-name}` is replaced with the argument's text value, and number and boolean arguments are converted to text form too; `\${` yields a literal `${`, not an argument reference. The supported escape sequences are `\n`, `\r`, and `\t`; any other `\x` is handled as the character `x` itself.

## `${host}` {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

A backtick string is used literally and does not resolve `${…}` argument references; two consecutive backticks represent one backtick character. The values of a script path and of `tag` and `img_url` are fixed strings, and a double-quoted string has the same effect as a backtick string as long as it contains no argument references.
