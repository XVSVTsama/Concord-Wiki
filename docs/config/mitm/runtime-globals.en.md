---
description: "Concord MITM: runtime API for $script, $environment, $argument, console, $persistentStore, $notification.post, $httpClient, and utility objects."
---

# Global Objects

## $script {#runtime-script}

```javascript
$script.name
```

Provides the fields `{name, type, startTime, sessionID, binaryBodyMode}`: `name` is the script name, `type` is the script type, `startTime` is the Unix timestamp in seconds when execution starts, `sessionID` is the session identifier of this run, and `binaryBodyMode` indicates whether the body is passed as binary.

## $environment {#environment}

```javascript
$environment.system
```

Contains `system`, `'surge-version'`, `'surge-build'`, `language`, and `'device-model'`. `system` is the current system name, and the remaining fields are fixed display values: `'surge-version'` is `5.10.0`, `'surge-build'` is `3000`, `language` is `en`, and `'device-model'` is an empty string.

## $argument {#runtime-argument}

```javascript
$argument
```

Saves the value passed via `argument` or `argument-json` on that line; if `argument-json=null` is written, `$argument` is not defined.

## console {#console}

```javascript
console.log($script.name)
```

Provides five output methods: `log`, `info`, `debug`, `warn`, and `error`; during manual runs, at most 200 output lines are kept.

## setTimeout {#settimeout}

```javascript
setTimeout(() => {}, 1000)
```

Executes the callback after the specified number of milliseconds; the return value can be passed to `clearTimeout`.

## clearTimeout {#cleartimeout}

```javascript
clearTimeout(timer)
```

## $persistentStore {#persistentstore}

Provides key-value storage for strings persisted across runs.

### $persistentStore.read(key) {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

Reads the string corresponding to the given key; returns `null` when the key does not exist.

### $persistentStore.write(value, key) {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

Writes the value as a string to the given key; when `value` is `null` (or `undefined`), the key is deleted.

### No key given {#persistentstore-no-key}

When `key` is omitted, the current script's name is used as the key.

### Limits {#persistentstore-limits}

The total usage of all keys and values is capped at 8 MiB, and a single value cannot exceed 4 MiB.

## $notification.post {#notification-post}

```javascript
$notification.post("title", "subtitle", "body")
```

Sends a system notification; the arguments are, in order, the title, subtitle, and body.

### options as a URL string {#notification-options-url}

The fourth argument can be a URL string directly, serving as the link attached to the notification.

### options as an object {#notification-options-object}

The fourth argument can also be an object; the link to open is read from `url`, `open-url`, or `openUrl`.

## $httpClient {#apis}

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

Lets the script make HTTP requests on its own.

### Methods {#httpclient-methods}

Provides seven methods: `$httpClient.get`, `post`, `put`, `delete`, `head`, `options`, and `patch`, all called in the form `(options, callback)`.

### options as a URL string {#httpclient-options-url}

The first argument can directly be a URL string representing the target address.

### options as an object {#httpclient-options-object}

The first argument can also be an object supporting the keys `url`, `headers`, `body`, `timeout`, `'auto-redirect'`, `'binary-mode'`, and `insecure`; `'auto-redirect'` is enabled by default and setting it to `false` disables automatic redirect following, while a truthy `insecure` skips TLS certificate verification.

### body as an object {#httpclient-body-object}

If `body` is an object, it is serialized to JSON first and then sent, and `application/json` is automatically added when `Content-Type` is missing.

### callback {#httpclient-callback}

The callback signature is `callback(error, response, body)`; on request success, `error` is `null`, and `response` provides three fields: `status`, `statusCode`, and `headers`.

### binary-mode {#httpclient-binary-mode}

When `'binary-mode'` is truthy, `body` in the callback is a `Uint8Array`; otherwise it is a string.

### Redirects {#httpclient-redirects}

When following redirects automatically, at most 20 are followed.

### timeout {#httpclient-timeout}

`timeout` defaults to 5 seconds and bounds the entire request process (including the upstream TLS handshake); values less than 300 are counted in seconds, while values of 300 and above are counted in milliseconds.

## $utils.ungzip {#utils-ungzip}

```javascript
$utils.ungzip(data)
```

Decompresses gzip data into bytes; the input can be an `ArrayBuffer` or a view of one, and it returns `null` when decompression fails or the size limit is exceeded.

## URL {#url-object}

```javascript
new URL("https://api.example.com/")
```

Provides standard URL parsing and query parameter handling capabilities.

## URLSearchParams {#urlsearchparams}

```javascript
new URLSearchParams("a=1")
```

## TextEncoder {#textencoder}

```javascript
new TextEncoder()
```

A text encoder that supports UTF-8 only.

## TextDecoder {#textdecoder}

```javascript
new TextDecoder()
```

## btoa {#btoa}

```javascript
btoa("text")
```

Encodes a string into a Base64 string using its Latin1 bytes.

## atob {#atob}

```javascript
atob("dGV4dA==")
```
