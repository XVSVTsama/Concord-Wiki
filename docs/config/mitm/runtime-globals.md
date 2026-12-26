---
description: "Concord MITM 运行时 API：$script、$environment、$argument、console、$persistentStore、$notification.post、$httpClient 与工具对象。"
---

# 全局对象

## $script {#runtime-script}

```javascript
$script.name
```

提供 `{name, type, startTime, sessionID, binaryBodyMode}` 这些字段：`name` 是脚本名称，`type` 是脚本类型，`startTime` 为开始执行时的 Unix 时间戳秒数，`sessionID` 是本次运行的会话标识，`binaryBodyMode` 表示正文是否按二进制传入。

## $environment {#environment}

```javascript
$environment.system
```

包含 `system`、`'surge-version'`、`'surge-build'`、`language` 和 `'device-model'`。其中 `system` 是当前系统名，其余字段为固定展示值：`'surge-version'` 为 `5.10.0`，`'surge-build'` 为 `3000`，`language` 为 `en`，`'device-model'` 为空字符串。

## $argument {#runtime-argument}

```javascript
$argument
```

保存该行通过 `argument` 或 `argument-json` 传入的值；若写的是 `argument-json=null`，则不定义 `$argument`。

## console {#console}

```javascript
console.log($script.name)
```

提供 `log`、`info`、`debug`、`warn`、`error` 五个输出方法；手动运行时最多保留 200 行输出。

## setTimeout {#settimeout}

```javascript
setTimeout(() => {}, 1000)
```

在指定毫秒数后执行回调，返回值可传给 `clearTimeout`。

## clearTimeout {#cleartimeout}

```javascript
clearTimeout(timer)
```

## $persistentStore {#persistentstore}

提供跨次运行保存字符串的键值存储。

### $persistentStore.read(key) {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

读取指定键对应的字符串；键不存在时返回 `null`。

### $persistentStore.write(value, key) {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

把值以字符串形式写入指定键；当 `value` 为 `null`（或 `undefined`）时删除该键。

### 不给 key {#persistentstore-no-key}

省略 `key` 时，使用当前脚本的名称作为键。

### 上限 {#persistentstore-limits}

所有键值的总占用上限为 8 MiB，单个值不能超过 4 MiB。

## $notification.post {#notification-post}

```javascript
$notification.post("title", "subtitle", "body")
```

发送一条系统通知，参数依次是标题、副标题和正文。

### options 为 URL 字符串 {#notification-options-url}

第四个参数可以直接传 URL 字符串，作为通知附带的链接。

### options 为对象 {#notification-options-object}

第四个参数也可以传对象，从 `url`、`open-url`、`openUrl` 中读取要打开的链接。

## $httpClient {#apis}

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

让脚本自行发起 HTTP 请求。

### 方法 {#httpclient-methods}

提供 `$httpClient.get`、`post`、`put`、`delete`、`head`、`options`、`patch` 七个方法，调用形式都是 `(options, callback)`。

### options 为 URL 字符串 {#httpclient-options-url}

第一个参数可以直接是表示目标地址的 URL 字符串。

### options 为对象 {#httpclient-options-object}

第一个参数也可以是对象，支持 `url`、`headers`、`body`、`timeout`、`'auto-redirect'`、`'binary-mode'` 与 `insecure` 这些键；`'auto-redirect'` 默认开启，设为 `false` 可禁止自动跟随重定向，`insecure` 为真时忽略 TLS 证书校验。

### body 为对象 {#httpclient-body-object}

如果 `body` 是对象，会先序列化为 JSON 再发送，并在缺少 `Content-Type` 时自动补上 `application/json`。

### callback {#httpclient-callback}

回调签名为 `callback(error, response, body)`；请求成功时 `error` 为 `null`，`response` 提供 `status`、`statusCode` 和 `headers` 三个字段。

### binary-mode {#httpclient-binary-mode}

`'binary-mode'` 为真时回调里的 `body` 是 `Uint8Array`，否则是字符串。

### 重定向 {#httpclient-redirects}

自动跟随重定向时最多跟 20 次。

### timeout {#httpclient-timeout}

`timeout` 默认 5 秒，约束整个请求过程（包括上游 TLS 握手）；数值小于 300 时按秒计算，达到 300 及以上按毫秒计算。

## $utils.ungzip {#utils-ungzip}

```javascript
$utils.ungzip(data)
```

把 gzip 数据解压为字节；输入可以是 `ArrayBuffer` 或其视图，解压失败或超过大小限制时返回 `null`。

## URL {#url-object}

```javascript
new URL("https://api.example.com/")
```

提供标准的网址解析与查询参数处理能力。

## URLSearchParams {#urlsearchparams}

```javascript
new URLSearchParams("a=1")
```

## TextEncoder {#textencoder}

```javascript
new TextEncoder()
```

只支持 UTF-8 的文本编码器。

## TextDecoder {#textdecoder}

```javascript
new TextDecoder()
```

## btoa {#btoa}

```javascript
btoa("text")
```

把字符串按 Latin1 字节编码为 Base64 字符串。

## atob {#atob}

```javascript
atob("dGV4dA==")
```
