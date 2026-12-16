---
description: "Concord MITM Loon plugins: [Argument] declarations, legacy and new-style [Rewrite] lines, new-style script lines."
---

# <span class="concord-new-title">Loon plugins</span> <span class="concord-new-badge">✦ New in Concord</span> {#loon}

Beyond the Surge sections, a Loon plugin reads the sections below. For the sections and
keys shared with Surge, see [Surge modules](surge.md); this page covers only what is
specific to Loon and where it differs.

| Section | What is read |
|---|---|
| `[Plugin]` | Used only to recognize the format; its lines are not read |
| `[Argument]` | Argument declarations, see below |
| `[General]` | The Surge keys, plus a few aliases |
| `[Rule]` | As in Surge, plus an omittable policy and rule-set URL lines |
| `[Remote Rule]` | Remote rule-set lines |
| `[Rewrite]` | Legacy lines and new-style lines |
| `[Script]` | Legacy lines (Surge form) and new-style lines |

In the metadata, `#!tag` serves as the category display when there is no `#!category`.

```text
#!name=Example
[Argument]
enabled = switch,true,tag=Enable
[Rewrite]
^https://ads\.example\.com/ reject
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

## <span class="concord-new-field">[Argument]</span> {#argument}

Each line declares one argument, whose value the user can change in the module settings:

```text
name = control[,values…][,type=string|number|boolean][,tag=<label>][,desc=<description>]
```

### Controls

| Control | Values | Default | Meaning |
|---|---|---|---|
| `input` | Any text, or none | First value; empty if none | Text input |
| `select` | At least one option | First option | Drop-down choice; a line with no options does not take effect |
| `switch` | Only `true` / `false` | First value; `false` if none | On/off switch; a line with any other value does not take effect |

### Named items

| Name | Values | Default | Meaning |
|---|---|---|---|
| `type` | `string` / `number` / `boolean` | By control | `number` is only for `input`/`select` and every value must be a number; `boolean` is only for `switch`; `string` is only for `input`/`select`. A mismatched pairing or unknown type makes the line not take effect |
| `tag` | Text, may contain commas | None | Label shown in the settings UI |
| `desc` | Text, may contain commas | None | Description shown in the settings UI |

A line whose control is not recognized does not take effect. Unnamed comma-separated
fragments after `tag` or `desc` are folded into its value, so the value may contain
commas — which also means named items should come after the values.

```text
host = input,api.example.com,tag=API host
level = select,1,2,3,type=number,tag=Level
enabled = switch,true,tag=Enable,desc=Turning this off disables the whole rule set
```

### Using argument values

| Form | Where | Meaning |
|---|---|---|
| `{name}`, `${name}` | Legacy lines, Surge section lines | Replaced with the argument's text value before the line is read |
| `{{{name}}}` | Same | As in Surge, replaced before the two forms above |
| `${name}` in a condition or double-quoted string | New-style lines | Taken with its declared type: `switch` is boolean, `type=number` is a number, the rest are strings |
| `{${name}, ${name}}` | A new-style script's argument | Takes several declared arguments by name, preserving types; see [new-style scripts](#script-new) |
| `argument=[{name},{name}]`, `argument={name,name}` | Legacy script lines | Takes arguments by name, preserving types |

Undeclared placeholders are kept as-is. When an `input`/`select` has no default and the
user has not filled it in, the argument has no value: referencing it in a new-style line
makes the whole line not take effect (in a script argument object it is `null`, and the
`enable`/`timeout` options handle it separately, see below).

## <span class="concord-new-field">[General]</span> aliases {#general-aliases}

Besides the Surge keys, these aliases are recognized, with the same meaning as the key
they point to:

| Alias | Same as |
|---|---|
| `doh-server`, `doh3-server`, `doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

Differences from Surge:

- A list without an `%INSERT%`/`%APPEND%` marker goes after the corresponding
  configuration list instead of replacing it.
- When `dns-server` and encrypted DNS are both given, they are merged into
  `dns.nameserver`.
- DNS servers can also be written as `h3://…`, read as HTTP/3 DoH.

Unlisted keys do not take effect.

