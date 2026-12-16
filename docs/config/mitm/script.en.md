---
description: "Concord MITM scripts: QuickJS script line parameters, the http-request/http-response/rule/dns/cron/event types, and the runtime API."
---

# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

Scripts are executed by QuickJS and written in the `mitm.script` list.
Each line has the form `name = parameter,parameter,…`, with parameters as
`key=value`. The name may be omitted, in which case the script file name
is used as the name.

```{.yaml linenums="1"}
mitm:
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
    - 'daily = type=cron,cronexp="0 9 * * *",script-path=daily.js'
```

Parameter names are case-insensitive. A value may be wrapped in double
quotes, with `\"` inside for a quote; commas inside quotes, parentheses,
braces and character classes do not separate parameters. When a parameter
is written more than once, the last one wins.

| Parameter | Value | Default/required | Meaning |
|---|---|---|---|
| `type` | type name | `generic` | when the script runs |
| `script-path` | path relative to the resource directory | required | the script file |
| `pattern` | URL regex | required for HTTP types | which URLs match |
| `request-head` | request head regex | unset: no limit | further filtering by request head |
| `response-head` | response head regex | unset: no limit | further filtering by response head, `http-response` only |
| `requires-body` | boolean | `false` | wait for the complete body before running |
| `binary-body-mode` | boolean | `false` | hand the body to the script as bytes |
| `full-header-mode` | boolean | `false` | hand headers to the script as an entry array |
| `max-size` | bytes, or `-1` | `limits.max-body-size` | upper limit of the body the script can read, HTTP types only |
| `cronexp` | cron expression | required for `cron` | the scheduled times |
| `event-name` | event name | required for `event` | which event it answers |
| `timeout` | positive seconds, decimals allowed | `5` seconds | limit of one run |
| `argument` | string | unset: no argument | string argument passed to the script |
| `argument-json` | JSON | unset: no argument | JSON argument passed to the script |
| `tag` | name | unset: file name | name of a legacy line, legacy lines only |

## <span class="concord-new-field">type</span> {#type}

Decides when the script runs, what it receives, and how it answers.
Unwritten or empty means `generic`; values are case-insensitive.
An unrecognized type rejects the line; `type=network-changed` is not a
type and is likewise rejected (see `event`).

### http-request {#type-http-request}

Runs before the request is sent. The first script whose `pattern` and
header conditions both match runs; the rest do not.

- Does not wait for the body unless `requires-body=true` is written.
- May change the URL, request headers and (when read) the request body,
  answer with a response directly, or abort the request.
- Injects `$request`, not `$response`.

### http-response {#type-http-response}

Runs after the response returns, before it reaches the client.
The first script whose `pattern` and header conditions both match runs.

- Does not wait for the body unless `requires-body=true` is written.
- May change the status code, response headers and (when read) the
  response body, or abort the response.
- Injects both `$request` (the original request, without body) and `$response`.

### rule {#type-rule}

Runs when referenced by the rule `SCRIPT,<name>,<policy>`, answering
whether that rule matches. HTTP parameters such as `pattern` are not read.

