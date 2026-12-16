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

Each line has the form in the example below, with parameters written as
`type=http-response`. The name may be omitted, in which case the script file name
is used as the name.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Parameter names are case-insensitive. A value may be wrapped in double
quotes, with `\"` inside for a quote; commas inside quotes, parentheses,
braces, and character classes do not separate parameters. When the same
parameter is written several times, the last one wins.

## <span class="concord-new-field">type</span> {#type}

`type` decides when the script runs, what it receives, and how it
answers. Unwritten or empty means `generic`, and values are
case-insensitive.

### <span class="concord-new-field">http-request</span> {#type-http-request}

Runs before the request is sent. The first script whose `pattern` and
header conditions both match runs; the rest do not.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

With `requires-body=true` it waits for the complete request body; with `false` it runs when the request headers arrive.

The `$done` result can change the URL, request headers, and (when read) the request body, and can also answer with a response directly or abort the request.

In the script, `$request` is that request.

### <span class="concord-new-field">http-response</span> {#type-http-response}

Runs after the response returns, before it reaches the client. The first
script whose `pattern` and header conditions both match runs.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

With `requires-body=true` it waits for the complete response body; with `false` it runs when the response headers arrive.

The `$done` result can change the status code, response headers, and (when read) the response body, and can also abort the response.

The script has both `$request` (the original request, without body) and `$response`.

### <span class="concord-new-field">rule</span> {#type-rule}

Runs when referenced by the rule `SCRIPT,pick,DIRECT`, answering
whether that rule matches.

