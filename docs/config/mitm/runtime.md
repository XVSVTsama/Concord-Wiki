---
description: "Concord MITM 脚本运行时 API：$request、$response、$done 与全局对象。"
---

# <span class="concord-new-title">运行时 API</span> <span class="concord-new-badge">✦ Concord 新增</span> {#runtime}

## <span class="concord-new-field">全局变量</span> {#runtime-globals}

一次运行中设置的全局变量在下一次运行中不出现。

## <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` 给出结果并结束本次运行。

## <span class="concord-new-field">return</span> {#runtime-return}

脚本顶层可写 `return`。

## <span class="concord-new-field">$request 与 $response</span> {#request-response}

### <span class="concord-new-field">$request</span> {#request-object}

HTTP 类脚本的 `$request`。

#### <span class="concord-new-field">url</span> {#request-url}

完整 URL

```javascript
$request.url
```

#### <span class="concord-new-field">method</span> {#request-method}

请求方法

```javascript
$request.method
```

#### <span class="concord-new-field">headers</span> {#request-headers}

请求头，形式见 `full-header-mode`

```javascript
$request.headers
```

#### <span class="concord-new-field">id</span> {#request-id}

本次请求的标识

```javascript
$request.id
```

#### <span class="concord-new-field">scheme</span> {#request-scheme}

协议。

```javascript
$request.scheme
```

#### <span class="concord-new-field">path</span> {#request-path}

路径加查询串。

```javascript
$request.path
```

#### <span class="concord-new-field">body</span> {#request-body}

请求体，仅 `http-request` 且 `requires-body=true` 且正文非空时出现

```javascript
$request.body
```

### <span class="concord-new-field">$response</span> {#response-object}

`http-response` 脚本的 `$response`。

#### <span class="concord-new-field">status</span> {#response-status}

状态码。

```javascript
$response.status
```

#### <span class="concord-new-field">statusCode</span> {#response-statuscode}

状态码，与 `status` 相同。

```javascript
$response.statusCode
```

#### <span class="concord-new-field">headers</span> {#response-headers}

响应头，形式见 `full-header-mode`

```javascript
$response.headers
```

#### <span class="concord-new-field">body</span> {#response-body}

响应体，仅 `requires-body=true` 且正文非空时出现

```javascript
$response.body
```

#### <span class="concord-new-field">trailers</span> {#response-trailers}

响应尾部，仅读过完整正文且存在时出现

```javascript
$response.trailers
```

### <span class="concord-new-field">$request</span> {#rule-request}

`rule` 类的 `$request` 是连接信息对象。拿不到的项为 `null`。

#### <span class="concord-new-field">hostname</span> {#rule-hostname}

连接信息字段；拿不到时为 `null`。

```javascript
$request.hostname
```

#### <span class="concord-new-field">destPort</span> {#rule-destport}

连接信息字段；拿不到时为 `null`。

```javascript
$request.destPort
```

#### <span class="concord-new-field">protocol</span> {#rule-protocol}

连接信息字段；拿不到时为 `null`。

```javascript
$request.protocol
```

#### <span class="concord-new-field">sourceIP</span> {#rule-sourceip}

连接信息字段；拿不到时为 `null`。

```javascript
$request.sourceIP
```

#### <span class="concord-new-field">sourcePort</span> {#rule-sourceport}

连接信息字段；拿不到时为 `null`。

```javascript
$request.sourcePort
```

#### <span class="concord-new-field">listenPort</span> {#rule-listenport}

连接信息字段；拿不到时为 `null`。

```javascript
$request.listenPort
```

#### <span class="concord-new-field">processPath</span> {#rule-processpath}

连接信息字段；拿不到时为 `null`。

```javascript
$request.processPath
```

#### <span class="concord-new-field">userAgent</span> {#rule-useragent}

连接信息字段；拿不到时为 `null`。

```javascript
$request.userAgent
```

#### <span class="concord-new-field">url</span> {#rule-url}

连接信息字段；拿不到时为 `null`。

```javascript
$request.url
```

