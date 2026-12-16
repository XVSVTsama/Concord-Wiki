---
description: "Concord MITM scripts: script line parameters, the http-request/http-response/rule/dns/cron/event types, and legacy lines."
---

# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

Scripts handle requests and responses.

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

## <span class="concord-new-field">Body and result</span> {#body-and-result}

### <span class="concord-new-field">requires-body=true</span> {#intro-requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

The script runs after the complete response body has arrived.

### <span class="concord-new-field">requires-body=false</span> {#intro-requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

The script runs when the response headers arrive. `$response.body` does not appear.

### <span class="concord-new-field">$done</span> {#intro-done}

```javascript
$done({})
```

`$done(...)` gives the result of the run. `$done({})` means no change, and the response reaches the client.

## <span class="concord-new-field">Script line form</span> {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### <span class="concord-new-field">Name omitted</span> {#script-line-name-omitted}

The name may be omitted. The script file name is then used as the name.

### <span class="concord-new-field">Parameter name case</span> {#script-line-parameter-case}

Parameter names are case-insensitive.

### <span class="concord-new-field">Quotes</span> {#script-line-quotes}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### <span class="concord-new-field">Comma separation</span> {#script-line-commas}

```text
clean = type=http-response,pattern=^https://api\.example\.com/.{1,2},script-path=clean.js
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### <span class="concord-new-field">Same parameter several times</span> {#script-line-duplicate-parameters}

When the same parameter is written several times, the last one wins.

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

`$request` is a connection information object; its fields are in the [runtime API](runtime.md#request-response).

Answers with `$done({matched: true})` or `$done({matched: false})`.

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">dns</span> {#type-dns}

Runs when a `hosts` entry references the domain as `script:resolve`,
answering that domain's resolution.

`$domain` is the domain to resolve.

Answers with an object such as `$done({address: "1.2.3.4"})`; see the forms in the [runtime API](runtime.md#done).

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">cron</span> {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Runs on a schedule in local time according to `cronexp`.

#### <span class="concord-new-field">Times missed while asleep</span> {#type-cron-sleep}

When the device sleeps through several times, only one catch-up run happens on waking.

#### <span class="concord-new-field">Previous run unfinished</span> {#type-cron-overlap}

When the previous run has not finished, this run is skipped.

#### <span class="concord-new-field">$cronexp</span> {#type-cron-cronexp}

`$cronexp` is the original cron expression text of the line.

#### <span class="concord-new-field">$done</span> {#type-cron-done}

The `$done` value is shown on manual runs.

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

```text
clean = type=generic,script-path=clean.js
```

Runs when run manually by name. `cron` and `event` scripts can also be run manually.

#### <span class="concord-new-field">$trigger</span> {#type-generic-trigger}

On manual runs, `$trigger` is `"button"`.

#### <span class="concord-new-field">$event.name</span> {#type-generic-event-name}

On manual runs of `event` scripts, `$event.name` is `"manually"`.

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

A string argument passed to the script, read as `$argument`.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">argument-json</span> {#argument-json}

A JSON parameter passed to the script, read as `$argument`.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

### <span class="concord-new-field">Type</span> {#argument-json-types}

The type of `$argument` matches the JSON:

- object
- array
- number
- boolean
- string

### <span class="concord-new-field">Written together with argument</span> {#argument-json-with-argument}

When written together with `argument`, `$argument` takes the `argument-json` value.

### <span class="concord-new-field">argument-json=null</span> {#argument-json-null}

With `argument-json=null`, `$argument` does not appear.

## <span class="concord-new-field">pattern</span> {#pattern}

The URL pattern of HTTP scripts, required.

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

### <span class="concord-new-field">Search matching</span> {#pattern-search}

It search-matches the complete URL. `^` and `$` are the pattern's own anchors.

### <span class="concord-new-field">Case</span> {#pattern-case}

Matching is case-sensitive. `(?i)` makes it case-insensitive.

### <span class="concord-new-field">Legacy lines</span> {#pattern-legacy}

Legacy lines in modules are the exception; see [Legacy lines](#legacy).

## <span class="concord-new-field">request-head</span> {#request-head}

A condition pattern for the request head, optional.

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

### <span class="concord-new-field">Match condition</span> {#request-head-match}

The line runs when both `pattern` and it match. It matches the request head text.

### <span class="concord-new-field">No match</span> {#request-head-no-match}

When it does not match, the next script continues matching.

### <span class="concord-new-field">Both HTTP types</span> {#request-head-http-types}

Both HTTP types may write it. In `http-response` it matches the original request's head.

### <span class="concord-new-field">Request head text</span> {#request-head-text}

```text
POST /api/list HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

CRLF line endings, and a final blank line.

## <span class="concord-new-field">response-head</span> {#response-head}

