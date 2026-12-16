# <span class="concord-new-title">[Rewrite]</span> new-style lines <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-new}

The order of a new-style line is phase, condition, `then`, actions, with
actions joined by `|`:

```text
request if <condition> then <action>[ | <action>…]
response if <condition> then <action>[ | <action>…]
```

A `request` line runs in the request phase and a `response` line in the
response phase; when the condition holds, the actions after `then` run.

## Conditions {#condition}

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

- The regex of `~=` can also be given by a string argument:
  `${url} ~= ${pattern}`. The regex flags are `i`, `m`, and `s`.
- The subjects of a `request` line's condition do not include the
  response status or response headers.
- Inside `\|\|` or a parenthesized group, URL tests and header tests are
  separate, as are request-header and response-header tests; top-level
  `&&` can join different subjects.

## Captures {#capture}

`as <name>` after `~=` captures the regex's groups:

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${m.1}` is the regex's first capturing group: the path part of the old
URL.

- `${<name>.<group-number>}` is used in the target string of
  `url.replace` / `redirect`.
- Group numbers start at 0: `0` is the whole match, `1` onwards are the
  regex's capturing groups; `(?:…)` has no group number and a named
  group has one.
- A capture is written after a single URL regex test.
- A capture name differs from every argument name, and capture names
  differ from each other.

## Actions {#new-actions}

- `url.replace("<target>")`: rewrite the request URL and send it on.
- `redirect(302|307, "<target>")`: redirect with that status code.
- `reject(<status-code>[, "<body>"])`: answer with that status code and
  body.
- `reject_img(<status-code>)`: answer a 1×1 GIF with that status code.
- `reject_dict(<status-code>)`: answer `{}` with that status code.
- `reject_array(<status-code>)`: answer `[]` with that status code.
- `reject_video(<status-code>)`: answer an empty `video/mp4` body with
  that status code.

- `request.header.add("<name>", "<value>")` /
  `response.header.add("<name>", "<value>")`: add a header.
- `request.header.set("<name>", "<value>")` /
  `response.header.set("<name>", "<value>")`: delete same-named headers,
  then add.
- `request.header.del("<name>")` /
  `response.header.del("<name>")`: delete the header.
- `request.header.replace("<name>", /<regex>/, "<replacement>")` /
  `response.header.replace("<name>", /<regex>/, "<replacement>")`:
  regex-replace within the header value.

- `request.body.replace(/<regex>/, "<replacement>")` /
  `response.body.replace(/<regex>/, "<replacement>")`: regex-replace
  within the body.
- `request.json.add("<key-path>", <value>)` /
  `response.json.add("<key-path>", <value>")`: writes even if the path is
  absent.
- `request.json.replace("<key-path>", <value>)` /
  `response.json.replace("<key-path>", <value>")`: does not write if the
  path is absent or `null`.
- `request.json.delete("<key-path>")` /
  `response.json.delete("<key-path>")`: delete the path.
- `request.json.jq("<jq expression>")` /
  `response.json.jq("<jq expression>")`: transform the JSON body with a
  jq expression.
- `request.json.jq_file("<jq file>")` /
  `response.json.jq_file("<jq file>")`: the expression is that file's contents.

- `request.body.mock(…)` / `response.body.mock(…)`: substitute the
  request body / answer directly.
- `request.body.mock_file(…)` / `response.body.mock_file(…)`: the data
  is the file's contents.

The order of mock arguments is:

```text
response.body.mock("<content-type>", "<data>"[, <status-code>[, true|false]])
request.body.mock("<content-type>", "<data>"[, true|false])
```

Content types are the legacy `data-type` values. The status code defaults
to 200 and is 200–599; the trailing boolean is the base64 marker — when
`true`, the data (or file contents) is base64-encoded data. A request mock
carries no status code.

A JSON action's value can be a string, a number, `true`/`false`/`null`,
backtick-quoted JSON (such as `` `{"a":1}` ``), or an argument `${name}`
(type preserved). Key paths are as in the legacy form.

The arguments of header, JSON, and body-replacement actions can be
written as equal-length arrays, giving several groups at once; every
argument is an array, all of the same non-zero length:

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

- `request.…` actions apply to `request` lines and `response.…` actions
  to `response` lines.
- `url.replace` and `redirect` are written after a single URL regex
  test, and their condition subjects do not include the response; the
  condition subjects of `reject…` do not include the response.
- A `reject…` status code is 200–599; `reject` may also carry a body, and
  the other four take only a status code.
- A response mock is alone on its line or on the same line as
  `response.header.…`, one response mock per line, and its condition
  subjects do not include the response.

## Strings {#strings}

| Form | Meaning |
|---|---|
| `"<text>"` | `${argument-name}` corresponds to the argument value; `\n`, `\r`, `\t` are escape forms and any other `\x` stands for `x`; `\${` stands for a literal `${` |
| `` `<text>` `` | The content is used literally and `${}` is not an argument reference; two backticks stand for one backtick |
