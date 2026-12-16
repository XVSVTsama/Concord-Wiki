---
description: "Concord MITM runtime API: $script, $environment, $argument, console, $persistentStore, $notification.post, $httpClient, and utility objects."
---

# <span class="concord-new-title">$script / $environment / $argument / console / $persistentStore / $notification.post / $httpClient / $utils.ungzip / URL / TextEncoder / btoa / atob</span> <span class="concord-new-badge">✦ New in Concord</span>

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