`$request` is a connection information object; its fields are in the [runtime API](#request-response).

Answers with `$done({matched: true})` or `$done({matched: false})`.

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">dns</span> {#type-dns}

Runs when a `hosts` entry references the domain as `script:resolve`,
answering that domain's resolution.

`$domain` is the domain to resolve.

Answers with an object such as `$done({address: "1.2.3.4"})`; see the forms in the [runtime API](#done).

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">cron</span> {#type-cron}

Runs on schedule according to `cronexp`, in local time. If the device
slept through several times, it runs once on waking; if the previous run
has not finished yet, this run is skipped.

`$cronexp` is the line's cron expression as written.

The `$done` value is shown on a manual run.

### <span class="concord-new-field">event</span> {#type-event}

Runs when the event named by `event-name` occurs. `$event.name` is the
event name.

#### <span class="concord-new-field">network-changed</span> {#event-network-changed}

the network changed.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

#### <span class="concord-new-field">engine-started</span> {#event-engine-started}

the engine started.

```text
net = type=event,event-name=engine-started,script-path=net.js
```

#### <span class="concord-new-field">profile-reloaded</span> {#event-profile-reloaded}

the profile was reloaded.

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

### <span class="concord-new-field">generic</span> {#type-generic}

Runs when run manually by name. `cron` and `event` scripts can also
be run manually; on a manual run `$trigger` is `"button"`, and an
`event` script's `$event.name` is `"manually"`.

```text
clean = type=generic,script-path=clean.js
```

## <span class="concord-new-field">script-path</span> {#script-path}

The path of the script file that runs when the line runs, required,
relative to the resource directory (`mitm/resources/` under the home
directory). In module lines a remote URL may stand here; see
[modules](modules/index.md).

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

## <span class="concord-new-field">timeout</span> {#timeout}

The timeout of one run, in seconds, decimals allowed, a positive value,
default `5` seconds. Runs of every type are limited by this value.

#### <span class="concord-new-field">http-request</span> {#timeout-http-request}

HTTP types, `rule`, `dns`: at most `60` seconds; anything larger counts as `60` seconds.

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">http-response</span> {#timeout-http-response}

HTTP types, `rule`, `dns`: at most `60` seconds; anything larger counts as `60` seconds.

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">rule</span> {#timeout-rule}

HTTP types, `rule`, `dns`: at most `60` seconds; anything larger counts as `60` seconds.

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### <span class="concord-new-field">dns</span> {#timeout-dns}

HTTP types, `rule`, `dns`: at most `60` seconds; anything larger counts as `60` seconds.

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### <span class="concord-new-field">cron</span> {#timeout-cron}

`cron`, `event`, `generic`: at most `3600` seconds; anything larger counts as `3600` seconds.

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### <span class="concord-new-field">event</span> {#timeout-event}

`cron`, `event`, `generic`: at most `3600` seconds; anything larger counts as `3600` seconds.

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### <span class="concord-new-field">generic</span> {#timeout-generic}

`cron`, `event`, `generic`: at most `3600` seconds; anything larger counts as `3600` seconds.

```text
a = type=generic,timeout=3600,script-path=a.js
```

Waiting time before the run counts toward the timeout.

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

## <span class="concord-new-field">argument</span> {#argument}

A string argument passed to the script, read as `$argument`. A value
containing commas is wrapped in double quotes.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">argument-json</span> {#argument-json}

A JSON argument passed to the script, read as `$argument`, with the type
matching the JSON (object, array, number, boolean, string).

When both are written, `$argument` takes the `argument-json` value.
With `argument-json=null`, `$argument` does not appear.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

## <span class="concord-new-field">pattern</span> {#pattern}

The URL regex for HTTP scripts, required.

Searched against the whole URL; `^` and `$` are the regex's own anchors.

Case-sensitive; `(?i)` means case-insensitive matching. Legacy lines in modules are the exception; see [legacy lines](#legacy).

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

## <span class="concord-new-field">request-head</span> {#request-head}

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

## <span class="concord-new-field">response-head</span> {#response-head}

An optional condition regex on the response headers, for
`http-response`. The line runs when both `pattern` and it match.

The response header text looks like this: the status line (such as
`HTTP/1.1 200 OK`), then the headers one per line as `Name: value`, with
CRLF line endings and a final blank line.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

## <span class="concord-new-field">requires-body</span> {#requires-body}

The body-reading form for HTTP scripts, default `false`.

#### <span class="concord-new-field">true</span> {#requires-body-true}

`true`: runs after the body is read whole, with the body in `$request.body` or `$response.body`. When the body carries a `Content-Encoding`, the script reads the decoded body; when the script leaves the body unchanged, the original encoding is sent as it came.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

#### <span class="concord-new-field">false</span> {#requires-body-false}

`false`: runs as soon as the headers arrive, and `$request.body` and `$response.body` do not appear.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

`true/1/yes` and `false/0/no` may be written, case-insensitively, with
empty meaning `false`. `binary-body-mode` and `full-header-mode` are
the same. When the body is empty, the `body` property does not appear
even with `true` written.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

The form of `body` in HTTP scripts, default `false`. Together with
`requires-body=true`, `body` takes the form below.

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

`false`: `body` is a string.

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

`true`: `body` is an `ArrayBuffer`, read with `new Uint8Array($response.body)`; a returned body may likewise be an `ArrayBuffer` or a view of one.

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

In Quantumult X module lines, `body` is a string (bytes when not UTF-8),
beside a `bodyBytes` (`ArrayBuffer`).

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

The form of `headers` in HTTP scripts, default `false`.

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

`false`: `headers` is an object whose keys are header names in canonical form, repeated values joined with `, `; reading and writing by name is case-insensitive.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

`true`: `headers` is an array of `{field, value}` entries, sorted by name, each repeated value its own entry.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

Either way, the `headers` returned through `$done` may be an object or an
entry array. Response trailers, `trailers` (when the complete body was
read and they exist), take the same form.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

## <span class="concord-new-field">max-size</span> {#max-size}

The upper limit of the body the script can read, in bytes, with
`limits.max-body-size` as its default value. For HTTP types, and effective with
`requires-body=true`.

#### <span class="concord-new-field">0</span> {#max-size-0}

Unwritten or `0`: the limit is `limits.max-body-size`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

#### <span class="concord-new-field">max-size=1048576</span> {#max-size-positive}

A positive number: that value is the limit, but no more than `limits.body-buffer`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

#### <span class="concord-new-field">-1</span> {#max-size-minus-1}

`-1`: the full `limits.body-buffer`.

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

## <span class="concord-new-field">cronexp</span> {#cronexp}

The run-time expression for `cron` scripts, required. A value
containing spaces is wrapped in double quotes.

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0 0 9 * * *",script-path=daily.js
```

Five fields: minute hour day month weekday. With six fields, the first is seconds.

```text
daily = type=cron,cronexp="0,30 9-17 * * mon-fri",script-path=daily.js
daily = type=cron,cronexp="*/15 * * * *",script-path=daily.js
daily = type=cron,cronexp="0 9 ? * mon",script-path=daily.js
```

Each field may be `*`, `?`, a single value, a comma list, an `a-b` range, and a `/step`.

```text
daily = type=cron,cronexp="0 9 * jan mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 0",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 7",script-path=daily.js
```

Months may be `jan` to `dec`, weekdays `sun` to `sat`; weekday `0` and `7` are both Sunday.

```text
daily = type=cron,cronexp="0 9 1 * mon",script-path=daily.js
```

When both day and weekday are restricted, either one matching fires.

Run times follow the device's local time.

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

## <span class="concord-new-field">event-name</span> {#event-name}

The event name at which an `event` script runs, required. Its values are
`network-changed`, `engine-started`, and `profile-reloaded`.

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">tag</span> {#tag}

The name of a legacy line. Unwritten, the name is the script file name
or the value after the type, as below. A named line's (`name = …`)
name is the text left of the equals sign. A legacy line without `tag`
takes the script file name as its name for the HTTP, `cron`, and `event`
types; for `generic`, `rule`, and `dns` it takes the value after the
type, or the file name when there is no value either.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

## <span class="concord-new-field">Runtime API</span> {#runtime}

A global variable set in one run does not appear in the next run.
`$done(...)` gives the result and ends the run. A script may write
`return` at its top level.

### <span class="concord-new-field">$request and $response</span> {#request-response}

#### <span class="concord-new-field">$request</span> {#request-object}

The `$request` of an HTTP script.

##### <span class="concord-new-field">url</span> {#request-url}

The complete URL

```javascript
$request.url
```

##### <span class="concord-new-field">method</span> {#request-method}

The request method

```javascript
$request.method
```

##### <span class="concord-new-field">headers</span> {#request-headers}

Request headers, in the `full-header-mode` form

```javascript
$request.headers
```

##### <span class="concord-new-field">id</span> {#request-id}

The identifier of this request

```javascript
$request.id
```

##### <span class="concord-new-field">scheme</span> {#request-scheme}

The scheme.

```javascript
$request.scheme
```

##### <span class="concord-new-field">path</span> {#request-path}

The path with query string.

```javascript
$request.path
```

##### <span class="concord-new-field">body</span> {#request-body}

The request body, appearing only for `http-request` with `requires-body=true` and a non-empty body

```javascript
$request.body
```

#### <span class="concord-new-field">$response</span> {#response-object}

The `$response` of an `http-response` script.

##### <span class="concord-new-field">status</span> {#response-status}

The status code.

```javascript
$response.status
```

##### <span class="concord-new-field">statusCode</span> {#response-statuscode}

The status code, the same as `status`.

```javascript
$response.statusCode
```

##### <span class="concord-new-field">headers</span> {#response-headers}

Response headers, in the `full-header-mode` form

```javascript
$response.headers
```

##### <span class="concord-new-field">body</span> {#response-body}

The response body, appearing only with `requires-body=true` and a non-empty body

```javascript
$response.body
```

##### <span class="concord-new-field">trailers</span> {#response-trailers}

Response trailers, appearing only when the complete body was read and they exist

```javascript
$response.trailers
```

#### <span class="concord-new-field">$request</span> {#rule-request}

A `rule` script's `$request` is connection information. Unavailable items are `null`.

##### <span class="concord-new-field">hostname</span> {#rule-hostname}

A connection-information field; `null` when unavailable.

```javascript
$request.hostname
```

##### <span class="concord-new-field">destPort</span> {#rule-destport}

A connection-information field; `null` when unavailable.

```javascript
$request.destPort
```

##### <span class="concord-new-field">protocol</span> {#rule-protocol}

A connection-information field; `null` when unavailable.

```javascript
$request.protocol
```

##### <span class="concord-new-field">sourceIP</span> {#rule-sourceip}

A connection-information field; `null` when unavailable.

```javascript
$request.sourceIP
```

##### <span class="concord-new-field">sourcePort</span> {#rule-sourceport}

A connection-information field; `null` when unavailable.

```javascript
$request.sourcePort
```

##### <span class="concord-new-field">listenPort</span> {#rule-listenport}

A connection-information field; `null` when unavailable.

```javascript
$request.listenPort
```

##### <span class="concord-new-field">processPath</span> {#rule-processpath}

A connection-information field; `null` when unavailable.

```javascript
$request.processPath
```

##### <span class="concord-new-field">userAgent</span> {#rule-useragent}

A connection-information field; `null` when unavailable.

```javascript
$request.userAgent
```

##### <span class="concord-new-field">url</span> {#rule-url}

A connection-information field; `null` when unavailable.

```javascript
$request.url
```

##### <span class="concord-new-field">dnsResult</span> {#rule-dnsresult}

A connection-information field; `null` when unavailable.

```javascript
$request.dnsResult
```

##### <span class="concord-new-field">v4Addresses</span> {#rule-v4addresses}

A connection-information field; `null` when unavailable.

```javascript
$request.dnsResult.v4Addresses
```

##### <span class="concord-new-field">v6Addresses</span> {#rule-v6addresses}

A connection-information field; `null` when unavailable.

```javascript
$request.dnsResult.v6Addresses
```

### <span class="concord-new-field">$done</span> {#done}

`$done(value)` ends the run and gives the result, in the form for its type. The result is the first call.

A body may be a string, an `ArrayBuffer` or a view of one, or an
object; an object stands as a JSON body.

Non-HTTP types answer with any JSON value:

Present in scripts of every type:

Present in addition, by type: `$request`, `$response`, `$cronexp`,
`$event`, `$trigger` (manual runs only), `$domain` (`dns` only).

#### <span class="concord-new-field">http-request</span> {#done-http-request}

##### <span class="concord-new-field">$done({})</span> {#done-request-empty}

No change; the request is sent as usual

```javascript
$done({})
```

##### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

Changes the URL, request headers, and request body; `path` may replace `url` to change only the path

```javascript
$done({url, headers, body})
```

##### <span class="concord-new-field">$done("body")</span> {#done-request-body}

Changes only the request body

```javascript
$done("body")
```

##### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

Answers with this response without sending the request; `status` and the rest may also stand directly at the top level

```javascript
$done({response: {status, headers, body}})
```

##### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

Aborts the request

```javascript
$done({abort: true})
```

#### <span class="concord-new-field">http-response</span> {#done-http-response}

##### <span class="concord-new-field">$done({})</span> {#done-response-empty}

No change; the response reaches the client as usual

```javascript
$done({})
```

##### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

Changes the status code, response headers, response body, and trailers; `status` may also be a string such as `"HTTP/1.1 404 Not Found"`

```javascript
$done({status, headers, body, trailers})
```

##### <span class="concord-new-field">$done("body")</span> {#done-response-body}

Changes only the response body

```javascript
$done("body")
```

##### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

Aborts the response

```javascript
$done({abort: true})
```

#### <span class="concord-new-field">rule</span> {#done-rule}

`{matched: true/false}`

```javascript
$done({matched: true})
```

#### <span class="concord-new-field">dns</span> {#done-dns}

`{address}` or `{addresses: [...]}`, optionally with `ttl` (seconds); or `{server}` or `{servers: [...]}` naming DNS servers (IP or IP:port, port defaulting to 53)

```javascript
$done({address: "1.2.3.4"})
```

#### <span class="concord-new-field">cron</span> {#done-cron}

Any value, shown on a manual run

```javascript
$done("ok")
```

#### <span class="concord-new-field">event</span> {#done-event}

Any value, shown on a manual run

```javascript
$done("ok")
```

#### <span class="concord-new-field">generic</span> {#done-generic}

Any value, shown on a manual run

```javascript
$done("ok")
```

### <span class="concord-new-field">$script</span> {#runtime-script}

`{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` is the start moment in Unix seconds

```javascript
$script.name
```

### <span class="concord-new-field">$environment</span> {#environment}

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

```javascript
$environment.system
```

### <span class="concord-new-field">$argument</span> {#runtime-argument}

The line's `argument` or `argument-json` value; absent with `argument-json=null`

```javascript
$argument
```

### <span class="concord-new-field">console</span> {#console}

`log/info/debug/warn/error`; manual runs keep at most 200 lines

```javascript
console.log($script.name)
```

### <span class="concord-new-field">setTimeout</span> {#settimeout}

Timer callbacks

```javascript
setTimeout(() => {}, 1000)
```

### <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

Timer callbacks

```javascript
clearTimeout(timer)
```

### <span class="concord-new-field">$persistentStore</span> {#persistentstore}

Persistent key-values.

```javascript
$persistentStore.read("key")
```

`$persistentStore.read(key)` reads a string, returning `null` when
absent; `$persistentStore.write(value, key)` writes a string, deleting
when `value` is `null`. Without a `key`, the script name is the key. The
total limit is 8 MiB, the single-value limit 4 MiB.

### <span class="concord-new-field">$notification.post</span> {#notification-post}

Posts a notification.

```javascript
$notification.post("title", "subtitle", "body")
```

`$notification.post(title, subtitle, body, options)` posts a
notification; `options` may be a URL string, or an object holding `url`,
`open-url`, or `openUrl`.

### <span class="concord-new-field">$httpClient</span> {#apis}

HTTP requests of the script's own.

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`:
`options` is a URL string, or
`{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`.
An object `body` is sent in JSON form. The callback is
`callback(error, response, body)`, with `response` holding `status`,
`statusCode`, and `headers`; with `'binary-mode'` true, `body` is a
`Uint8Array`, otherwise a string. At most 20 redirects are followed;
`timeout` defaults to 5 seconds, counted in seconds below 300 and in
milliseconds at 300 and above.

### <span class="concord-new-field">$utils.ungzip</span> {#utils-ungzip}

Decompresses gzip bytes

```javascript
$utils.ungzip(data)
```

### <span class="concord-new-field">URL</span> {#url-object}

URL parsing and query parameters

```javascript
new URL("https://api.example.com/")
```

### <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

URL parsing and query parameters

```javascript
new URLSearchParams("a=1")
```

### <span class="concord-new-field">TextEncoder</span> {#textencoder}

UTF-8 encoding and decoding

```javascript
new TextEncoder()
```

### <span class="concord-new-field">TextDecoder</span> {#textdecoder}

UTF-8 encoding and decoding

```javascript
new TextDecoder()
```

### <span class="concord-new-field">btoa</span> {#btoa}

Base64 encoding and decoding

```javascript
btoa("text")
```

### <span class="concord-new-field">atob</span> {#atob}

Base64 encoding and decoding

```javascript
atob("dGV4dA==")
```

### <span class="concord-new-field">Quantumult X compatibility objects</span> {#quantumult}

When a script contains `$task.fetch`, `$prefs.`, or `$notify(`, and
none of `$httpClient`, `$persistentStore`, or `$notification`, the
script also has the Quantumult X forms:

#### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

`$task.fetch(request)`: returns a Promise; the result holds `statusCode`, `headers`, `body`, and `bodyBytes`; `opts.redirection` and `opts['skip-cert-verify']` take effect.

```javascript
$task.fetch("https://api.example.com/")
```

#### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

`$prefs.valueForKey / setValueForKey / removeValueForKey`: as `$persistentStore`, returning `undefined` when absent.

```javascript
$prefs.valueForKey("key")
```

#### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

`$prefs.valueForKey / setValueForKey / removeValueForKey`: as `$persistentStore`, returning `undefined` when absent.

```javascript
$prefs.setValueForKey("key")
```

#### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

`$prefs.valueForKey / setValueForKey / removeValueForKey`: as `$persistentStore`, returning `undefined` when absent.

```javascript
$prefs.removeValueForKey("key")
```

#### <span class="concord-new-field">$notify</span> {#notify}

`$notify(title, subtitle, message, options)`: as `$notification.post`.

```javascript
$notify("title", "subtitle", "message")
```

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