## <span class="concord-new-field">[Rule]</span> and <span class="concord-new-field">[Remote Rule]</span> {#rule-remote-rule}

`[Rule]` is as in Surge, with two extra forms:

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- Omitting the policy: when the third segment is an option or empty, the policy is
  `DIRECT`.
- A whole line written as `<rule-set URL>,<policy>[,options…]` references a remote
  rule set.

Each `[Remote Rule]` line references one remote rule set:

```text
https://cdn.test/rules.txt,Proxy,tag=Example
```

| Part | Values | Default | Meaning |
|---|---|---|---|
| URL | Rule-set address | — | Required, at the start of the line |
| Policy | A policy name, positional or `policy=<policy>` | `DIRECT` | Policy for matching rules |
| `tag` | Text | None | Name, display only |
| `enabled` | `false` | Enabled | A line with `enabled=false` does not take effect |

Other parameters are ignored.

## <span class="concord-new-field">[Rewrite]</span> legacy lines {#rewrite-legacy}

Legacy lines are split into fields by spaces (or tabs):

```text
<URL regex> [-|_] <action> <values…>
```

- A fragment in double quotes is one field; `\"` is a literal quote.
- Single quotes enclose a fragment only at the start of a field or after `=`; elsewhere
  a single quote is an ordinary character.
- The `-` or `_` between the regex and the action is an optional separator.
- Action names are case-insensitive. A line with an unclosed quote or an unknown action
  does not take effect.

### Reject actions

