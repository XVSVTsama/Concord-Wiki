---
description: "Concord MITM script runtime API: $request, $response, $done, and global objects."
---

# <span class="concord-new-title">Runtime API</span> <span class="concord-new-badge">✦ New in Concord</span> {#runtime}

## <span class="concord-new-field">Global variables</span> {#runtime-globals}

Global variables set in one run do not appear in the next run.

## <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` gives the result and ends the run.

## <span class="concord-new-field">return</span> {#runtime-return}

`return` may be written at the top level of a script.

## <span class="concord-new-field">$request and $response</span> {#request-response}

### <span class="concord-new-field">$request</span> {#request-object}

The `$request` of an HTTP script.

#### <span class="concord-new-field">url</span> {#request-url}

```javascript
$request.url
```

The complete URL

#### <span class="concord-new-field">method</span> {#request-method}

```javascript
$request.method
```

The request method

#### <span class="concord-new-field">headers</span> {#request-headers}

```javascript
$request.headers
```

Request headers, in the `full-header-mode` form

#### <span class="concord-new-field">id</span> {#request-id}

```javascript
$request.id
```

The identifier of this request

#### <span class="concord-new-field">scheme</span> {#request-scheme}

```javascript
$request.scheme
```

The scheme.

#### <span class="concord-new-field">path</span> {#request-path}

```javascript
$request.path
```

The path with query string.

#### <span class="concord-new-field">body</span> {#request-body}

```javascript
$request.body
```

The request body, appearing only for `http-request` with `requires-body=true` and a non-empty body

### <span class="concord-new-field">$response</span> {#response-object}

The `$response` of an `http-response` script.

#### <span class="concord-new-field">status</span> {#response-status}

```javascript
$response.status
```

The status code.

#### <span class="concord-new-field">statusCode</span> {#response-statuscode}

```javascript
$response.statusCode
```

The status code, the same as `status`.

#### <span class="concord-new-field">headers</span> {#response-headers}

```javascript
$response.headers
```

Response headers, in the `full-header-mode` form

#### <span class="concord-new-field">body</span> {#response-body}

```javascript
$response.body
```

The response body, appearing only with `requires-body=true` and a non-empty body

#### <span class="concord-new-field">trailers</span> {#response-trailers}

```javascript
$response.trailers
```

Response trailers, appearing only when the complete body was read and they exist

### <span class="concord-new-field">$request</span> {#rule-request}

A `rule` script's `$request` is connection information. Unavailable items are `null`.

#### <span class="concord-new-field">hostname</span> {#rule-hostname}

```javascript
$request.hostname
```

#### <span class="concord-new-field">destPort</span> {#rule-destport}

```javascript
$request.destPort
```

#### <span class="concord-new-field">protocol</span> {#rule-protocol}

```javascript
$request.protocol
```

#### <span class="concord-new-field">sourceIP</span> {#rule-sourceip}

```javascript
$request.sourceIP
```

#### <span class="concord-new-field">sourcePort</span> {#rule-sourceport}

```javascript
$request.sourcePort
```

#### <span class="concord-new-field">listenPort</span> {#rule-listenport}

```javascript
$request.listenPort
```

#### <span class="concord-new-field">processPath</span> {#rule-processpath}

```javascript
$request.processPath
```

#### <span class="concord-new-field">userAgent</span> {#rule-useragent}

```javascript
$request.userAgent
```

#### <span class="concord-new-field">url</span> {#rule-url}

```javascript
$request.url
```

#### <span class="concord-new-field">dnsResult</span> {#rule-dnsresult}

```javascript
$request.dnsResult
```

#### <span class="concord-new-field">v4Addresses</span> {#rule-v4addresses}

```javascript
$request.dnsResult.v4Addresses
```

#### <span class="concord-new-field">v6Addresses</span> {#rule-v6addresses}

```javascript
$request.dnsResult.v6Addresses
```

## <span class="concord-new-field">$done</span> {#done}

`$done(value)` ends the run and gives the result, in a form depending on the type. The first call's result is taken.

### <span class="concord-new-field">Body forms</span> {#done-body-forms}

a string, an `ArrayBuffer` or a view of one, an object, as a JSON body

