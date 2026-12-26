# Scripts (new syntax) {#script-new}

```text
request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
response if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
cron "<表达式>" then script("<路径>"[, <参数>]) [with <选项…>]
generic then script("<路径>"[, <参数>]) [with <选项…>]
network-changed then script("<路径>"[, <参数>]) [with <选项…>]
```

The new Script syntax unifies the script lines of Request, Response, Cron, Network Changed, and Generic into the same set of triggers and the `then script(...)` structure. It is parsed with the new syntax only when reading module files; `mitm.script` in top-level configuration still uses the configuration's own script-line syntax. Script lines in a module can also read the current plugin's `[Argument]`, while the JavaScript API inside scripts does not change with the configuration syntax.

The first argument of `script(...)` is a non-empty fixed script path, which may point to an attachment key in the module's `attachments` or a remote URL, and cannot be a variable or replaceable template. The second argument may be omitted or may be a string, a backtick raw string, or a plugin argument object, passed to the script as `$argument` respectively. Each script line contains only one `script(...)` and does not support Rewrite's `|` action pipeline. Conditions are written as in [Rewrite (new syntax)](rewrite-new.md), but Script URL regexes cannot carry `as` named captures.

### request {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
request if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

Conditions at the request stage can read only the URL, request method, request headers, and plugin arguments; reading the response status or response headers fails. When matched, the script runs before the request is sent.

### response {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

Conditions at the response stage can read the response status code and response headers in addition to the URL, request method, request headers, and arguments. To be a usable response script, the condition must include a URL test; otherwise the line is rejected.

### cron {#cron}

```text
cron "0 9 * * *" then script("daily.js")
cron ${schedule} then script("daily.js")
```

Runs on schedule according to a five- or six-field cron expression: the five fields are minute, hour, day, month, and weekday in order, and the six-field form has an extra seconds field at the front. The expression may be supplied by a string-typed plugin argument (such as `cron ${schedule}`), and execution when due follows the existing task scheduling rules.

### generic {#generic}

```text
generic then script("tool.js")
```

`generic` does not run automatically by condition or time and can only be triggered from the App or the currently used manual entry.

### network-changed {#network-changed}

```text
network-changed then script("on-network.js")
```

Runs when a network-change event occurs; the same network change triggers all enabled scripts of this kind.

### script {#script}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

`script(...)` specifies the script path to run and may carry arguments passed to the script; the following subsections explain the path, arguments, and `with` options respectively.

### "daily.js" {#script-path}

```text
cron "0 9 * * *" then script("daily.js")
```

The script path must be a non-empty fixed string used literally: either a double-quoted string (which cannot contain `${…}` argument references) or a backtick string; variables or replaceable templates cannot be written.

### {${host}, ${enabled}} {#script-argument}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
generic then script("tool.js", "arg")
cron "0 9 * * *" then script("daily.js")
```

Arguments from `[Argument]` listed in the argument object are passed by name and preserve their declared types, and arguments without a value are recorded as `null`; a single string may also be passed. When the second argument is omitted, there is no `$argument` in the script. String arguments and argument objects are mutually exclusive.

### enable {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}, tag="Daily"
cron "0 9 * * *" then script("daily.js") with tag="Daily", enable=${enabled}
```

`enable` accepts only `true`/`false` or a switch-typed argument reference `${name}`, and defaults to `true`; when the value is false, the whole line is disabled and the script does not enter the script list. A switch argument without a value is treated as `true`; the order of this option relative to other options is unrestricted, and the same option cannot be repeated.

### debug {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` accepts `true`/`false` or a switch argument reference, defaults to `false`, and a switch argument without a value is treated as `false`; this value has no effect in Concord.

### tag {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` is the script name and accepts only a fixed string; when omitted, the filename part of the script path is used, and an empty name also falls back to the filename.

### img_url {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

`img_url` is read as a fixed string and may be omitted; this value has no effect in Concord.

### timeout {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
cron "0 9 * * *" then script("daily.js") with timeout=300
```

`timeout` is a positive timeout in seconds and may be written as a number, or reference a numeric argument or numeric-string argument `${name}`. When not set, HTTP scripts (`request`, `response`) use 20 seconds and task scripts (`cron`, `generic`, `network-changed`) use 300 seconds; a valueless argument keeps this default.

### requires_body {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` applies only to HTTP scripts, takes `true` or `false`, and defaults to `false`. When `true`, it waits for the request or response body to finish reading, then hands the body to the script through `$request.body` or `$response.body`.

### binary_body_mode {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` applies only to HTTP scripts, takes `true` or `false`, and defaults to `false`; it determines the binary form in which the body is handed to the script, and it does not automatically enable `requires_body`. Cron, Network Changed, and Generic have no HTTP body and cannot set `requires_body` or `binary_body_mode`.

### Legacy script lines

Legacy `[Script]` lines are written the same as the Loon legacy lines in [Scripts](../../script.md) and can still be used.

### argument=[{host},{enabled}] {#legacy-argument-array}

```text
argument=[{host},{enabled}]
```

This legacy argument form lists the argument names to pass to the script, maps them by name, and preserves declared types; arguments without a value are `null`.

### argument={host,enabled} {#legacy-argument-object}

```text
argument={host,enabled}
```

The brace form is equivalent to the array form, likewise mapping arguments by name and preserving types, and arguments without a value are `null`.

## Matching and execution {#matching}

Request and Response scripts select at most one rule at each stage: the first line in configuration order whose URL and condition both match completely. Cron, Network Changed, and Generic are task scripts and are not subject to the HTTP scripts' first-match rule. A Response Script's condition must include a URL regex test as a necessary condition, and cannot use `as` named captures.

HTTP conditions support `==` (exact equality of the same type), `~=` (regex search), `&&`, `||`, and parentheses, with precedence from comparison, then `&&`, then `||`. Available variables are `${url}`, `${request.method}`, `${request.header['name']}`, `${response.status}`, `${response.header['name']}`, and plugin arguments. Reading response variables at the request stage raises an error; header name matching is case-insensitive, a missing header is `null`, and a header that exists with an empty value is an empty string.

Conditions cannot read the request or response body; with `requires_body` the script waits for the body and can read `$request.body` or `$response.body` in JavaScript.

## Legacy syntax {#legacy}

Legacy Script lines are also read, so the two forms can coexist. The following gives the correspondence of common forms between the old and new syntax:

```text
# 旧式
http-request ^https?:\/\/api\.example\.com script-path=request.js,requires-body=true,timeout=20,tag=Request
# 新式
request if ${url} ~= /^https?:\/\/api\.example\.com/i then script("request.js") with tag="Request", timeout=20, requires_body=true
```