A condition pattern for the response head, optional, used by `http-response`.

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

### <span class="concord-new-field">Match condition</span> {#response-head-match}

The line runs when both `pattern` and it match.

### <span class="concord-new-field">Response head text</span> {#response-head-text}

```text
HTTP/1.1 200 OK
Content-Type: application/json

```

CRLF line endings, and a final blank line.

## <span class="concord-new-field">requires-body</span> {#requires-body}

How HTTP scripts read the body, default `false`.

#### <span class="concord-new-field">true</span> {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Runs after the body has been read completely. The body is in `$request.body` or `$response.body`.

##### <span class="concord-new-field">Content-Encoding</span> {#requires-body-encoding}

When the body carries `Content-Encoding`, the script reads the decoded body. When the script does not change the body, the original encoding is sent as-is.

#### <span class="concord-new-field">false</span> {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Runs as soon as the head arrives. `$request.body` and `$response.body` do not appear.

### <span class="concord-new-field">Value spellings</span> {#requires-body-spellings}

- `true`, `1`, `yes`
- `false`, `0`, `no`

The spellings above are case-insensitive, and an empty value is `false`. `binary-body-mode` and `full-header-mode` work the same way.

### <span class="concord-new-field">Empty body</span> {#requires-body-empty}

When the body is empty, the `body` property does not appear even with `true`.

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

The form of `body` in HTTP scripts, default `false`. Used together with `requires-body=true`, `body` takes the forms below.

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` is a string.

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` is an `ArrayBuffer`, read with `new Uint8Array($response.body)`. A returned body may also be an `ArrayBuffer` or a view of one.

### <span class="concord-new-field">Quantumult X module lines</span> {#binary-body-mode-quantumult-x}

In Quantumult X module lines, `body` is a string, or bytes when not UTF-8. There is also `bodyBytes` (an `ArrayBuffer`).

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

The form of `headers` in HTTP scripts, default `false`.

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` is an object keyed by canonical header names, with repeated values joined by `, `. Reading and writing by name is case-insensitive.

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` is an array of `{field, value}` entries sorted by name. Repeated values each take one entry.

### <span class="concord-new-field">headers returned by $done</span> {#full-header-mode-done}

In both forms, `headers` returned by `$done` may be written as an object or an entry array.

### <span class="concord-new-field">trailers</span> {#full-header-mode-trailers}

Response `trailers` take the same form. They appear when the complete body was read and they exist.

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

The run-time expression for `cron` scripts, required.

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

- `*`
- `?`
- a single value
- a comma list
- an `a-b` range
- a `/step`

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

The event name an `event` script runs on, required.

- `network-changed`
- `engine-started`
- `profile-reloaded`

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">tag</span> {#tag}

The name of a legacy line.

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

### <span class="concord-new-field">Named lines</span> {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### <span class="concord-new-field">Legacy line without tag</span> {#tag-legacy-omitted}

When omitted, the name is the script file name or the value after the type, as below.

#### <span class="concord-new-field">http-request</span> {#tag-legacy-http-request}

HTTP types use the script file name as the name.

#### <span class="concord-new-field">http-response</span> {#tag-legacy-http-response}

HTTP types use the script file name as the name.

#### <span class="concord-new-field">cron</span> {#tag-legacy-cron}

The `cron` type uses the script file name as the name.

#### <span class="concord-new-field">event</span> {#tag-legacy-event}

The `event` type uses the script file name as the name.

#### <span class="concord-new-field">generic</span> {#tag-legacy-generic}

The `generic` type uses the value after the type as the name. With no value either, the file name is used.

#### <span class="concord-new-field">rule</span> {#tag-legacy-rule}

The `rule` type uses the value after the type as the name. With no value either, the file name is used.

#### <span class="concord-new-field">dns</span> {#tag-legacy-dns}

The `dns` type uses the value after the type as the name. With no value either, the file name is used.

## <span class="concord-new-field">Legacy lines</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

`tag` gives the name, and the parameters are the same as in named lines.

### <span class="concord-new-field">HTTP type value</span> {#legacy-http-value}

The HTTP types' value is `pattern`.

### <span class="concord-new-field">cron value</span> {#legacy-cron-value}

The several fields of a `cron` value together form `cronexp`.

### <span class="concord-new-field">event value</span> {#legacy-event-value}

The `event` value is the event name.

### <span class="concord-new-field">network-changed</span> {#legacy-network-changed}

```text
network-changed script-path=net.js,tag=net
```

`network-changed` at the start of a line equals the `network-changed` event of the `event` type.

### <span class="concord-new-field">URL pattern case</span> {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

In legacy HTTP lines in modules, the URL pattern is case-insensitive. In the configuration's own legacy lines, the URL pattern is case-sensitive.