### <span class="concord-new-field">Non-HTTP types</span> {#done-non-http}

Non-HTTP types answer with any JSON value.

### <span class="concord-new-field">Objects in all types</span> {#done-common-objects}

All script types have these objects: `$script`, `$environment`, `$argument`, `console`, `setTimeout`, `clearTimeout`, `$persistentStore`, `$notification.post`, `$httpClient`, `$utils.ungzip`, `URL`, `URLSearchParams`, `TextEncoder`, `TextDecoder`, `btoa`, `atob`

### <span class="concord-new-field">Objects by type</span> {#done-type-objects}

`$request`, `$response`, `$cronexp`, `$event`, `$trigger`, manual runs only, `$domain`, `dns` only

### <span class="concord-new-field">http-request</span> {#done-http-request}

#### <span class="concord-new-field">$done({})</span> {#done-request-empty}

```javascript
$done({})
```

No change; the request is sent as usual

#### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

```javascript
$done({url, headers, body})
```

Changes the URL, request headers, and request body; `path` may replace `url` to change only the path

#### <span class="concord-new-field">$done("body")</span> {#done-request-body}

```javascript
$done("body")
```

Changes only the request body

#### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

```javascript
$done({response: {status, headers, body}})
```

Answers with this response without sending the request; `status` and the rest may also stand directly at the top level

#### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

```javascript
$done({abort: true})
```

Aborts the request

### <span class="concord-new-field">http-response</span> {#done-http-response}

#### <span class="concord-new-field">$done({})</span> {#done-response-empty}

```javascript
$done({})
```

No change; the response reaches the client as usual

#### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

```javascript
$done({status, headers, body, trailers})
```

Changes the status code, response headers, response body, and trailers; `status` may also be a string such as `"HTTP/1.1 404 Not Found"`

#### <span class="concord-new-field">$done("body")</span> {#done-response-body}

```javascript
$done("body")
```

Changes only the response body

#### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

```javascript
$done({abort: true})
```

Aborts the response

### <span class="concord-new-field">rule</span> {#done-rule}

```javascript
$done({matched: true})
```

`{matched: true/false}`

### <span class="concord-new-field">dns</span> {#done-dns}

```javascript
$done({address: "1.2.3.4"})
```

#### <span class="concord-new-field">address</span> {#done-dns-address}

`{address}` gives one address.

#### <span class="concord-new-field">addresses</span> {#done-dns-addresses}

`{addresses: [...]}` gives several addresses.

#### <span class="concord-new-field">ttl</span> {#done-dns-ttl}

A `ttl` may be included, in seconds.

#### <span class="concord-new-field">server</span> {#done-dns-server}

`{server}` names a DNS server, as an IP or IP:port. The port defaults to 53.

#### <span class="concord-new-field">servers</span> {#done-dns-servers}

`{servers: [...]}` names several DNS servers, in the same form as `server`.

### <span class="concord-new-field">cron</span> {#done-cron}

```javascript
$done("ok")
```

### <span class="concord-new-field">event</span> {#done-event}

```javascript
$done("ok")
```

### <span class="concord-new-field">generic</span> {#done-generic}

```javascript
$done("ok")
```

## <span class="concord-new-field">$script</span> {#runtime-script}

```javascript
$script.name
```

`{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` is the start moment in Unix seconds

## <span class="concord-new-field">$environment</span> {#environment}

```javascript
$environment.system
```

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

## <span class="concord-new-field">$argument</span> {#runtime-argument}

```javascript
$argument
```

The line's `argument` or `argument-json` value; absent with `argument-json=null`

## <span class="concord-new-field">console</span> {#console}

```javascript
console.log($script.name)
```

`log/info/debug/warn/error`; manual runs keep at most 200 lines

## <span class="concord-new-field">setTimeout</span> {#settimeout}

```javascript
setTimeout(() => {}, 1000)
```

Timer callbacks

## <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

```javascript
clearTimeout(timer)
```

## <span class="concord-new-field">$persistentStore</span> {#persistentstore}

Persistent key-values.

### <span class="concord-new-field">$persistentStore.read(key)</span> {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

Reads a string. Returns `null` when absent.

