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

Each line has the form in the example above, with parameters written as `type=http-response`.

### <span class="concord-new-field">Name omitted</span> {#script-line-name-omitted}

The name may be omitted. The script file name is then used as the name.

### <span class="concord-new-field">Parameter name case</span> {#script-line-parameter-case}

Parameter names are case-insensitive.

### <span class="concord-new-field">Quotes</span> {#script-line-quotes}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Values may be enclosed in double quotes. Inside quotes, `\"` stands for one quote.

### <span class="concord-new-field">Comma separation</span> {#script-line-commas}

Commas inside quotes, parentheses, braces, and character classes do not separate parameters.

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

A string argument passed to the script, read as `$argument`. A value
containing commas is wrapped in double quotes.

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

The request head text has the form above: the request line, the `Host:` line, the remaining headers one `Name: value` per line, CRLF line endings, and a final blank line.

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

The response head text has the form above: the status line, headers one `Name: value` per line, CRLF line endings, and a final blank line.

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

Each field may be:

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

The name of a named line (`name = …`) is the text left of the equals sign.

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

## <span class="concord-new-field">Runtime API</span> {#runtime}

### <span class="concord-new-field">Global variables</span> {#runtime-globals}

Global variables set in one run do not appear in the next run.

### <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` gives the result and ends the run.

### <span class="concord-new-field">return</span> {#runtime-return}

`return` may be written at the top level of a script.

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

`$done(value)` ends the run and gives the result, in a form depending on the type. The first call's result is taken.

#### <span class="concord-new-field">Body forms</span> {#done-body-forms}

- a string
- an `ArrayBuffer` or a view of one
- an object, as a JSON body

#### <span class="concord-new-field">Non-HTTP types</span> {#done-non-http}

Non-HTTP types answer with any JSON value.

#### <span class="concord-new-field">Objects in all types</span> {#done-common-objects}

All script types have these objects:

- `$script`
- `$environment`
- `$argument`
- `console`
- `setTimeout`, `clearTimeout`
- `$persistentStore`
- `$notification.post`
- `$httpClient`
- `$utils.ungzip`
- `URL`, `URLSearchParams`
- `TextEncoder`, `TextDecoder`
- `btoa`, `atob`

#### <span class="concord-new-field">Objects by type</span> {#done-type-objects}

- `$request`
- `$response`
- `$cronexp`
- `$event`
- `$trigger`, manual runs only
- `$domain`, `dns` only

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

```javascript
$done({address: "1.2.3.4"})
```

##### <span class="concord-new-field">address</span> {#done-dns-address}

`{address}` gives one address.

##### <span class="concord-new-field">addresses</span> {#done-dns-addresses}

`{addresses: [...]}` gives several addresses.

##### <span class="concord-new-field">ttl</span> {#done-dns-ttl}

A `ttl` may be included, in seconds.

##### <span class="concord-new-field">server</span> {#done-dns-server}

`{server}` names a DNS server, as an IP or IP:port. The port defaults to 53.

##### <span class="concord-new-field">servers</span> {#done-dns-servers}

`{servers: [...]}` names several DNS servers, in the same form as `server`.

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

#### <span class="concord-new-field">$persistentStore.read(key)</span> {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

Reads a string. Returns `null` when absent.

#### <span class="concord-new-field">$persistentStore.write(value, key)</span> {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

Writes a string. A `null` `value` deletes.

#### <span class="concord-new-field">No key given</span> {#persistentstore-no-key}

Without a `key`, the script name is used as the key.

#### <span class="concord-new-field">Limits</span> {#persistentstore-limits}

Total limit 8 MiB. Single-value limit 4 MiB.

### <span class="concord-new-field">$notification.post</span> {#notification-post}

Posts a notification.

```javascript
$notification.post("title", "subtitle", "body")
```

#### <span class="concord-new-field">options as a URL string</span> {#notification-options-url}

`options` may be a URL string.

#### <span class="concord-new-field">options as an object</span> {#notification-options-object}

`options` may be an object with these keys:

- `url`
- `open-url`
- `openUrl`

### <span class="concord-new-field">$httpClient</span> {#apis}

The script makes its own HTTP requests.

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

#### <span class="concord-new-field">Methods</span> {#httpclient-methods}

- `$httpClient.get`
- `$httpClient.post`
- `$httpClient.put`
- `$httpClient.delete`
- `$httpClient.head`
- `$httpClient.options`
- `$httpClient.patch`

All methods above have the form `(options, callback)`.

#### <span class="concord-new-field">options as a URL string</span> {#httpclient-options-url}

`options` is a URL string.

#### <span class="concord-new-field">options as an object</span> {#httpclient-options-object}

`options` is an object with these keys:

- `url`
- `headers`
- `body`
- `timeout`
- `'auto-redirect'`
- `'binary-mode'`
- `insecure`

#### <span class="concord-new-field">body as an object</span> {#httpclient-body-object}

An object `body` is sent as JSON.

#### <span class="concord-new-field">callback</span> {#httpclient-callback}

The callback is `callback(error, response, body)`. `response` holds `status`, `statusCode`, and `headers`.

#### <span class="concord-new-field">binary-mode</span> {#httpclient-binary-mode}

With `'binary-mode'` true, `body` is a `Uint8Array`. Otherwise it is a string.

#### <span class="concord-new-field">Redirects</span> {#httpclient-redirects}

At most 20 redirects are followed.

#### <span class="concord-new-field">timeout</span> {#httpclient-timeout}

`timeout` defaults to 5 seconds. Below 300 it is in seconds; at 300 and above, in milliseconds.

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

When a script contains any of these forms, it also has Quantumult X form objects:

- `$task.fetch`
- `$prefs.`
- `$notify(`

And it does not contain these forms:

- `$httpClient`
- `$persistentStore`
- `$notification`

#### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` returns a Promise.

##### <span class="concord-new-field">Result</span> {#task-fetch-result}

The result holds:

- `statusCode`
- `headers`
- `body`
- `bodyBytes`

##### <span class="concord-new-field">opts</span> {#task-fetch-opts}

- `opts.redirection`
- `opts['skip-cert-verify']`

The options above take effect.

#### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

The read of `$prefs`, as `$persistentStore`. Returns `undefined` when absent.

#### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("key")
```

The write of `$prefs`, as `$persistentStore`.

#### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

The delete of `$prefs`, as `$persistentStore`.

#### <span class="concord-new-field">$notify</span> {#notify}

`$notify(title, subtitle, message, options)`: as `$notification.post`.

```javascript
$notify("title", "subtitle", "message")
```

## <span class="concord-new-field">Legacy lines</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

A Loon legacy line has this form: the type at the start of the line, then that type's value, then comma-separated parameters. `tag` gives the name, and the parameters are the same as in named lines.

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
