# <span class="concord-new-title">Rewrite (new syntax)</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-new}

```text
request if <condition> then <action>[ | <action>…]
response if <condition> then <action>[ | <action>…]
```

## <span class="concord-new-field">Conditions</span> {#condition}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

### <span class="concord-new-title">Combination</span>

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

`&&` combines before `\|\|`; the condition objects of a `request` line do not include the response status or response headers, inside `\|\|` and parenthesised groups URL tests and header tests are separate and request-header tests and response-header tests are separate, and a top-level `&&` can join different objects.

### <span class="concord-new-title">==</span> {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

Holds when the variable and the value are equal.

### <span class="concord-new-title">~=</span> {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

The regex flags are `i`, `m`, and `s`, written after the regex; the regex can also be given by a string argument, as in `${url} ~= ${pattern}`.

### <span class="concord-new-title">${url}</span> {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${url}` is the request URL; the value of `==` is a string and holds when the whole string is equal, and the value of `~=` is a regex and holds when the regex matches in the URL. `url.replace` and `redirect` are written after a single URL regex test, whose captures the target string can reference.

### <span class="concord-new-title">${request.method}</span> {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${request.method}` is the request method; the value of `==` is a string (such as `"POST"`) and the value of `~=` is a regex judged against the method text. Both request and response lines can test the request method.

### <span class="concord-new-title">${response.status}</span> {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` is the response status code, used only in `response` lines; the value of `==` is a number (such as `200`) and the value of `~=` is a regex judged against the numeric text of the status code.

### <span class="concord-new-title">${request.header['X-Env']}</span> {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

`${request.header['<name>']}` is the value of the request header named `<name>`; `== null` means that header does not exist, and the value of `~=` is a regex judged against the header value, where `^` and `$` in the regex are the start and end of the header value.

### <span class="concord-new-title">${response.header['Content-Type']}</span> {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<name>']}` is the value of the response header named `<name>`, used only in `response` lines; `==`, `== null`, and `~=` mean the same as for request headers.

### <span class="concord-new-title">${enabled}</span> {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${argument-name}` is the value of an argument declared in `[Argument]`, of the declared type (boolean for `switch`, number for `type=number`, string otherwise); the value of `==` is of the same type as the argument, for a string argument the value of `~=` is a regex judged against the argument text, and an argument test is judged by the current argument value when the module is read and combines with the other tests by `&&` and `\|\|`.

## <span class="concord-new-field">Captures</span> {#capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

### <span class="concord-new-title">as m</span> {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

A capture name differs from argument names, and capture names differ from each other.

### <span class="concord-new-title">${m.1}</span> {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${<name>.<group-number>}` is used in the target string of `url.replace` / `redirect`; group numbers start from 0, `0` is the whole match and `1` onwards are the regex capture groups, `(?:…)` has no group number, and a named group has a group number.

## <span class="concord-new-field">Actions</span> {#new-actions}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

Executed in written order; `request.…` actions act in `request` lines and `response.…` in `response` lines.

### <span class="concord-new-title">request.… / response.…</span>

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

### <span class="concord-new-title">Array form</span>

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Every argument is an array, of the same non-empty length, and each group corresponds in array order and acts in turn.

### <span class="concord-new-title">JSON values</span>

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

A value is a string, a number, `true` / `false` / `null`, or an argument `${name}` (type kept).

### <span class="concord-new-title">Key path</span>

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

### <span class="concord-new-title">url.replace</span> {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

Rewrites the request URL and continues sending; in the target string `${argument-name}` is the text of the argument value and `${<capture-name>.<group-number>}` is a capture group, written after a single URL regex test, and the condition objects do not include the response.

### <span class="concord-new-title">redirect</span> {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

Redirects to the target string with that status code, with capture and argument references as in `url.replace`; written after a single URL regex test, and the condition objects do not include the response.

### <span class="concord-new-title">reject</span> {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

Answers with that status code, the body empty when omitted, the status code from 200 to 599; the condition objects do not include the response, and on a match it answers at once without sending upstream.

### <span class="concord-new-title">reject_img</span> {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

Answers a 1×1 GIF with that status code, the status code from 200 to 599, and the condition objects do not include the response.

### <span class="concord-new-title">reject_dict</span> {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

Answers `{}` with that status code, the status code from 200 to 599, and the condition objects do not include the response.

### <span class="concord-new-title">reject_array</span> {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

Answers `[]` with that status code, the status code from 200 to 599, and the condition objects do not include the response.

### <span class="concord-new-title">reject_video</span> {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

Answers an empty `video/mp4` body with that status code, the status code from 200 to 599, and the condition objects do not include the response.

### <span class="concord-new-title">request.header.add / response.header.add</span> {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

Adds a header to the request or response headers, and where a header of the same name already exists the new value coexists with the old.

### <span class="concord-new-title">request.header.set / response.header.set</span> {#header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

Deletes headers of the same name and then adds, so that header ends with the one given value.

### <span class="concord-new-title">request.header.del / response.header.del</span> {#header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

Deletes that request or response header.

### <span class="concord-new-title">request.header.replace / response.header.replace</span> {#header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

Applies a regex replacement to the value of a request or response header, and `$1` and the like in the replacement string are capture groups of that regex.

### <span class="concord-new-title">request.body.replace / response.body.replace</span> {#body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

Applies a regex replacement to the request or response body, and `$1` and the like in the replacement string are capture groups of that regex; multiple pairs act on the same body in turn.

### <span class="concord-new-title">request.json.add / response.json.add</span> {#json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

Writes the value to a key path of the request or response JSON, written even where the path does not exist and overwriting an existing value; the array form acts on the same body in turn.

### <span class="concord-new-title">request.json.replace / response.json.replace</span> {#json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

Writes the value to a key path of the request or response JSON; where the path does not exist or the current value is `null` it is not written.

### <span class="concord-new-title">request.json.delete / response.json.delete</span> {#json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

Deletes that path of the request or response JSON.

### <span class="concord-new-title">request.json.jq / response.json.jq</span> {#json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

Transforms the request or response JSON body with a jq expression, where `${argument-name}` is the text of the argument value.

### <span class="concord-new-title">request.json.jq_file / response.json.jq_file</span> {#json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

The expression is that file's content, acting on the request or response JSON body.

### <span class="concord-new-title">request.body.mock / response.body.mock</span> {#body-mock}

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

`request.body.mock` sends the data upstream in place of the request body and `response.body.mock` answers directly with the data; the content type takes the same allowed values as the legacy `data-type`, the response mock status code defaults to 200 and runs from 200 to 599, the request mock carries no status code, and the final boolean is the base64 flag, the data being base64-encoded data when `true`. A response mock is alone in its line or in the same line as `response.header.…`, one response mock per line, and the condition objects do not include the response.

### <span class="concord-new-title">request.body.mock_file / response.body.mock_file</span> {#body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

The data is that file's content; when the base64 flag is `true`, the file content is base64-encoded data.

## <span class="concord-new-field">Strings</span> {#strings}

### <span class="concord-new-title">"${host}\n"</span> {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

In a double-quoted string `${argument-name}` stands for the text of the argument value, number and boolean arguments likewise in their text form, and `\${` is a literal `${`, not an argument reference; `\n`, `\r`, and `\t` are escape forms, and any other `\x` stands for `x`.

### <span class="concord-new-title">`${host}`</span> {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

A backtick string's content is used literally, `${}` is not an argument reference, and two backticks stand for one backtick; the script path and the values of `tag` and `img_url` are fixed strings, and a double-quoted string without an argument reference is the same as a backtick string.