### <span class="concord-new-field">$persistentStore.write(value, key)</span> {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

Writes a string. A `null` `value` deletes.

### <span class="concord-new-field">No key given</span> {#persistentstore-no-key}

Without a `key`, the script name is used as the key.

### <span class="concord-new-field">Limits</span> {#persistentstore-limits}

Total limit 8 MiB. Single-value limit 4 MiB.

## <span class="concord-new-field">$notification.post</span> {#notification-post}

```javascript
$notification.post("title", "subtitle", "body")
```

Posts a notification.

### <span class="concord-new-field">options as a URL string</span> {#notification-options-url}

`options` may be a URL string.

### <span class="concord-new-field">options as an object</span> {#notification-options-object}

`options` may be an object with these keys: `url`, `open-url`, `openUrl`

## <span class="concord-new-field">$httpClient</span> {#apis}

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

The script makes its own HTTP requests.

### <span class="concord-new-field">Methods</span> {#httpclient-methods}

`$httpClient.get`, `$httpClient.post`, `$httpClient.put`, `$httpClient.delete`, `$httpClient.head`, `$httpClient.options`, `$httpClient.patch`. All methods above have the form `(options, callback)`.

### <span class="concord-new-field">options as a URL string</span> {#httpclient-options-url}

`options` is a URL string.

### <span class="concord-new-field">options as an object</span> {#httpclient-options-object}

`options` is an object with these keys: `url`, `headers`, `body`, `timeout`, `'auto-redirect'`, `'binary-mode'`, `insecure`

### <span class="concord-new-field">body as an object</span> {#httpclient-body-object}

An object `body` is sent as JSON.

### <span class="concord-new-field">callback</span> {#httpclient-callback}

The callback is `callback(error, response, body)`. `response` holds `status`, `statusCode`, and `headers`.

### <span class="concord-new-field">binary-mode</span> {#httpclient-binary-mode}

With `'binary-mode'` true, `body` is a `Uint8Array`. Otherwise it is a string.

### <span class="concord-new-field">Redirects</span> {#httpclient-redirects}

At most 20 redirects are followed.

### <span class="concord-new-field">timeout</span> {#httpclient-timeout}

`timeout` defaults to 5 seconds. Below 300 it is in seconds; at 300 and above, in milliseconds.

## <span class="concord-new-field">$utils.ungzip</span> {#utils-ungzip}

```javascript
$utils.ungzip(data)
```

Decompresses gzip bytes

## <span class="concord-new-field">URL</span> {#url-object}

```javascript
new URL("https://api.example.com/")
```

URL parsing and query parameters

## <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

```javascript
new URLSearchParams("a=1")
```

## <span class="concord-new-field">TextEncoder</span> {#textencoder}

```javascript
new TextEncoder()
```

UTF-8 encoding and decoding

## <span class="concord-new-field">TextDecoder</span> {#textdecoder}

```javascript
new TextDecoder()
```

## <span class="concord-new-field">btoa</span> {#btoa}

```javascript
btoa("text")
```

Base64 encoding and decoding

## <span class="concord-new-field">atob</span> {#atob}

```javascript
atob("dGV4dA==")
```

## <span class="concord-new-field">Quantumult X compatibility objects</span> {#quantumult}

When a script contains any of these forms, it also has Quantumult X form objects: `$task.fetch`, `$prefs.`, `$notify(`. And it does not contain these forms: `$httpClient`, `$persistentStore`, `$notification`

### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` returns a Promise.

#### <span class="concord-new-field">Result</span> {#task-fetch-result}

The result holds: `statusCode`, `headers`, `body`, `bodyBytes`

#### <span class="concord-new-field">opts</span> {#task-fetch-opts}

`opts.redirection`, `opts['skip-cert-verify']`. The options above take effect.

### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

The read of `$prefs`, as `$persistentStore`. Returns `undefined` when absent.

### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("key")
```

The write of `$prefs`, as `$persistentStore`.

### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

The delete of `$prefs`, as `$persistentStore`.

### <span class="concord-new-field">$notify</span> {#notify}

```javascript
$notify("title", "subtitle", "message")
```

`$notify(title, subtitle, message, options)`: as `$notification.post`.
