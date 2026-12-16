---
description: "Concord MITM Loon plugins: [Argument] declarations, legacy and new-style [Rewrite] lines, new-style script lines."
---

# <span class="concord-new-title">Loon plugins</span> <span class="concord-new-badge">✦ New in Concord</span> {#loon}

Loon plugins share some sections with Surge modules, and add adjustable
arguments, remote rule sets, legacy and new-style `[Rewrite]` lines, and
new-style `[Script]` lines.

```text
#!name=Example
[Argument]
enabled = switch,true,tag=Enable
host = input,api.example.com,tag=API host
[Rule]
DOMAIN-SUFFIX,example.com
[Rewrite]
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
[MITM]
hostname = api.example.com, ads.example.com
```

- `[Argument]` declares the switch `enabled` and the text `host`; their
  values can be changed in the module settings.
- The `[Rule]` line gives no policy; the policy is `DIRECT`.
- The first two `[Rewrite]` lines are legacy lines: refuse the request and
  add a request header, with `{host}` replaced by the value of the `host`
  argument. The third is a new-style line: when the switch is true and the
  URL matches, `data.ads` is deleted from the response JSON.
- `[Script]` is a new-style script line with a run time of 9 every day.
- The `[MITM]` `hostname` lists `api.example.com` and `ads.example.com`.

The Surge keys in `[General]`, the basic form of `[Rule]`, and legacy
`[Script]` lines are in [Surge modules](surge.md). In the metadata,
`#!tag` is the category display text when there is no `#!category`.

## <span class="concord-new-field">[Argument]</span> {#argument}

One line declares one argument; argument values can be changed in the
module settings:

```text
name = control[,values…][,type=string|number|boolean][,tag=<label>][,desc=<description>]
```

### Controls

| Control | Values | Default |
|---|---|---|
| `input` | Any text, or none | First value; empty if none |
| `select` | At least one option | First option |
| `switch` | Only `true` / `false` | First value; `false` if none |

### Named items

Named items follow the values:

| Name | Values | Default | Meaning |
|---|---|---|---|
| `type` | `string` / `number` / `boolean` | By control | Declares the argument's type |
| `tag` | Text, may contain commas | None | Label shown in the settings UI |
| `desc` | Text, may contain commas | None | Description shown in the settings UI |

`type=number` and `type=string` pair with `input`/`select`, and a
`type=number` value is numeric; `type=boolean` pairs with `switch`.
A `tag` or `desc` value may contain commas.

```text
host = input,api.example.com,tag=API host
level = select,1,2,3,type=number,tag=Level
enabled = switch,true,tag=Enable,desc=Example description
```

### Using argument values

| Form | Where | Meaning |
|---|---|---|
| `{name}`, `${name}` | Legacy lines, Surge section lines | This form corresponds to the argument's text value |
| `{{{name}}}` | Same | As in Surge |
| `${name}` in a condition or double-quoted string | New-style lines | The value has the declared type: `switch` is boolean, `type=number` is a number, the rest are strings |
| `{${name}, ${name}}` | A new-style script's argument | Several arguments correspond by name, types preserved; [new-style scripts](#script-new) |
| `argument=[{name},{name}]`, `argument={name,name}` | Legacy script lines | Arguments correspond by name, types preserved |

