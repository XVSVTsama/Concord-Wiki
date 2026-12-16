---
description: "Concord MITM scripts: script line parameters, the http-request/http-response/rule/dns/cron/event types, and the runtime API."
---

# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

Each line of the `mitm.script` list names a script and the conditions
under which it runs. Scripts handle requests and responses.

The script in the example reads a JSON response, deletes its `ads`
field, and gives the changed body through `$done`:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

`clean.js` sits in the resource directory (`mitm/resources/` under the
home directory):

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

With the HTTPS host name in the [`hostname`](index.md#hostname) list and the device trusting the CA, a script reads the decrypted content.

With `requires-body=true`, the script runs after the complete response body has arrived; with `requires-body=false`, it runs when the response headers arrive, and `$response.body` does not appear.

`$done(...)` gives the result of the run; `$done({})` means no change, and the response reaches the client.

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

## <span class="concord-new-field">Script type (type)</span> {#type}

`type` decides when the script runs, what it receives, and how it
answers. Unwritten or empty means `generic`, and values are
case-insensitive.

### <span class="concord-new-field">Request script (http-request)</span> {#type-http-request}

Runs before the request is sent. The first script whose `pattern` and
header conditions both match runs; the rest do not.

With `requires-body=true` it waits for the complete request body; with `false` it runs when the request headers arrive.

The `$done` result can change the URL, request headers, and (when read) the request body, and can also answer with a response directly or abort the request.

In the script, `$request` is that request.

### <span class="concord-new-field">Response script (http-response)</span> {#type-http-response}

Runs after the response returns, before it reaches the client. The first
script whose `pattern` and header conditions both match runs.

With `requires-body=true` it waits for the complete response body; with `false` it runs when the response headers arrive.

The `$done` result can change the status code, response headers, and (when read) the response body, and can also abort the response.

The script has both `$request` (the original request, without body) and `$response`.

### <span class="concord-new-field">Rule script (rule)</span> {#type-rule}

Runs when referenced by the rule `SCRIPT,<name>,<policy>`, answering
whether that rule matches.

`$request` is a connection information object; its fields are in the [runtime API](#request-response).

Answers with `$done({matched: true})` or `$done({matched: false})`.

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">DNS script (dns)</span> {#type-dns}

Runs when a `hosts` entry references the domain as `script:<name>`,
answering that domain's resolution.

`$domain` is the domain to resolve.

Answers with an object such as `$done({address: "1.2.3.4"})`; see the forms in the [runtime API](#done).

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">Scheduled script (cron)</span> {#type-cron}

Runs on schedule according to `cronexp`, in local time. If the device
slept through several times, it runs once on waking; if the previous run
has not finished yet, this run is skipped.

`$cronexp` is the line's cron expression as written.

The `$done` value is shown on a manual run.

### <span class="concord-new-field">Event script (event)</span> {#type-event}

Runs when the event named by `event-name` occurs. `$event.name` is the
event name.

- `network-changed`: the network changed.
- `engine-started`: the engine started.
- `profile-reloaded`: the profile was reloaded.

### <span class="concord-new-field">Manually run script (generic)</span> {#type-generic}

Runs when run manually by name. `cron` and `event` scripts can also
be run manually; on a manual run `$trigger` is `"button"`, and an
`event` script's `$event.name` is `"manually"`.

## <span class="concord-new-field">Script path (script-path)</span> {#script-path}

The path of the script file that runs when the line runs, required,
relative to the resource directory (`mitm/resources/` under the home
directory). In module lines a remote URL may stand here; see
[modules](modules/index.md).

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

## <span class="concord-new-field">Timeout (timeout)</span> {#timeout}

The timeout of one run, in seconds, decimals allowed, a positive value,
default `5` seconds. Runs of every type are limited by this value.

HTTP types, `rule`, `dns`: at most `60` seconds; anything larger counts as `60` seconds.

`cron`, `event`, `generic`: at most `3600` seconds; anything larger counts as `3600` seconds.

Waiting time before the run counts toward the timeout.

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

## <span class="concord-new-field">String argument (argument)</span> {#argument}

A string argument passed to the script, read as `$argument`. A value
containing commas is wrapped in double quotes.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">JSON argument (argument-json)</span> {#argument-json}

A JSON argument passed to the script, read as `$argument`, with the type
matching the JSON (object, array, number, boolean, string).

When both are written, `$argument` takes the `argument-json` value.
With `argument-json=null`, `$argument` does not appear.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

## <span class="concord-new-field">URL matching pattern (pattern)</span> {#pattern}

The URL regex for HTTP scripts, required.

Searched against the whole URL; `^` and `$` are the regex's own anchors.

Case-sensitive; `(?i)` means case-insensitive matching. Legacy lines in modules are the exception; see [legacy lines](#legacy).

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

## <span class="concord-new-field">Request header condition (request-head)</span> {#request-head}

An optional condition regex on the request headers. The line runs
when both `pattern` and it match, it matching the request header text;
when it does not match, the next script continues matching. Both HTTP
types may write it; in `http-response` it matches the original
request's headers.

The request header text looks like this: the request line, a `Host:`
line, then the remaining headers one per line as `Name: value`, with CRLF
line endings and a final blank line.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

## <span class="concord-new-field">Response header condition (response-head)</span> {#response-head}

An optional condition regex on the response headers, for
`http-response`. The line runs when both `pattern` and it match.

The response header text looks like this: the status line (such as
`HTTP/1.1 200 OK`), then the headers one per line as `Name: value`, with
CRLF line endings and a final blank line.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

## <span class="concord-new-field">Read the body (requires-body)</span> {#requires-body}

The body-reading form for HTTP scripts, default `false`.

***`true`*** runs after the body is read whole, with the body in `$request.body` or `$response.body`. When the body carries a `Content-Encoding`, the script reads the decoded body; when the script leaves the body unchanged, the original encoding is sent as it came.

***`false`*** runs as soon as the headers arrive, and `$request.body` and `$response.body` do not appear.

`true/1/yes` and `false/0/no` may be written, case-insensitively, with
empty meaning `false`. `binary-body-mode` and `full-header-mode` are
the same. When the body is empty, the `body` property does not appear
even with `true` written.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## <span class="concord-new-field">Binary body mode (binary-body-mode)</span> {#binary-body-mode}

The form of `body` in HTTP scripts, default `false`. Together with
`requires-body=true`, `body` takes the form below.

***`false`*** `body` is a string.

***`true`*** `body` is an `ArrayBuffer`, read with `new Uint8Array($response.body)`; a returned body may likewise be an `ArrayBuffer` or a view of one.

In Quantumult X module lines, `body` is a string (bytes when not UTF-8),
beside a `bodyBytes` (`ArrayBuffer`).

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

## <span class="concord-new-field">Full header mode (full-header-mode)</span> {#full-header-mode}

The form of `headers` in HTTP scripts, default `false`.

***`false`*** `headers` is an object whose keys are header names in canonical form, repeated values joined with `, `; reading and writing by name is case-insensitive.

***`true`*** `headers` is an array of `{field, value}` entries, sorted by name, each repeated value its own entry.

Either way, the `headers` returned through `$done` may be an object or an
entry array. Response trailers, `trailers` (when the complete body was
read and they exist), take the same form.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

## <span class="concord-new-field">Maximum body size (max-size)</span> {#max-size}

The upper limit of the body the script can read, in bytes, with
`limits.max-body-size` as its default value. For HTTP types, and effective with
`requires-body=true`.

Unwritten or `0`: the limit is `limits.max-body-size`.

A positive number: that value is the limit, but no more than `limits.body-buffer`.

Written as `-1`: the full `limits.body-buffer`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

## <span class="concord-new-field">Cron expression (cronexp)</span> {#cronexp}

The run-time expression for `cron` scripts, required. A value
containing spaces is wrapped in double quotes.

Five fields: minute hour day month weekday. With six fields, the first is seconds.

Each field may be `*`, `?`, a single value, a comma list, an `a-b` range, and a `/step`.

Months may be `jan` to `dec`, weekdays `sun` to `sat`; weekday `0` and `7` are both Sunday.

When both day and weekday are restricted, either one matching fires.

Run times follow the device's local time.

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

## <span class="concord-new-field">Event name (event-name)</span> {#event-name}

The event name at which an `event` script runs, required. Its values are
`network-changed`, `engine-started`, and `profile-reloaded`.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">Legacy line name (tag)</span> {#tag}

The name of a legacy line. Unwritten, the name is the script file name
or the value after the type, as below. A named line's (`name = …`)
name is the text left of the equals sign. A legacy line without `tag`
takes the script file name as its name for the HTTP, `cron`, and `event`
types; for `generic`, `rule`, and `dns` it takes the value after the
type, or the file name when there is no value either.

## <span class="concord-new-field">Runtime API</span> {#runtime}

A global variable set in one run does not appear in the next run.
`$done(...)` gives the result and ends the run. A script may write
`return` at its top level.

### <span class="concord-new-field">Request and response objects ($request, $response)</span> {#request-response}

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

### <span class="concord-new-field">Completion callback ($done)</span> {#done}

`http-request` answers with an object; whatever is not given stays as it
was:

***`$done({})`*** No change; the request is sent as usual.

***`$done({url, headers, body})`*** Changes the URL, request headers, and request body; `path` may replace `url` to change only the path.

***`$done("body")`*** Changes only the request body.

***`$done({response: {status, headers, body}})`*** Answers with this response without sending the request; `status` and the rest may also stand directly at the top level.

***`$done({abort: true})`*** Aborts the request.

`http-response` answers with an object; whatever is not given stays as it
was:

***`$done({})`*** No change; the response reaches the client as usual.

***`$done({status, headers, body, trailers})`*** Changes the status code, response headers, response body, and trailers; `status` may also be a string such as `"HTTP/1.1 404 Not Found"`.

***`$done("body")`*** Changes only the response body.

***`$done({abort: true})`*** Aborts the response.

A body may be a string, an `ArrayBuffer` or a view of one, or an
object; an object stands as a JSON body.

Non-HTTP types answer with any JSON value:

***`rule`*** `{matched: true/false}`.

***`dns`*** `{address}` or `{addresses: [...]}`, optionally with `ttl` (seconds); or `{server}` or `{servers: [...]}` naming DNS servers (IP or IP:port, port defaulting to 53).

***`cron` / `event` / `generic`*** Any value, shown on a manual run.

Present in scripts of every type:

| Object | Description |
|---|---|
| `$done(value)` | Ends the run and gives the result, in the form for its type, above. The result is the first call |
| `$script` | `{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` is the start moment in Unix seconds |
| `$environment` | `{system, 'surge-version', 'surge-build', language, 'device-model'}` |
| `$argument` | The line's `argument` or `argument-json` value; absent with `argument-json=null` |
| `console` | `log/info/debug/warn/error`; manual runs keep at most 200 lines |
| `setTimeout` / `clearTimeout` | Timer callbacks |
| `$persistentStore` | Persistent key-values, below |
| `$notification.post` | Posts a notification, below |
| `$httpClient` | HTTP requests of the script's own, below |
| `$utils.ungzip(data)` | Decompresses gzip bytes |
| `URL` / `URLSearchParams` | URL parsing and query parameters |
| `TextEncoder` / `TextDecoder` | UTF-8 encoding and decoding |
| `btoa` / `atob` | Base64 encoding and decoding |

Present in addition, by type: `$request`, `$response`, `$cronexp`,
`$event`, `$trigger` (manual runs only), `$domain` (`dns` only).

### <span class="concord-new-field">HTTP client, persistent store and notifications ($httpClient, $persistentStore, $notification)</span> {#apis}

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`:
`options` is a URL string, or
`{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`.
An object `body` is sent in JSON form. The callback is
`callback(error, response, body)`, with `response` holding `status`,
`statusCode`, and `headers`; with `'binary-mode'` true, `body` is a
`Uint8Array`, otherwise a string. At most 20 redirects are followed;
`timeout` defaults to 5 seconds, counted in seconds below 300 and in
milliseconds at 300 and above.

`$persistentStore.read(key)` reads a string, returning `null` when
absent; `$persistentStore.write(value, key)` writes a string, deleting
when `value` is `null`. Without a `key`, the script name is the key. The
total limit is 8 MiB, the single-value limit 4 MiB.

`$notification.post(title, subtitle, body, options)` posts a
notification; `options` may be a URL string, or an object holding `url`,
`open-url`, or `openUrl`.

### <span class="concord-new-field">Quantumult X compatibility objects</span> {#quantumult}

When a script contains `$task.fetch`, `$prefs.`, or `$notify(`, and
none of `$httpClient`, `$persistentStore`, or `$notification`, the
script also has the Quantumult X forms:

***`$task.fetch(request)`*** returns a Promise; the result holds `statusCode`, `headers`, `body`, and `bodyBytes`; `opts.redirection` and `opts['skip-cert-verify']` take effect.

***`$prefs.valueForKey / setValueForKey / removeValueForKey`*** as `$persistentStore`, returning `undefined` when absent.

***`$notify(title, subtitle, message, options)`*** as `$notification.post`.

## <span class="concord-new-field">Legacy lines</span> {#legacy}

A Loon legacy line has this form: the type at the start of the line,
then that type's value, then comma-separated parameters, with `tag`
giving the name. The parameters are the same as in named lines.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

The HTTP types' value is `pattern`, `cron`'s several fields together form `cronexp`, and `event`'s value is the event name.

A leading `network-changed` is equivalent to the `network-changed` event of the `event` type.

In modules, a legacy HTTP line's URL regex is case-insensitive; the configuration's own legacy lines, the URL regex is case-sensitive.