- `$request` is a connection information object; see the [runtime API](#request-response).
- Answers with `$done({matched: true})` or `$done({matched: false})`.
- If the script fails, times out, or the answer has no boolean `matched`,
  the rule counts as not matching.

```text
pick = type=rule,script-path=pick.js
```

### dns {#type-dns}

Runs when a `hosts` entry references the domain as `script:<name>`,
answering that domain's resolution.

- `$domain` is the domain to resolve.
- Answers with an object such as `$done({address: "1.2.3.4"})`;
  see the [runtime API](#done) for the forms.
- An empty answer, a failure, or a timeout leaves the domain to be
  resolved as usual.

```text
resolve = type=dns,script-path=resolve.js
```

### cron {#type-cron}

Runs on schedule according to `cronexp`, in local time. If the device
slept through several times, it runs once on waking; if the previous
run is still going, this run is skipped.

- `$cronexp` is the line's cron expression as written.
- The `$done` value is shown only on a manual run; scheduled runs ignore it.

### event {#type-event}

Runs when the event named by `event-name` occurs. `$event.name` is the event name.

- `network-changed`: the network changed.
- `engine-started`: the engine started.
- `profile-reloaded`: the profile was reloaded.

### generic {#type-generic}

Never runs automatically; the host runs it manually by name.
`cron` and `event` scripts can also be run manually; on a manual run
`$trigger` is `"button"`, and an `event` script's `$event.name` is `"manually"`.
Manual runs look task scripts up by name and refuse when several share it.

## <span class="concord-new-field">script-path</span> {#script-path}

The script file path, required, relative to the resource directory
(`mitm/resources/` under the home directory). Unwritten or empty rejects
the line; a missing file, or one outside the resource directory, likewise
leaves the line without effect.

A remote URL written in the configuration's own lines is not fetched, and
that line does not take effect; remote URLs in module lines are fetched
and saved by the [module](modules/index.md) resource mechanism.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

## <span class="concord-new-field">pattern</span> {#pattern}

The URL regex for HTTP scripts, required. Unwritten rejects the line;
an invalid regex rejects the line.

- Searched against the whole URL, with no anchors added;
  write `^` and `$` yourself when needed.
- Case-sensitive; write `(?i)` for case-insensitive matching.
  Legacy lines in modules are the exception; see [legacy lines](#legacy).
- Non-HTTP types do not read this parameter and do not validate it.

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

## <span class="concord-new-field">request-head</span> {#request-head}

An optional condition regex on the request head. After `pattern` matches,
it is matched against the request head text; a non-match yields to the
next script. Both HTTP types may use it; in `http-response` it reads the
original request's head.

The request head text is: the request line, a `Host:` line, then the
remaining headers as `Name: value` lines, each ending in CRLF,
and a final blank line.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

## <span class="concord-new-field">response-head</span> {#response-head}

An optional condition regex on the response head, for `http-response` only.
Written on an `http-request` line, it rejects the line;
non-HTTP types do not read this parameter.

The response head text is: the status line (such as `HTTP/1.1 200 OK`),
then the headers as `Name: value` lines, each ending in CRLF,
and a final blank line.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

## <span class="concord-new-field">requires-body</span> {#requires-body}

Whether the script needs the complete body. HTTP types only;
non-HTTP types do not read it.

- `true`: runs after the body is read whole, with the body in
  `$request.body` or `$response.body`. When the body carries a
  `Content-Encoding`, the script reads the decoded body; if the script
  leaves the body unchanged, the original encoding is sent as it came.
- `false` (default): runs as soon as the headers arrive, without waiting
  for the body, and receives no body. A body returned by a request script
  is then ignored; a body returned by a response script aborts the response.

Allowed values are `true/1/yes` and `false/0/no`, case-insensitive,
with empty meaning `false`; anything else rejects the line.
`binary-body-mode` and `full-header-mode` are the same.
When the body is empty, the `body` property does not appear even with `true`.
When the request body is already streamed, the request script still runs
but receives no body.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

Hands the body to the script as bytes. HTTP types only, and only together
with `requires-body=true` is there a body to hand over.

- `false` (default): `body` is a string. A body that is not UTF-8 does not
  reach the script; the script does not run and the body passes as-is.
- `true`: `body` is an `ArrayBuffer`, read with
  `new Uint8Array($response.body)`; a returned body may likewise be an
  `ArrayBuffer` or a view of one.

Quantumult X module lines have no such switch: `body` is a string
(bytes when not UTF-8), beside a `bodyBytes` `ArrayBuffer`.

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

The form in which headers reach the script. HTTP types only.

- `false` (default): `headers` is an object with canonical names, repeated
  values joined with `, `; reading and writing by name is case-insensitive.
- `true`: `headers` is an array of `{field, value}` entries sorted by name,
  each repeated value its own entry.

Either way, the `headers` returned through `$done` may be an object or an
entry array. Response `trailers` (when the complete body was read and they
exist) take the same form.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

## <span class="concord-new-field">max-size</span> {#max-size}

Upper limit of the body the script can read, in bytes. HTTP types only,
and effective only with `requires-body=true`; non-HTTP types do not read
it and do not validate it.

- Unwritten or `0`: the limit is `limits.max-body-size`.
- A positive number: that many bytes, but no more than `limits.body-buffer`.
- `-1`: the full `limits.body-buffer`.
- Below `-1`, or not an integer: the line is rejected.

If the body exceeds the limit, the script does not run and the body
passes through as-is.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

## <span class="concord-new-field">cronexp</span> {#cronexp}

The schedule expression for the `cron` type, required. Unwritten rejects
the line; an invalid expression rejects the line. Non-`cron` types do not
read this parameter. Wrap it in double quotes when it contains spaces.

- Five fields: minute hour day month weekday. Six fields put seconds first.
- Each field may be `*`, `?`, a single value, a comma list, an `a-b` range,
  and a `/step`.
- Months may be `jan` to `dec`, weekdays `sun` to `sat`;
  weekday `0` and `7` are both Sunday.
- When both day and weekday are restricted, either one matching fires.
- Judged in the device's local time.

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

## <span class="concord-new-field">event-name</span> {#event-name}

The event an `event` script answers, required. Only `network-changed`,
`engine-started` and `profile-reloaded` are accepted; unwritten or any
other value rejects the line. Non-`event` types do not read this parameter.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">timeout</span> {#timeout}

Timeout of one run, in seconds, decimals allowed, must be positive.
`0`, a negative number, or a non-number rejects the line.
All types read this parameter.

- Unwritten: `5` seconds.
- HTTP types, `rule`, `dns`: at most `60` seconds; larger counts as `60`.
- `cron`, `event`, `generic`: at most `3600` seconds; larger counts as `3600`.

The timeout counts from waiting for a run slot. A timed-out run counts as
failed; see [running and failure](#execution).

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

## <span class="concord-new-field">argument</span> {#argument}

A string argument passed to the script, read as `$argument`.
Unwritten, `$argument` is not injected. Wrap it in double quotes when it
contains commas.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">argument-json</span> {#argument-json}

A JSON argument passed to the script, read as `$argument` with the JSON
type kept (object, array, number, boolean, string).
Invalid JSON rejects the line.

When both are written, `argument-json` wins and `argument` is not read.
With `argument-json=null`, `$argument` is not injected.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

## <span class="concord-new-field">tag</span> {#tag}

The name of a legacy line. Named lines (`name = …`) do not read this
parameter; the name is what stands left of the equals sign.
A legacy line without `tag` takes the script file name for the HTTP,
`cron` and `event` types; for `generic`, `rule` and `dns` it takes the
value after the type, or the file name when there is no value either.

## Legacy lines {#legacy}

Loon's legacy lines are also accepted: the type at the start of the line,
then that type's value, then comma-separated parameters, with `tag`
giving the name. The parameters are the same as in named lines.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

- The HTTP types' value is `pattern`, `cron`'s value is `cronexp`
  (its fields are joined automatically), and `event`'s value is the event name.
- A leading `network-changed` is equivalent to the `network-changed`
  event of the `event` type.
- In modules, a legacy HTTP line's URL regex is case-insensitive;
  the configuration's own legacy lines match as written, case-sensitively.

## Parameters that are not read {#ignored}

The following have no effect when written, and do not reject the line:

| Case | Meaning |
|---|---|
| Unrecognized parameter names | always ignored, such as `wake-system=1`, `img-url=…` |
| `enable` / `enabled` | not read in the configuration's own lines; `false` does not disable the script. Module lines handle them separately |
| Parameters unrelated to the type | such as `pattern` on a `cron` line or `cronexp` on an HTTP line; not read and not validated |
| `tag` on a named line | the name is what stands left of the equals sign |

The exception: `response-head` on an `http-request` line rejects the line,
as noted above.

## Runtime API {#runtime}

Each run is a fresh QuickJS environment; globals do not survive between runs.
A script must call `$done` to end its run; not calling it, throwing, or
timing out all count as failure. Scripts with a top-level `return` run as
a function body.

### Common objects {#runtime-common}

Injected for every type:

| Object | Meaning |
|---|---|
| `$done(value)` | ends the run with a result, in the form of its type below; only the first call counts |
| `$script` | `{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` is the start moment in Unix seconds |
| `$environment` | `{system, 'surge-version', 'surge-build', language, 'device-model'}` |
| `$argument` | the line's `argument` or `argument-json`; not injected when unwritten |
| `console` | `log/info/debug/warn/error`; a manual run keeps at most 200 lines |
| `setTimeout` / `clearTimeout` | timer callbacks; the run must still end with `$done` before the timeout |
| `$persistentStore` | persistent key-values, below |
| `$notification.post` | posts a notification, below |
| `$httpClient` | HTTP requests of the script's own, below |
| `$utils.ungzip(data)` | decompresses gzip bytes, `null` on failure |
| `URL` / `URLSearchParams` | URL parsing and query parameters |
| `TextEncoder` / `TextDecoder` | UTF-8 only |
| `btoa` / `atob` | Base64 encoding and decoding |

Injected by type in addition: `$request`, `$response`, `$cronexp`, `$event`,
`$trigger` (manual runs only), `$domain` (`dns` only).

### $request and $response {#request-response}

An HTTP script's `$request`:

| Property | Meaning |
|---|---|
| `url` | the complete URL |
| `method` | the request method |
| `headers` | request headers, in the `full-header-mode` form |
| `id` | the identifier of this request |
| `scheme` / `path` | the scheme, and the path with query string |
| `body` | the request body, only for `http-request` with `requires-body=true` and a non-empty body |

An `http-response` script's `$response`:

| Property | Meaning |
|---|---|
| `status` / `statusCode` | the status code, the same in both |
| `headers` | response headers, in the `full-header-mode` form |
| `body` | the response body, only with `requires-body=true` and a non-empty body |
| `trailers` | response trailers, only when the complete body was read and they exist |

A `rule` script's `$request` is connection information: `hostname`,
`destPort`, `protocol`, `sourceIP`, `sourcePort`, `listenPort`,
`processPath`, `userAgent`, `url`, and `dnsResult`
(with `v4Addresses` and `v6Addresses`). Unavailable items are `null`.

### $done {#done}

`http-request` answers with an object; whatever is not given stays as it was:

| Form | Effect |
|---|---|
| `$done({})` | no change; the request is sent as-is |
| `$done({url, headers, body})` | changes the URL, request headers, request body; `path` may replace `url` to change only the path |
| `$done("body")` | changes only the request body |
| `$done({response: {status, headers, body}})` | answers with this response without sending the request; `status` and the rest may also stand at the top level |
| `$done({abort: true})` | aborts the request |

`http-response` answers with an object; whatever is not given stays as it was:

| Form | Effect |
|---|---|
| `$done({})` | no change; the response reaches the client as-is |
| `$done({status, headers, body, trailers})` | changes the status code, response headers, response body, trailers; `status` may also be a string such as `"HTTP/1.1 404 Not Found"` |
| `$done("body")` | changes only the response body |
| `$done({abort: true})` | aborts the response |

A body may be a string, an `ArrayBuffer` or a view of one, or an object
(serialized as JSON). Without `requires-body=true`, a body returned by a
request script is ignored, and a body returned by a response script
aborts the response.

Non-HTTP types answer with any JSON value:

| Type | Answer |
|---|---|
| `rule` | `{matched: true/false}`; no boolean `matched` counts as not matching |
| `dns` | `{address}` or `{addresses: [...]}`, optionally with `ttl` (seconds); or `{server}` or `{servers: [...]}` naming DNS servers (IP or IP:port, port defaulting to 53); giving none resolves as usual |
| `cron` / `event` / `generic` | any value, shown on a manual run |

### $httpClient, $persistentStore and $notification {#apis}

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`:
`options` is a URL string, or `{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`.
An object `body` is sent as JSON. The callback is
`callback(error, response, body)`, with `response` holding `status`,
`statusCode` and `headers`; with `'binary-mode'` true, `body` is a
`Uint8Array`, otherwise a string. At most 20 redirects are followed;
`timeout` defaults to 5 seconds, below 300 counted in seconds and 300
and above in milliseconds. A script's own requests do not trigger scripts.

`$persistentStore.read(key)` reads a string, `null` when absent;
`$persistentStore.write(value, key)` writes a string, deleting when
`value` is `null`. Without a `key`, the script name is the key.
The total limit is 8 MiB, the single-value limit 4 MiB.

`$notification.post(title, subtitle, body, options)` posts a notification;
`options` may be a URL string, or an object holding `url`, `open-url`
or `openUrl`.

### Quantumult X compatibility objects {#quantumult}

When the script source uses `$task.fetch`, `$prefs.` or `$notify(` and
none of `$httpClient`, `$persistentStore`, `$notification`, the Quantumult X
forms are injected in addition:

- `$task.fetch(request)`: returns a Promise resolving to `statusCode`,
  `headers`, `body` and `bodyBytes`; `opts.redirection` and
  `opts['skip-cert-verify']` take effect.
- `$prefs.valueForKey / setValueForKey / removeValueForKey`:
  as `$persistentStore`, reading `undefined` when absent.
- `$notify(title, subtitle, message, options)`: as `$notification.post`.

## Running and failure {#execution}

- Scripts are compiled when the configuration is read; a script that fails
  to compile is rejected at that point and its line has no effect.
- HTTP types run only the first script whose URL and header conditions
  both match; scripts whose conditions do not hold yield to the next.
- When the body exceeds the script's limit, its encoding is unknown, or
  in text mode the body is not UTF-8, or a gRPC body is in text mode,
  the script does not run and the body passes through as-is.
- When an HTTP script fails, times out, or never calls `$done`,
  the request or response stays as it was.
- When a `rule` script fails, the rule does not match; when a `dns`
  script fails, the domain is resolved as usual.
- When a task script fails, the error is recorded and shown on a manual run.
