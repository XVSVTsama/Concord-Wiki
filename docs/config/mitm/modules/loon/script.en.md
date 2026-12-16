# <span class="concord-new-title">Scripts (new syntax)</span> <span class="concord-new-badge">✦ New in Concord</span> {#script-new}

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

Conditions are written as in [Rewrite, new syntax](rewrite-new.md#condition).

### <span class="concord-new-title">Request-stage trigger (request)</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

`request if <condition>` is the request-phase HTTP script trigger:
the script runs when a request matches the condition. The condition
subjects are the URL, request method, request headers, and
arguments. The `with` options `requires_body` and
`binary_body_mode` apply to scripts of this kind.

### <span class="concord-new-title">Response-stage trigger (response)</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

`response if <condition>` is the response-phase HTTP script trigger:
the script runs when a response matches the condition. Besides the
URL, request method, request headers, and arguments, the condition
subjects include the response status and response headers; the
condition contains a URL test. `requires_body` and
`binary_body_mode` apply to scripts of this kind.

### <span class="concord-new-title">Scheduled trigger (cron)</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
```

`cron "<expression>"` runs the script on a cron schedule; the
expression is a double-quoted or backtick string. The expression can
also be given by a string argument, as in
`cron ${schedule} then script("daily.js")`. Scripts of this kind are
task scripts, with a default `timeout` of 300 seconds.

### <span class="concord-new-title">Generic script trigger (generic)</span> {#generic}

```text
generic then script("tool.js")
```

`generic` is the generic script trigger, run manually from the UI
and not automatically by condition or time. Scripts of this kind are
task scripts, with a default `timeout` of 300 seconds.

### <span class="concord-new-title">Network-change trigger (network-changed)</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` runs the script when the network changes. Scripts
of this kind are task scripts, with a default `timeout` of 300
seconds.

The first argument of `script(…)` is the script path and the second
is the argument passed to the script. The path is a fixed string, a
double-quoted or backtick string whose content is used literally.

The argument is a string, or `{${name}, ${name}}`, with declared
arguments corresponding by name and types preserved; an argument
without a value is `null`. With the argument omitted, the script has
no argument.

Comma-separated options follow `with`, each written `option=value`,
each option once per line:

| Option | Values | Default |
|---|---|---|
| `enable` | `true`/`false` or a switch argument `${name}` | `true` |
| `debug` | `true`/`false` or a switch argument | `false` |
| `tag` | A fixed string | The script's file name |
| `img_url` | A fixed string | None |
| `timeout` | A positive number of seconds, or a numeric / numeric-string argument | 20 for HTTP scripts, 300 for task scripts |
| `requires_body` | `true`/`false` | `false` |
| `binary_body_mode` | `true`/`false` | `false` |

### <span class="concord-new-title">Enabled state (enable)</span> {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

`enable` takes `true`/`false` or a switch argument `${name}` and
defaults to `true`. When false, the line is not enabled and the
script does not enter the script list. A switch argument without a
value counts as `true`. `enable` sits among the `with` options, in
any order relative to the rest.

### <span class="concord-new-title">Debug switch (debug)</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` takes `true`/`false` or a switch argument `${name}` and
defaults to `false`. A switch argument without a value counts as
`false`.

### <span class="concord-new-title">Script name (tag)</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` is the script's name; the value is a fixed string, a
double-quoted or backtick string whose content is used literally.
Omitted, the name is the file-name part of the script path.

### <span class="concord-new-title">Icon URL (img_url)</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

The `img_url` value is a fixed string, a double-quoted or backtick
string whose content is used literally, with none when omitted.

### <span class="concord-new-title">Timeout in seconds (timeout)</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

`timeout` is the timeout in seconds: a positive number, or a
numeric or numeric-string argument `${name}`. The default follows
the trigger: 20 seconds for HTTP scripts (`request`, `response`),
300 seconds for task scripts (`cron`, `generic`,
`network-changed`). An argument without a value leaves the default.

### <span class="concord-new-title">Body required (requires_body)</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` takes `true`/`false`, defaults to `false`, and
applies to HTTP scripts. `true` means the script needs the body,
which is handed to the script together with the request or response.

### <span class="concord-new-title">Binary body mode (binary_body_mode)</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` takes `true`/`false`, defaults to `false`, and
applies to HTTP scripts. `true` means the body is passed as binary;
written together with `requires_body`, the body reaches the script
in binary form.

Legacy script lines are as in the Loon legacy lines under
[Scripts](../../script.md); in their `argument=[{name},{name}]` or
`argument={name,name}`, arguments correspond by name with types
preserved, and valueless arguments are `null`.
