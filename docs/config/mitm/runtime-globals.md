---
description: "Concord MITM 运行时 API：$script、$environment、$argument、console、$persistentStore、$notification.post、$httpClient 与工具对象。"
---

# <span class="concord-new-title">$script / $environment / $argument / console / $persistentStore / $notification.post / $httpClient / $utils.ungzip / URL / TextEncoder / btoa / atob</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-field">$script</span> {#runtime-script}

```javascript
$script.name
```

`{name, type, startTime, sessionID, binaryBodyMode}`；`startTime` 为开始时刻的 Unix 秒

## <span class="concord-new-field">$environment</span> {#environment}

```javascript
$environment.system
```

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

## <span class="concord-new-field">$argument</span> {#runtime-argument}

```javascript
$argument
```

该行 `argument` 或 `argument-json` 的值；`argument-json=null` 时不出现

## <span class="concord-new-field">console</span> {#console}

```javascript
console.log($script.name)
```

`log/info/debug/warn/error`；手动运行时保留至多 200 行

## <span class="concord-new-field">setTimeout</span> {#settimeout}

```javascript
setTimeout(() => {}, 1000)
```

定时回调

## <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

```javascript
clearTimeout(timer)
```

## <span class="concord-new-field">$persistentStore</span> {#persistentstore}

持久键值。

### <span class="concord-new-field">$persistentStore.read(key)</span> {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

读字符串。没有时返回 `null`。

### <span class="concord-new-field">$persistentStore.write(value, key)</span> {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

写字符串。`value` 为 `null` 时删除。

### <span class="concord-new-field">不给 key</span> {#persistentstore-no-key}

不给 `key` 时以脚本名作键。

### <span class="concord-new-field">上限</span> {#persistentstore-limits}

总量上限 8 MiB。单值上限 4 MiB。

## <span class="concord-new-field">$notification.post</span> {#notification-post}

```javascript
$notification.post("title", "subtitle", "body")
```

发通知。

### <span class="concord-new-field">options 为 URL 字符串</span> {#notification-options-url}

`options` 可给 URL 字符串。

### <span class="concord-new-field">options 为对象</span> {#notification-options-object}

`options` 可给含以下键的对象：`url`、`open-url`、`openUrl`

## <span class="concord-new-field">$httpClient</span> {#apis}

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

脚本自己发 HTTP 请求。

### <span class="concord-new-field">方法</span> {#httpclient-methods}

`$httpClient.get`、`$httpClient.post`、`$httpClient.put`、`$httpClient.delete`、`$httpClient.head`、`$httpClient.options`、`$httpClient.patch`。以上方法形式均为 `(options, callback)`。

### <span class="concord-new-field">options 为 URL 字符串</span> {#httpclient-options-url}

`options` 是 URL 字符串。

### <span class="concord-new-field">options 为对象</span> {#httpclient-options-object}

`options` 是含以下键的对象：`url`、`headers`、`body`、`timeout`、`'auto-redirect'`、`'binary-mode'`、`insecure`

### <span class="concord-new-field">body 为对象</span> {#httpclient-body-object}

`body` 给对象时以 JSON 形式发送。

### <span class="concord-new-field">callback</span> {#httpclient-callback}

回调为 `callback(error, response, body)`。`response` 含 `status`、`statusCode` 与 `headers`。

### <span class="concord-new-field">binary-mode</span> {#httpclient-binary-mode}

`'binary-mode'` 为真时 `body` 是 `Uint8Array`。否则是字符串。

### <span class="concord-new-field">重定向</span> {#httpclient-redirects}

至多跟随 20 次重定向。

### <span class="concord-new-field">timeout</span> {#httpclient-timeout}

`timeout` 缺省 5 秒。小于 300 按秒计，300 及以上按毫秒计。

## <span class="concord-new-field">$utils.ungzip</span> {#utils-ungzip}

```javascript
$utils.ungzip(data)
```

解 gzip 字节

## <span class="concord-new-field">URL</span> {#url-object}

```javascript
new URL("https://api.example.com/")
```

网址解析与查询参数

## <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

```javascript
new URLSearchParams("a=1")
```

## <span class="concord-new-field">TextEncoder</span> {#textencoder}

```javascript
new TextEncoder()
```

UTF-8 编解码

## <span class="concord-new-field">TextDecoder</span> {#textdecoder}

```javascript
new TextDecoder()
```

## <span class="concord-new-field">btoa</span> {#btoa}

```javascript
btoa("text")
```

Base64 编解码

## <span class="concord-new-field">atob</span> {#atob}

```javascript
atob("dGV4dA==")
```