These take no values; a match is answered at once and nothing is sent upstream:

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
| `<regex> <target>` | Target only, read as `header` |
| `<regex> url …` | Read as the `url` form in [Rewrite lines](../rewrite.md#url-rewrite) |

### Header actions

`header-add`, `header-del`, `header-replace`, and `header-replace-regex` may carry a
`request-`/`response-` prefix; without one they act on request headers. One line can
hold several groups; a line whose group count does not divide evenly does not take
effect:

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

`Content-Length` and `Transfer-Encoding` cannot be rewritten this way; writing one
makes the whole line not take effect.

### Body actions

These may carry a `request-`/`response-` prefix; without one they act on the request
body:

| Action | Form | Meaning |
|---|---|---|
| `body-replace-regex` | `<regex> <replacement> …` | In pairs; several pairs allowed |
| `body-json-jq` | `<jq expression>` | Takes the remaining text to the end of the line; a matching pair of quotes around it is stripped |
| `body-json-add` | `<key-path> <value> …` | In pairs; writes even if the path is absent |
| `body-json-replace` | `<key-path> <value> …` | In pairs; does not write if the path is absent or `null` |
| `body-json-del` | `<key-path> …` | Deletes these paths |

Key paths are dot-separated, `[n]` takes an array item, and a `$` prefix is allowed,
as in `data.ads[0]` or `$.data.ads`. Values are read as JSON (numbers, booleans,
`null`, objects, arrays, quoted strings), or as strings if they cannot be understood;
in a string, `\x20` is read as a space.

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
^https://api\.example\.com/ response-body-json-replace data.vip true
```

### Mocking a body

`mock-request-body` sends the data upstream as the request body;
`mock-response-body` answers with the data directly, sending nothing upstream.
What follows are `key=value` parameters:

| Parameter | Values | Default | Meaning |
|---|---|---|---|
| `data-type` | See below | `text` | Content type of the body, case-insensitive |
| `data` | Text | Empty | The body data |
| `data-path` | A file path | None | Read the body from a file; when given, `data` is unused |
| `mock-data-is-base64` | `true` | No | Decode `data` (or the file contents) as base64; any other value reads as no |
| `status-code` | 200–599 | 200 | Only for `mock-response-body`; ignored on a request mock |

Parameter names are case-insensitive and a repeated one takes the last value; unlisted
parameters are ignored; a value that is not in `key=value` form makes the whole line
not take effect.

Allowed `data-type` values: `json`, `text`, `text/event-stream`, `css`, `html`,
`javascript`, `plain`, `png`, `gif`, `jpeg`, `tiff`, `svg`, `mp4`, `form-data`.
An unknown type makes the whole line not take effect.

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

## <span class="concord-new-field">[Rewrite]</span> new-style lines {#rewrite-new}

A new-style line gives a condition first, then actions joined by `|`:

```text
request if <condition> then <action>[ | <action>…]
response if <condition> then <action>[ | <action>…]
```

A `request` line runs in the request phase, a `response` line in the response phase.

### Conditions {#condition}

A single test is `${variable} == <value>` or `${variable} ~= /<regex>/[ims]`,
combined with `&&`, `\|\|`, and parentheses; `&&` binds tighter.

| Variable | `==` value | `~=` value | Meaning |
|---|---|---|---|
| `${url}` | String (whole-string equality) | Regex | The request URL |
| `${request.method}` | String | Regex | The request method |
| `${response.status}` | Number | Regex | The response status code; `response` lines only |
| `${request.header['<name>']}` | String or `null` | Regex | A request header; `== null` means the header does not exist |
| `${response.header['<name>']}` | String or `null` | Regex | A response header; `response` lines only; `== null` as above |
| `${argument-name}` | A value of the same type | Regex (the argument must be a string) | A declared argument, decided at load time |

- The regex of `~=` can also be given by a string argument: `${url} ~= ${pattern}`.
  Only the flags `i`, `m`, and `s` are read.
- Argument conditions are decided at load time: if one does not hold, the whole line
  does not take effect; comparing against a different type than the argument's (such
  as a switch against a string) also makes the whole line not take effect.
- A `request` line must not test the response (status, response headers); writing one
  makes the whole line not take effect.
- Mixing URL and headers, or request headers and response headers, inside `\|\|` or a
  parenthesized group makes the whole line not take effect; joining different subjects
  with top-level `&&` is fine.

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

### Captures {#capture}

After `~=`, `as <name>` captures the regex's groups:

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

- `${<name>.<group-number>}` can be used only in the target string of `url.replace` /
  `redirect`.
- Group numbers start at 0: `0` is the whole match, `1` onwards are the regex's
  capturing groups. A number beyond the regex's capturing-group count makes the whole
  line not take effect. Non-capturing groups `(?:…)` do not count; named groups do.
- The condition must be a single URL regex test that every match passes; with several
  URL tests, or a capture inside `\|\|` or a parenthesized group, the capture is
  unusable.
- A capture name must not equal an argument name or be used twice.
- Writing `${url}`, `${request.…}`, or `${response.…}` in a target string, or a
  capture in any other action's argument, makes the whole line not take effect.
- A script line's condition must not capture.

### Actions {#new-actions}

| Action | Arguments | Meaning |
|---|---|---|
| `url.replace` | `("<target>")` | Rewrite the request URL and send it on |
| `redirect` | `(302\|307, "<target>")` | Redirect with that status code |
| `reject` | `(<status-code>[, "<body>"])` | Answer with that status code and body |
| `reject_img` | `(<status-code>)` | Answer a 1×1 GIF with that status code |
| `reject_dict` | `(<status-code>)` | Answer `{}` with that status code |
| `reject_array` | `(<status-code>)` | Answer `[]` with that status code |
| `reject_video` | `(<status-code>)` | Answer an empty `video/mp4` body with that status code |
| `request.header.add` / `response.header.add` | `("<name>", "<value>")` | Add a header |
| `request.header.set` / `response.header.set` | `("<name>", "<value>")` | Delete same-named headers, then add |
| `request.header.del` / `response.header.del` | `("<name>")` | Delete the header |
| `request.header.replace` / `response.header.replace` | `("<name>", /<regex>/, "<replacement>")` | Regex-replace within the header value |
| `request.body.replace` / `response.body.replace` | `(/<regex>/, "<replacement>")` | Regex-replace within the body |
| `request.json.add` / `response.json.add` | `("<key-path>", <value>)` | Writes even if the path is absent |
| `request.json.replace` / `response.json.replace` | `("<key-path>", <value>)` | Does not write if the path is absent or `null` |
| `request.json.delete` / `response.json.delete` | `("<key-path>")` | Delete the path |
| `request.json.jq` / `response.json.jq` | `("<jq expression>")` | Transform the JSON body with a jq expression |
| `request.json.jq_file` / `response.json.jq_file` | `("<jq file>")` | Read the expression from a file |
| `request.body.mock` / `response.body.mock` | See below | Substitute the request body / answer directly |
| `request.body.mock_file` / `response.body.mock_file` | See below | Read the data from a file |

Restrictions:

- `request.…` actions are only for `request` lines, `response.…` only for `response`
  lines.
- The condition of `url.replace` and `redirect` must be a single URL regex test and
  must not test the response; the condition of `reject…` must not test the response
  either.
- A `reject…` status code is 200–599; `reject` may also carry a body, the other four
  take only a status code.
- A response mock can appear only alone or on the same line as `response.header.…`,
  at most one per line, and its condition must not test the response.
- `Content-Length` and `Transfer-Encoding` cannot be rewritten with header actions.

Mock arguments come in a fixed order:

```text
response.body.mock("<content-type>", "<data>"[, <status-code>[, true|false]])
request.body.mock("<content-type>", "<data>"[, true|false])
```

Content types are the legacy `data-type` values. The status code defaults to 200 and
is 200–599; the trailing boolean is the base64 marker — when `true`, the data (or file
contents) is decoded as base64. A request mock carries no status code.

A JSON action's value can be a string, a number, `true`/`false`/`null`, backtick-quoted
JSON (such as `` `{"a":1}` ``), or an argument `${name}` (type preserved). Key paths
are as in the legacy form.

The arguments of header, JSON, and body-replacement actions can be written as
equal-length arrays, giving several groups at once; every argument must be an array,
all of the same non-zero length:

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

### Strings {#strings}

| Form | Meaning |
|---|---|
| `"<text>"` | `${argument-name}` is filled with the argument value; `\n`, `\r`, `\t` are read as escapes and any other `\x` as `x`; `\${` is a literal `${` |
| `` `<text>` `` | Taken as-is, with no argument filling or escape processing; two backticks read as one |

## <span class="concord-new-field">[Script]</span> new-style lines {#script-new}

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
| `response if <condition>` | Run when a response matches; the condition must test the URL in every match case and must not capture |
| `cron "<expression>"` | Run on a cron schedule |
| `generic` | A generic script, run manually from the UI |
| `network-changed` | Run when the network changes |

Conditions are written as in [new-style rewrite lines](#condition).

- The path is a fixed string; arguments are not filled into it. It can be a
  double-quoted or backtick string.
- The argument is a string, or `{${name}, ${name}}` to take declared arguments by name,
  preserving types; an argument without a value is `null`; a repeated or undeclared
  name makes the whole line not take effect.

`with` options are comma-separated, each written once; a repeat makes the whole line
not take effect:

| Option | Values | Default | Meaning |
|---|---|---|---|
| `enable` | `true`/`false` or a switch argument `${name}` | `true` | When false, the whole line does not take effect; a switch argument without a value counts as `true` |
| `debug` | `true`/`false` or a switch argument | `false` | Read with no effect |
| `tag` | A fixed string | The script's file name | The script's name |
| `img_url` | A fixed string | None | Read with no effect |
| `timeout` | A positive number of seconds, or a numeric / numeric-string argument | 20 for HTTP scripts, 300 for task scripts | Timeout in seconds; an argument without a value leaves the default; a non-positive value makes the whole line not take effect |
| `requires_body` | `true`/`false` | `false` | HTTP scripts only: the script needs the body |
| `binary_body_mode` | `true`/`false` | `false` | HTTP scripts only: the body is passed as binary |

An unlisted option makes the whole line not take effect; so does writing
`requires_body` or `binary_body_mode` on a task script
(`cron`/`generic`/`network-changed`).

Legacy script lines are as in the Loon legacy lines under [Scripts](../script.md);
their `argument=[{name},{name}]` or `argument={name,name}` takes arguments by name,
preserving types, with valueless arguments as `null`.

## Unread sections and keys {#unread}

- The lines of `[Plugin]` are not read; it only identifies the format.
- Unread sections and keys are as in Surge; see [Surge modules](surge.md).
- Unlisted keys in `[General]` and `[MITM]` do not take effect.
- Unlisted parameters of a legacy mock are ignored; an unlisted `with` option of a
  new-style script makes the whole line not take effect.
