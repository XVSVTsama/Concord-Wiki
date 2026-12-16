---
description: "Concord MITM scripts: QuickJS script line parameters, the http-request/http-response/rule/dns/cron/event types, and the runtime API."
---

# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

When rewrite lines are not enough, you can handle requests and responses
in JavaScript. Scripts are executed by QuickJS and written in the
`mitm.script` list.

The example below reads a JSON response, deletes its `ads` field, and
hands the result back to the client:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

Save the script as `clean.js` in the resource directory
(`mitm/resources/` under the home directory):

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

Three prerequisites sit behind this:

- The HTTPS host must be written into [`hostname`](index.md#hostname),
  and the device must trust the CA, before a script can see decrypted
  content.
- `requires-body=true` means waiting until the complete response body has
  arrived before running; without it, the script runs when the headers
  arrive and cannot get the body.
- A script must finally call `$done(...)` to hand back its result. The
  `$done({})` above means no change; the response reaches the client as
  usual.

## How to write a script line

Each line has the form `name = parameter,parameter,…`, with parameters as
`key=value`. The name may be omitted, in which case the script file name
is used as the name.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Parameter names are case-insensitive. A value may be wrapped in double
quotes, with `\"` inside for a quote; commas inside quotes, parentheses,
braces, and character classes do not separate parameters. When the same
parameter is written several times, the last one wins.

## First, pick a script type

### <span class="concord-new-field">type</span> {#type}

`type` decides when the script runs, what it receives, and how it
answers. Unwritten or empty means `generic`, and values are
case-insensitive. An unrecognized type rejects the line;
`type=network-changed` is not a type and is likewise rejected — for
network changes, use `event` below.

#### http-request {#type-http-request}

Runs before the request is sent. The first script whose `pattern` and
header conditions both match runs; the rest do not.

- Does not wait for the body, unless `requires-body=true` is written.
- Can change the URL, request headers, and (when read) the request body,
  and can also answer with a response directly or abort the request.
- Injects `$request`, not `$response`.

#### http-response {#type-http-response}

Runs after the response returns, before it reaches the client. The first
script whose `pattern` and header conditions both match runs.

- Does not wait for the body, unless `requires-body=true` is written.
- Can change the status code, response headers, and (when read) the
  response body, and can also abort the response.
- Injects both `$request` (the original request, without body) and
  `$response`.

#### rule {#type-rule}

Runs when referenced by the rule `SCRIPT,<name>,<policy>`, answering
whether that rule matches. It does not read HTTP parameters such as
`pattern`.

- `$request` is a connection information object; its fields are in the
  [runtime API](#request-response).
- Answers with `$done({matched: true})` or `$done({matched: false})`.
- When the script fails, times out, or the answer has no boolean
  `matched`, the rule counts as not matching.

```text
pick = type=rule,script-path=pick.js
```

#### dns {#type-dns}

Runs when a `hosts` entry references the domain as `script:<name>`,
answering that domain's resolution.

- `$domain` is the domain to resolve.
- Answers with an object such as `$done({address: "1.2.3.4"})`; see the
  forms in the [runtime API](#done).
- When the answer is empty, the script fails, or it times out, the domain
  is resolved as usual.

```text
resolve = type=dns,script-path=resolve.js
```

#### cron {#type-cron}

Runs on schedule according to `cronexp`, in local time. If the device
slept through several times, it runs once on waking; if the previous run
has not finished yet, this run is skipped.

- `$cronexp` is the line's cron expression as written.
- The `$done` value is shown only on a manual run; scheduled runs do not
  use it.

#### event {#type-event}

Runs when the event named by `event-name` occurs. `$event.name` is the
event name.

- `network-changed`: the network changed.
- `engine-started`: the engine started.
- `profile-reloaded`: the profile was reloaded.

#### generic {#type-generic}

Never runs automatically; the host runs it manually by name. `cron` and
`event` scripts can also be run manually; on a manual run `$trigger` is
`"button"`, and an `event` script's `$event.name` is `"manually"`.
Manual runs look task scripts up by name, and refuse to run when several
share it.

## Parameters

First see which group you are in:

- **Common to all scripts**: [`script-path`](#script-path),
  [`timeout`](#timeout), [`argument`](#argument),
  [`argument-json`](#argument-json).
- **HTTP scripts only**: [`pattern`](#pattern),
  [`request-head`](#request-head), [`response-head`](#response-head),
  [`requires-body`](#requires-body),
  [`binary-body-mode`](#binary-body-mode),
  [`full-header-mode`](#full-header-mode), [`max-size`](#max-size).
- **Task scripts only**: [`cronexp`](#cronexp),
  [`event-name`](#event-name).
- **Legacy compatibility**: [`tag`](#tag).

### <span class="concord-new-field">script-path</span> {#script-path}

The script file path, required, relative to the resource directory
(`mitm/resources/` under the home directory). Unwritten or empty rejects
the line; a missing file, or one outside the resource directory, likewise
leaves the line skipped.

A remote URL written in the configuration's own lines is not fetched, and
that line is skipped; remote URLs in module lines are fetched and saved
by the [module](modules/index.md) resource mechanism.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### <span class="concord-new-field">timeout</span> {#timeout}

The timeout of one run, in seconds, decimals allowed, must be positive,
default `5` seconds. Writing `0`, a negative number, or a non-number
rejects the line. All types read this parameter.

- HTTP types, `rule`, `dns`: at most `60` seconds; anything larger counts
  as `60` seconds.
- `cron`, `event`, `generic`: at most `3600` seconds; anything larger
  counts as `3600` seconds.

The timeout counts from waiting for a run slot. A timed-out run counts as
failed; see [Running and failure](#execution).

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

### <span class="concord-new-field">argument</span> {#argument}

A string argument passed to the script, read as `$argument`. Unwritten,
`$argument` is not injected. Wrap it in double quotes when it contains
commas.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### <span class="concord-new-field">argument-json</span> {#argument-json}

A JSON argument passed to the script, read as `$argument`, with the type
matching the JSON (object, array, number, boolean, string). Invalid JSON
rejects the line.

When both are written, `argument-json` wins and `argument` is not read.
With `argument-json=null`, `$argument` is not injected.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

### <span class="concord-new-field">pattern</span> {#pattern}

The URL regex for HTTP scripts, required. Unwritten, or an invalid regex,
rejects the line.

- Searched against the whole URL, with no anchors added; write `^` and
  `$` yourself when needed.
- Case-sensitive; write `(?i)` for case-insensitive matching. Legacy
  lines in modules are the exception; see [legacy lines](#legacy).
- Non-HTTP types do not read this parameter, and do not validate it when
  written.

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

### <span class="concord-new-field">request-head</span> {#request-head}

An optional condition regex on the request headers. After `pattern`
matches, it is matched against the request header text; a non-match
yields to the next script. Both HTTP types may use it; in
`http-response` it reads the original request's headers.

The request header text looks like this: the request line, a `Host:`
line, then the remaining headers one per line as `Name: value`, with CRLF
line endings and a final blank line.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

### <span class="concord-new-field">response-head</span> {#response-head}

An optional condition regex on the response headers, for `http-response`
only. Written on an `http-request` line, it rejects the line; non-HTTP
types do not read this parameter.

The response header text looks like this: the status line (such as
`HTTP/1.1 200 OK`), then the headers one per line as `Name: value`, with
CRLF line endings and a final blank line.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

### <span class="concord-new-field">requires-body</span> {#requires-body}

Whether the script needs the complete body, default `false`. HTTP types
only; non-HTTP types do not read it.

- `true`: runs after the body is read whole, with the body in
  `$request.body` or `$response.body`. When the body carries a
  `Content-Encoding`, the script reads the decoded body; when the script
  leaves the body unchanged, the original encoding is sent as it came.
- `false`: runs as soon as the headers arrive, without waiting for the
  body, and the script cannot get the body. A body returned by a request
  script is then ignored; a body returned by a response script aborts
  that response.

You may write `true/1/yes` and `false/0/no`, case-insensitively, with
empty meaning `false`; anything else rejects the line.
`binary-body-mode` and `full-header-mode` are the same. When the body is
empty, the `body` property does not appear even with `true` written. When
the request body has already been streamed, the request script still runs
as usual, but cannot get the body.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

### <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

Hands the body to the script as bytes, default `false`. HTTP types only,
and only together with `requires-body=true` is there a body to hand over.

- `false`: `body` is a string. When the body is not UTF-8, the script
  does not run and the body passes through as-is.
- `true`: `body` is an `ArrayBuffer`, read with
  `new Uint8Array($response.body)`; a returned body may likewise be an
  `ArrayBuffer` or a view of one.

Quantumult X module lines have no such switch: `body` is a string (bytes
when not UTF-8), beside a `bodyBytes` (`ArrayBuffer`).

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

### <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

The form in which headers reach the script, default `false`. HTTP types
only.

- `false`: `headers` is an object, names in canonical form, repeated
  values joined with `, `; reading and writing by name is
  case-insensitive.
- `true`: `headers` is an array of `{field, value}` entries, sorted by
  name, each repeated value its own entry.

Either way, the `headers` returned through `$done` may be an object or an
entry array. Response trailers, `trailers` (when the complete body was
read and they exist), take the same form.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

### <span class="concord-new-field">max-size</span> {#max-size}

The upper limit of the body the script can read, in bytes, defaulting to
`limits.max-body-size`. HTTP types only, and effective only with
`requires-body=true`; non-HTTP types do not read it, and do not validate
it when written.

- Unwritten or `0`: the limit is `limits.max-body-size`.
- A positive number: that value is the limit, but no more than
  `limits.body-buffer`.
- `-1`: the full `limits.body-buffer`.
- Below `-1`, or not an integer: the line is rejected.

When the body exceeds the limit, the script does not run and the body
passes through as-is.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

### <span class="concord-new-field">cronexp</span> {#cronexp}

The schedule expression for the `cron` type, required. Unwritten, or an
invalid expression, rejects the line. Non-`cron` types do not read this
parameter. Wrap it in double quotes when it contains spaces.

- Five fields: minute hour day month weekday. With six fields, the first
  is seconds.
- Each field may be `*`, `?`, a single value, a comma list, an `a-b`
  range, and a `/step`.
- Months may be `jan` to `dec`, weekdays `sun` to `sat`; weekday `0` and
  `7` are both Sunday.
- When both day and weekday are restricted, either one matching fires.
- Judged in the device's local time.

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

### <span class="concord-new-field">event-name</span> {#event-name}

The event an `event` script answers, required. Only `network-changed`,
`engine-started`, and `profile-reloaded` are accepted; unwritten or any
other value rejects the line. Non-`event` types do not read this
parameter.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

### <span class="concord-new-field">tag</span> {#tag}

The name of a legacy line; unwritten, the file name or the value after
the type is taken by the rules below. Named lines (`name = …`) do not
read this parameter; the name is what stands left of the equals sign. A
legacy line without `tag` takes the script file name as its name for the
HTTP, `cron`, and `event` types; for `generic`, `rule`, and `dns` it
takes the value after the type, or the file name when there is no value
either.

## Runtime API {#runtime}

Each run is a fresh QuickJS environment; global variables do not survive
between runs. A script must call `$done` to end its run; not calling it,
throwing, or timing out all count as failure. Scripts with a top-level
`return` run as a function body.

First look at `$request`, `$response`, and `$done`, the ones HTTP scripts
use most; the other objects are further down for reference.

### $request and $response {#request-response}

An HTTP script's `$request`:

| Property | Description |
|---|---|
| `url` | The complete URL |
| `method` | The request method |
| `headers` | Request headers, in the `full-header-mode` form |
| `id` | The identifier of this request |
| `scheme` / `path` | The scheme, and the path with query string |
| `body` | The request body, appearing only for `http-request` with `requires-body=true` and a non-empty body |

An `http-response` script's `$response`:

| Property | Description |
|---|---|
| `status` / `statusCode` | The status code, the same in both |
| `headers` | Response headers, in the `full-header-mode` form |
| `body` | The response body, appearing only with `requires-body=true` and a non-empty body |
| `trailers` | Response trailers, appearing only when the complete body was read and they exist |

A `rule` script's `$request` is connection information: `hostname`,
`destPort`, `protocol`, `sourceIP`, `sourcePort`, `listenPort`,
`processPath`, `userAgent`, `url`, and `dnsResult` (with `v4Addresses`
and `v6Addresses`). Unavailable items are `null`.

### $done {#done}

`http-request` answers with an object; whatever is not given stays as it
was:

| Form | Effect |
|---|---|
| `$done({})` | No change; the request is sent as usual |
| `$done({url, headers, body})` | Changes the URL, request headers, and request body; `path` may replace `url` to change only the path |
| `$done("body")` | Changes only the request body |
| `$done({response: {status, headers, body}})` | Answers with this response without sending the request; `status` and the rest may also stand directly at the top level |
| `$done({abort: true})` | Aborts the request |

`http-response` answers with an object; whatever is not given stays as it
was:

| Form | Effect |
|---|---|
| `$done({})` | No change; the response reaches the client as usual |
| `$done({status, headers, body, trailers})` | Changes the status code, response headers, response body, and trailers; `status` may also be a string such as `"HTTP/1.1 404 Not Found"` |
| `$done("body")` | Changes only the response body |
| `$done({abort: true})` | Aborts the response |

A body may be a string, an `ArrayBuffer` or a view of one, or an object
(serialized as JSON). Without `requires-body=true` written, a body
returned by a request script is ignored, and a body returned by a
response script aborts that response.

Non-HTTP types answer with any JSON value:

| Type | Answer |
|---|---|
| `rule` | `{matched: true/false}`; no boolean `matched` counts as not matching |
| `dns` | `{address}` or `{addresses: [...]}`, optionally with `ttl` (seconds); or `{server}` or `{servers: [...]}` naming DNS servers (IP or IP:port, port defaulting to 53); giving none resolves as usual |
| `cron` / `event` / `generic` | Any value, shown on a manual run |

### Common objects {#runtime-common}

Injected for every type:

| Object | Description |
|---|---|
| `$done(value)` | Ends the run and gives the result, in the form for its type, above. Only the first call counts |
| `$script` | `{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` is the start moment in Unix seconds |
| `$environment` | `{system, 'surge-version', 'surge-build', language, 'device-model'}` |
| `$argument` | The line's `argument` or `argument-json`; not injected when unwritten |
| `console` | `log/info/debug/warn/error`; manual runs keep at most 200 lines |
| `setTimeout` / `clearTimeout` | Timer callbacks; the run must still end with `$done` before the timeout |
| `$persistentStore` | Persistent key-values, below |
| `$notification.post` | Posts a notification, below |
| `$httpClient` | HTTP requests of the script's own, below |
| `$utils.ungzip(data)` | Decompresses gzip bytes; returns `null` on failure |
| `URL` / `URLSearchParams` | URL parsing and query parameters |
| `TextEncoder` / `TextDecoder` | UTF-8 only |
| `btoa` / `atob` | Base64 encoding and decoding |

Injected by type in addition: `$request`, `$response`, `$cronexp`,
`$event`, `$trigger` (manual runs only), `$domain` (`dns` only).

### $httpClient, $persistentStore and $notification {#apis}

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`:
`options` is a URL string, or
`{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`.
An object `body` is sent as JSON. The callback is
`callback(error, response, body)`, with `response` holding `status`,
`statusCode`, and `headers`; with `'binary-mode'` true, `body` is a
`Uint8Array`, otherwise a string. At most 20 redirects are followed;
`timeout` defaults to 5 seconds, counted in seconds below 300 and in
milliseconds at 300 and above. A script's own requests do not trigger
scripts.

`$persistentStore.read(key)` reads a string, returning `null` when
absent; `$persistentStore.write(value, key)` writes a string, deleting
when `value` is `null`. Without a `key`, the script name is the key. The
total limit is 8 MiB, the single-value limit 4 MiB.

`$notification.post(title, subtitle, body, options)` posts a
notification; `options` may be a URL string, or an object holding `url`,
`open-url`, or `openUrl`.

### Quantumult X compatibility objects {#quantumult}

When the script source uses `$task.fetch`, `$prefs.`, or `$notify(`, and
none of `$httpClient`, `$persistentStore`, or `$notification`, the
Quantumult X forms are injected in addition:

- `$task.fetch(request)`: returns a Promise; the result holds
  `statusCode`, `headers`, `body`, and `bodyBytes`;
  `opts.redirection` and `opts['skip-cert-verify']` take effect.
- `$prefs.valueForKey / setValueForKey / removeValueForKey`: as
  `$persistentStore`, returning `undefined` when absent.
- `$notify(title, subtitle, message, options)`: as `$notification.post`.

## Legacy lines {#legacy}

Loon's legacy lines are also accepted: the type at the start of the line,
then that type's value, then comma-separated parameters, with `tag`
giving the name. The parameters are the same as in named lines.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

- The HTTP types' value is `pattern`, `cron`'s value is `cronexp` (its
  several fields are joined automatically), and `event`'s value is the
  event name.
- A leading `network-changed` is equivalent to the `network-changed`
  event of the `event` type.
- In modules, a legacy HTTP line's URL regex is case-insensitive; the
  configuration's own legacy lines match as written, case-sensitively.

## Parameters that are not read {#ignored}

The following have no effect when written, but do not reject the line:

| Case | Description |
|---|---|
| Unrecognized parameter names | Always ignored, such as `wake-system=1`, `img-url=…` |
| `enable` / `enabled` | Not read in the configuration's own lines; writing `false` does not disable the script either; module lines handle them separately |
| Parameters unrelated to the type | Such as `pattern` on a `cron` line or `cronexp` on an HTTP line; not read, and their values are not validated |
| `tag` on a named line | The name is what stands left of the equals sign |

The exception: `response-head` on an `http-request` line rejects that
line, as noted above.

## Running and failure {#execution}

- Scripts are compiled when the configuration is read. A script that does
  not compile is rejected at that point, and its line is skipped.
- HTTP types run only the first script whose URL and header conditions
  both match; scripts whose conditions do not hold yield to the next.
- When the body exceeds the script's limit, its encoding is unknown, in
  text mode the body is not UTF-8, or a gRPC body is in text mode, the
  script does not run and the body passes through as-is.
- When an HTTP script fails, times out, or never calls `$done`, the
  request or response stays as it was.
- When a `rule` script fails, the rule does not match; when a `dns`
  script fails, the domain is resolved as usual.
- When a task script fails, the error is recorded, and shown in the
  result on a manual run.