#### <span class="concord-new-field">dnsResult</span> {#rule-dnsresult}

连接信息字段；拿不到时为 `null`。

```javascript
$request.dnsResult
```

#### <span class="concord-new-field">v4Addresses</span> {#rule-v4addresses}

连接信息字段；拿不到时为 `null`。

```javascript
$request.dnsResult.v4Addresses
```

#### <span class="concord-new-field">v6Addresses</span> {#rule-v6addresses}

连接信息字段；拿不到时为 `null`。

```javascript
$request.dnsResult.v6Addresses
```

## <span class="concord-new-field">$done</span> {#done}

`$done(value)` 结束运行并给出结果，形式随类型。结果取第一次调用。

### <span class="concord-new-field">正文形式</span> {#done-body-forms}

- 字符串
- `ArrayBuffer` 或其视图
- 对象，作为 JSON 正文

### <span class="concord-new-field">非 HTTP 类</span> {#done-non-http}

非 HTTP 类以任意 JSON 值回答。

### <span class="concord-new-field">所有类型都有的对象</span> {#done-common-objects}

所有类型脚本中都有以下对象：

- `$script`
- `$environment`
- `$argument`
- `console`
- `setTimeout`、`clearTimeout`
- `$persistentStore`
- `$notification.post`
- `$httpClient`
- `$utils.ungzip`
- `URL`、`URLSearchParams`
- `TextEncoder`、`TextDecoder`
- `btoa`、`atob`

### <span class="concord-new-field">按类型出现的对象</span> {#done-type-objects}

- `$request`
- `$response`
- `$cronexp`
- `$event`
- `$trigger`，仅手动运行
- `$domain`，仅 `dns`

### <span class="concord-new-field">http-request</span> {#done-http-request}

#### <span class="concord-new-field">$done({})</span> {#done-request-empty}

不改动，请求照常发出

```javascript
$done({})
```

#### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

改 URL、请求头、请求体；`path` 可代替 `url` 只改路径

```javascript
$done({url, headers, body})
```

#### <span class="concord-new-field">$done("body")</span> {#done-request-body}

只改请求体

```javascript
$done("body")
```

#### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

不发请求，直接以此响应回答；也可把 `status` 等直接写在顶层

```javascript
$done({response: {status, headers, body}})
```

#### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

中止请求

```javascript
$done({abort: true})
```

### <span class="concord-new-field">http-response</span> {#done-http-response}

#### <span class="concord-new-field">$done({})</span> {#done-response-empty}

不改动，响应照常交给客户端

```javascript
$done({})
```

#### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

改状态码、响应头、响应体、尾部；`status` 也可写 `"HTTP/1.1 404 Not Found"` 一类字符串

```javascript
$done({status, headers, body, trailers})
```

#### <span class="concord-new-field">$done("body")</span> {#done-response-body}

只改响应体

```javascript
$done("body")
```

#### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

中止响应

```javascript
$done({abort: true})
```

### <span class="concord-new-field">rule</span> {#done-rule}

`{matched: true/false}`

```javascript
$done({matched: true})
```

### <span class="concord-new-field">dns</span> {#done-dns}

```javascript
$done({address: "1.2.3.4"})
```

#### <span class="concord-new-field">address</span> {#done-dns-address}

`{address}` 给出一个地址。

#### <span class="concord-new-field">addresses</span> {#done-dns-addresses}

`{addresses: [...]}` 给出多个地址。

#### <span class="concord-new-field">ttl</span> {#done-dns-ttl}

可带 `ttl`，单位为秒。

#### <span class="concord-new-field">server</span> {#done-dns-server}

`{server}` 指定 DNS 服务器，形式为 IP 或 IP:端口。端口缺省 53。

#### <span class="concord-new-field">servers</span> {#done-dns-servers}

`{servers: [...]}` 指定多个 DNS 服务器，形式同 `server`。

### <span class="concord-new-field">cron</span> {#done-cron}

任意值，手动运行时展示

```javascript
$done("ok")
```

### <span class="concord-new-field">event</span> {#done-event}

任意值，手动运行时展示

