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

Conditions are written as in [Rewrite, new syntax](rewrite-new.md#condition).

### <span class="concord-new-title">request</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

`request if <condition>` is the request-phase HTTP script trigger: the
script runs when a request matches the condition.

#### <span class="concord-new-title">Condition objects</span>

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

The condition subjects are the URL, request method, request headers, and
arguments.

#### <span class="concord-new-title">requires_body / binary_body_mode</span>

```text
request if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

The `with` options `requires_body` and `binary_body_mode` apply to
scripts of this kind.

### <span class="concord-new-title">response</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

`response if <condition>` is the response-phase HTTP script trigger: the
script runs when a response matches the condition.

#### <span class="concord-new-title">Condition objects</span>

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

Besides the URL, request method, request headers, and arguments, the
condition subjects include the response status and response headers. The
condition contains a URL test.

#### <span class="concord-new-title">requires_body / binary_body_mode</span>

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`requires_body` and `binary_body_mode` apply to scripts of this kind.

### <span class="concord-new-title">cron</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
```

`cron "<expression>"` runs the script on a cron schedule. The expression
is a double-quoted or backtick string.

#### <span class="concord-new-title">${schedule}</span>

```text
cron ${schedule} then script("daily.js")
```

The expression can also be given by a string argument, as in
`cron ${schedule} then script("daily.js")`.

#### <span class="concord-new-title">Task script</span>

```text
cron "0 9 * * *" then script("daily.js")
```

Scripts of this kind are task scripts, with a default `timeout` of 300
seconds.

### <span class="concord-new-title">generic</span> {#generic}

```text
generic then script("tool.js")
```

`generic` is the generic script trigger, run manually from the UI
and not automatically by condition or time. Scripts of this kind are
task scripts, with a default `timeout` of 300 seconds.

### <span class="concord-new-title">network-changed</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` runs the script when the network changes. Scripts
of this kind are task scripts, with a default `timeout` of 300
seconds.

### <span class="concord-new-title">script</span> {#script}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

`script(…)` gives the script path and argument, after the trigger and
before the `with` options.

### <span class="concord-new-title">"daily.js"</span> {#script-path}

```text
cron "0 9 * * *" then script("daily.js")
```

The first argument of `script(…)` is the script path. The path is a
fixed string, a double-quoted or backtick string whose content is used
literally.

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
generic then script("tool.js", "arg")
```

The second argument of `script(…)` is the argument passed to the script.
The argument is a string, or `{${name}, ${name}}`, with declared
arguments corresponding by name and types preserved. An argument without
a value is `null`.

#### <span class="concord-new-title">Default</span>

```text
cron "0 9 * * *" then script("daily.js")
```

With the argument omitted, the script has no argument.

Comma-separated options follow `with`, each written `option=value`,
each option once per line.

### <span class="concord-new-title">enable</span> {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

`enable` takes `true` /`false` or a switch argument `${name}` and
defaults to `true`. When false, the line is not enabled and the script
does not enter the script list.

#### <span class="concord-new-title">Valueless switch argument</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

A switch argument without a value counts as `true`.

#### <span class="concord-new-title">Position</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}, tag="Daily"
cron "0 9 * * *" then script("daily.js") with tag="Daily", enable=${enabled}
```

`enable` sits among the `with` options, in any order relative to the
rest.

### <span class="concord-new-title">debug</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` takes `true`/`false` or a switch argument `${name}` and
defaults to `false`. A switch argument without a value counts as
`false`.

### <span class="concord-new-title">tag</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` is the script's name; the value is a fixed string, a
double-quoted or backtick string whose content is used literally.
Omitted, the name is the file-name part of the script path.

### <span class="concord-new-title">img_url</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

The `img_url` value is a fixed string, a double-quoted or backtick
string whose content is used literally, with none when omitted.

### <span class="concord-new-title">timeout</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

`timeout` is the timeout in seconds: a positive number, or a numeric or
numeric-string argument `${name}`.

#### <span class="concord-new-title">Default</span>

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=20
response if ${url} ~= /api/ then script("clean.js") with timeout=20
cron "0 9 * * *" then script("daily.js") with timeout=300
generic then script("tool.js") with timeout=300
network-changed then script("on-network.js") with timeout=300
```

The default follows the trigger: 20 seconds for HTTP scripts (`request`,
`response`), 300 seconds for task scripts (`cron`, `generic`,
`network-changed`).

#### <span class="concord-new-title">Valueless argument</span>

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

An argument without a value leaves the default.

### <span class="concord-new-title">requires_body</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` takes `true`/`false`, defaults to `false`, and
applies to HTTP scripts. `true` means the script needs the body,
which is handed to the script together with the request or response.

### <span class="concord-new-title">binary_body_mode</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` takes `true`/`false`, defaults to `false`, and
applies to HTTP scripts. `true` means the body is passed as binary;
written together with `requires_body`, the body reaches the script
in binary form.

#### <span class="concord-new-title">Legacy script lines</span>

Legacy script lines are as the Loon legacy lines in
[Scripts](../../script.md).

#### <span class="concord-new-title">argument=[{host},{enabled}] / argument={host,enabled}</span>

```text
argument=[{host},{enabled}]
argument={host,enabled}
```

In their `argument=[{name},{name}]` or `argument={name,name}`, arguments
correspond by name with types preserved. A valueless argument is `null`.