When an `input`/`select` has no default and no filled-in value, the
argument has no value; in a script argument object it is `null`. The
effective value of a valueless argument in the `enable` and `timeout`
options is stated for the corresponding option under
[new-style scripts](#script-new).

## <span class="concord-new-field">[General]</span> aliases and differences {#general-aliases}

The keys in `[General]` are as in Surge, with the aliases below; each
alias has the same meaning as the key it points to:

| Alias | Same as |
|---|---|
| `doh-server`, `doh3-server`, `doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

The differences from Surge are:

- A list without an `%INSERT%`/`%APPEND%` marker sits after the
  corresponding configuration list.
- When `dns-server` and encrypted DNS are both given, both are in
  `dns.nameserver`.
- `h3://…` is the form for an HTTP/3 DoH server.

## <span class="concord-new-field">[Rule]</span> and <span class="concord-new-field">[Remote Rule]</span> {#rule-remote-rule}

The basic form of `[Rule]` is as in Surge. The two additional Loon forms
are:

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- On a line whose third segment is an option or empty, the policy is
  `DIRECT`.
- A whole line written as `<rule-set URL>,<policy>[,options…]` references
  a remote rule set.

`[Remote Rule]` holds one remote rule set per line:

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

| Part | Values | Default |
|---|---|---|
| URL | Rule-set address, required, at the start of the line | — |
| Policy | A policy name, positional or `policy=<policy>` | `DIRECT` |
| `tag` | Text, a name | None |
| `enabled` | `false` | Enabled |

A line with `enabled=false` is not enabled.

## <span class="concord-new-field">[Rewrite]</span> legacy lines {#rewrite-legacy}

The order of a legacy line is URL regex, action, values, with fields
separated by spaces or tabs:

```text
<URL regex> [-|_] <action> <values…>
```

- Content in double quotes is one field; `\"` in it is a literal quote.
- Single quotes at the start of a field or after `=` enclose content;
  elsewhere a single quote is an ordinary character.
- The `-` or `_` between the regex and the action is an optional
  separator.
- Action names are case-insensitive.

### Reject actions

Reject actions take no values; a match is answered at once and nothing is
sent upstream:

| Action | Answer |
|---|---|
| `reject`, `reject-drop`, `reject-no-drop` | The request is refused |
| `reject-200` | 200 with an empty body |
| `reject-img`, `reject-tinygif` | A 1×1 GIF |
| `reject-dict` | `{}` |
| `reject-array` | `[]` |
| `reject-video` | 200 with an empty `video/mp4` body |

### Rewriting the URL

| Form | Meaning |
|---|---|
| `<regex> 302 <target>`, `<regex> 307 <target>` | Redirect to the target with that status code |
| `<regex> header <target>` | Rewrite the request URL and send it on |
| `<regex> <target> 302\|307\|header` | The action after the target; same meaning |
| `<regex> <target>` | Target only, with the same effect as `header` |
| `<regex> url …` | The form and effect of the `url` form in [Rewrite lines](../rewrite.md#url-rewrite) |

### Header actions

The header actions are `header-add`, `header-del`, `header-replace`, and
`header-replace-regex`. They may carry a `request-`/`response-` prefix;
without one they act on request headers. One line can hold several
groups:

| Action | Each group | Meaning |
|---|---|---|
| `header-add` | `<name> <value>` | Add a header |
| `header-replace` | `<name> <value>` | Replace the header value |
| `header-del` | `<name>` | Delete the header |
| `header-replace-regex` | `<name> <regex> <replacement>` | Regex-replace within the header value |

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
^https://api\.example\.com/ response-header-del Server
```

### Body actions

Body actions may carry a `request-`/`response-` prefix; without one they
act on the request body:

| Action | Form | Meaning |
|---|---|---|
| `body-replace-regex` | `<regex> <replacement> …` | In pairs; several pairs allowed |
| `body-json-jq` | `<jq expression>` | The expression is the remaining text to the end of the line; a matching pair of quotes around it is not part of the expression |
| `body-json-add` | `<key-path> <value> …` | In pairs; writes even if the path is absent |
| `body-json-replace` | `<key-path> <value> …` | In pairs; does not write if the path is absent or `null` |
| `body-json-del` | `<key-path> …` | Deletes these paths |

Key paths are dot-separated, `[n]` is an array item, and a `$` prefix
is allowed, as in `data.ads[0]` or `$.data.ads`. A value is a JSON value
(a number, boolean, `null`, object, array, or quoted string); non-JSON
text is a string value. In a string, `\x20` stands for a space.

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
^https://api\.example\.com/ response-body-json-replace data.vip true
```

### Mocking a body

`mock-request-body` sends the data upstream as the request body;
`mock-response-body` answers with the data directly. `key=value`
parameters follow the action:

| Parameter | Values | Default |
|---|---|---|
| `data-type` | Body content type | `text` |
| `data` | The body data | Empty |
| `data-path` | A file path | None |
| `mock-data-is-base64` | `true` | No |
| `status-code` | 200–599 | 200 |

- `data-type` is the body's content type, case-insensitive.
- When `data-path` is given, the body is that file's contents.
- With `mock-data-is-base64=true`, `data` (or the file contents) is the
  base64-encoded body; any other value corresponds to no.
- `status-code` applies to `mock-response-body`.

Parameter names are case-insensitive; a repeated parameter takes the last
value.

The allowed `data-type` values are `json`, `text`, `text/event-stream`,
`css`, `html`, `javascript`, `plain`, `png`, `gif`, `jpeg`, `tiff`,
`svg`, `mp4`, and `form-data`.

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

## <span class="concord-new-field">[Rewrite]</span> new-style lines {#rewrite-new}

The order of a new-style line is phase, condition, `then`, actions, with
actions joined by `|`:

```text
request if <condition> then <action>[ | <action>…]
response if <condition> then <action>[ | <action>…]
```

A `request` line runs in the request phase and a `response` line in the
response phase; when the condition holds, the actions after `then` run.

### Conditions {#condition}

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

### Captures {#capture}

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

### Actions {#new-actions}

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

### Strings {#strings}

| Form | Meaning |
|---|---|
| `"<text>"` | `${argument-name}` corresponds to the argument value; `\n`, `\r`, `\t` are escape forms and any other `\x` stands for `x`; `\${` stands for a literal `${` |
| `` `<text>` `` | The content is used literally and `${}` is not an argument reference; two backticks stand for one backtick |

## <span class="concord-new-field">[Script]</span> new-style lines {#script-new}

The order of a new-style script line is trigger, `script(…)`, `with`
options:

```text
request if <condition> then script("<path>"[, <argument>]) [with <options…>]
response if <condition> then script("<path>"[, <argument>]) [with <options…>]
cron "<expression>" then script("<path>"[, <argument>]) [with <options…>]
generic then script("<path>"[, <argument>]) [with <options…>]
network-changed then script("<path>"[, <argument>]) [with <options…>]
```

| Trigger | Meaning |
|---|---|
| `request if <condition>` | Run when a request matches the condition |
| `response if <condition>` | Run when a response matches the condition |
| `cron "<expression>"` | Run on a cron schedule |
| `generic` | A generic script, run manually from the UI |
| `network-changed` | Run when the network changes |

Conditions are written as in [new-style rewrite lines](#condition).

- The path is a fixed string, a double-quoted or backtick string whose
  content is used literally.
- The argument is a string, or `{${name}, ${name}}`, with declared
  arguments corresponding by name and types preserved; an argument
  without a value is `null`.

Comma-separated options follow `with`:

| Option | Values | Default |
|---|---|---|
| `enable` | `true`/`false` or a switch argument `${name}` | `true` |
| `debug` | `true`/`false` or a switch argument | `false` |
| `tag` | A fixed string | The script's file name |
| `img_url` | A fixed string | None |
| `timeout` | A positive number of seconds, or a numeric / numeric-string argument | 20 for HTTP scripts, 300 for task scripts |
| `requires_body` | `true`/`false` | `false` |
| `binary_body_mode` | `true`/`false` | `false` |

- When `enable` is false, the line is not enabled; a switch argument
  without a value counts as `true`.
- `tag` is the script's name.
- `timeout` is the timeout in seconds; an argument without a value leaves
  the default.
- `requires_body` applies to HTTP scripts and means the script needs the
  body; `binary_body_mode` applies to HTTP scripts and means the body is
  passed as binary.

Legacy script lines are as in the Loon legacy lines under
[Scripts](../script.md); in their `argument=[{name},{name}]` or
`argument={name,name}`, arguments correspond by name with types
preserved, and valueless arguments are `null`.