```javascript
$done("ok")
```

### <span class="concord-new-field">generic</span> {#done-generic}

任意值，手动运行时展示

```javascript
$done("ok")
```

## <span class="concord-new-field">$script</span> {#runtime-script}

`{name, type, startTime, sessionID, binaryBodyMode}`；`startTime` 为开始时刻的 Unix 秒

```javascript
$script.name
```

## <span class="concord-new-field">$environment</span> {#environment}

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

```javascript
$environment.system
```

## <span class="concord-new-field">$argument</span> {#runtime-argument}

该行 `argument` 或 `argument-json` 的值；`argument-json=null` 时不出现

```javascript
$argument
```

## <span class="concord-new-field">console</span> {#console}

`log/info/debug/warn/error`；手动运行时保留至多 200 行

```javascript
console.log($script.name)
```

## <span class="concord-new-field">setTimeout</span> {#settimeout}

定时回调

```javascript
setTimeout(() => {}, 1000)
```

## <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

定时回调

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

发通知。

```javascript
$notification.post("title", "subtitle", "body")
```

### <span class="concord-new-field">options 为 URL 字符串</span> {#notification-options-url}

`options` 可给 URL 字符串。

### <span class="concord-new-field">options 为对象</span> {#notification-options-object}

`options` 可给含以下键的对象：

- `url`
- `open-url`
- `openUrl`

## <span class="concord-new-field">$httpClient</span> {#apis}

脚本自己发 HTTP 请求。

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

### <span class="concord-new-field">方法</span> {#httpclient-methods}

- `$httpClient.get`
- `$httpClient.post`
- `$httpClient.put`
- `$httpClient.delete`
- `$httpClient.head`
- `$httpClient.options`
- `$httpClient.patch`

以上方法形式均为 `(options, callback)`。

### <span class="concord-new-field">options 为 URL 字符串</span> {#httpclient-options-url}

`options` 是 URL 字符串。

### <span class="concord-new-field">options 为对象</span> {#httpclient-options-object}

`options` 是含以下键的对象：

- `url`
- `headers`
- `body`
- `timeout`
- `'auto-redirect'`
- `'binary-mode'`
- `insecure`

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

解 gzip 字节

```javascript
$utils.ungzip(data)
```

## <span class="concord-new-field">URL</span> {#url-object}

网址解析与查询参数

```javascript
new URL("https://api.example.com/")
```

## <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

网址解析与查询参数

```javascript
new URLSearchParams("a=1")
```

## <span class="concord-new-field">TextEncoder</span> {#textencoder}

UTF-8 编解码

```javascript
new TextEncoder()
```

## <span class="concord-new-field">TextDecoder</span> {#textdecoder}

UTF-8 编解码

```javascript
new TextDecoder()
```

## <span class="concord-new-field">btoa</span> {#btoa}

Base64 编解码

```javascript
btoa("text")
```

## <span class="concord-new-field">atob</span> {#atob}

Base64 编解码

```javascript
atob("dGV4dA==")
```

## <span class="concord-new-field">Quantumult X 兼容对象</span> {#quantumult}

脚本中写有以下任一形式时，脚本中另有 Quantumult X 形式的对象：

- `$task.fetch`
- `$prefs.`
- `$notify(`

同时未写以下形式：

- `$httpClient`
- `$persistentStore`
- `$notification`

### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` 返回 Promise。

#### <span class="concord-new-field">结果</span> {#task-fetch-result}

结果含：

- `statusCode`
- `headers`
- `body`
- `bodyBytes`

#### <span class="concord-new-field">opts</span> {#task-fetch-opts}

- `opts.redirection`
- `opts['skip-cert-verify']`

以上选项生效。

### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

同 `$persistentStore` 的读。读不到时返回 `undefined`。

### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("key")
```

同 `$persistentStore` 的写。

### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

同 `$persistentStore` 的删除。

### <span class="concord-new-field">$notify</span> {#notify}

`$notify(title, subtitle, message, options)`：同 `$notification.post`。

```javascript
$notify("title", "subtitle", "message")
```
