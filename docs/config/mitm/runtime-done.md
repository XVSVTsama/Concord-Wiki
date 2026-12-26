---
description: "Concord MITM 运行时 API：$done 结果形式。"
---

# $done {#done}

`$done(value)` 结束脚本并提供结果，`value` 的解读方式取决于脚本类型；只有第一次调用生效，后续调用会被忽略。

在 HTTP 脚本中，直接传给 `$done` 的字符串会作为正文返回；传入对象时按 `status`、`headers`、`body`、`bodyBytes` 等字段分别处理，其中 `body` 可以是字符串、`ArrayBuffer` 或其视图。非 HTTP 类脚本传入的 `$done` 值会按 JSON 序列化保存。

`rule`、`dns` 需要返回下文约定的字段对象，`cron`、`event` 和 `generic` 则可以返回任意 JSON 值。

每次脚本运行都可以访问下列全局对象：

- `$script`
- `$environment`
- `console`
- `setTimeout`
- `clearTimeout`
- `$persistentStore`
- `$notification.post`
- `$httpClient`
- `$utils.ungzip`
- `URL`
- `URLSearchParams`
- `TextEncoder`
- `TextDecoder`
- `btoa`
- `atob`

`$argument` 只在声明了 `argument` 或 `argument-json`、且解析结果不是 `null` 时出现，传入空字符串时依然会出现。`$request` 供 HTTP 和 `rule` 脚本使用，`$response` 仅出现在 HTTP 响应脚本中，`$cronexp` 属于定时脚本，`$event` 属于事件脚本，`$domain` 属于 DNS 脚本，`$trigger` 只在手动运行时提供。

### http-request {#done-http-request}

#### $done({}) {#done-request-empty}

```javascript
$done({})
```

返回空对象表示不作修改，请求继续按原样发往上游。

#### $done({url, headers, body}) {#done-request-object}

```javascript
$done({url, headers, body})
```

用返回的对象更新请求 URL、请求头和请求正文；也可以写 `path` 只修改路径与查询串。

#### $done("body") {#done-request-body}

```javascript
$done("body")
```

直接返回字符串时，该字符串作为新的请求正文。

#### $done({response: {status, headers, body}}) {#done-request-response}

```javascript
$done({response: {status, headers, body}})
```

在请求阶段直接构造响应返回，不再访问上游；`status`、`headers`、`body` 放在 `response` 里，也可以把这些字段直接写在顶层对象中。

#### $done({abort: true}) {#done-request-abort}

```javascript
$done({abort: true})
```

设置 `abort: true` 中止本次请求。

### http-response {#done-http-response}

#### $done({}) {#done-response-empty}

```javascript
$done({})
```

空对象表示不改动响应，原响应照常返回客户端。

#### $done({status, headers, body, trailers}) {#done-response-object}

```javascript
$done({status, headers, body, trailers})
```

用返回对象覆盖状态码、响应头、响应正文和尾部头部；`status` 除数字外，也可以写成 `"HTTP/1.1 404 Not Found"` 这类字符串，解析时取其中的三位状态码。

#### $done("body") {#done-response-body}

```javascript
$done("body")
```

直接返回字符串时，仅把响应正文替换成该字符串。

#### $done({abort: true}) {#done-response-abort}

```javascript
$done({abort: true})
```

设置 `abort: true` 中止本次响应。

### rule {#done-rule}

```javascript
$done({matched: true})
```

脚本必须返回带布尔值 `matched` 的对象，用它表示规则是否命中。

### dns {#done-dns}

```javascript
$done({address: "1.2.3.4"})
```

#### address {#done-dns-address}

用 `{address: "IP"}` 返回单个解析地址。

#### addresses {#done-dns-addresses}

用 `{addresses: ["IP1", "IP2"]}` 一次返回多个地址。

#### ttl {#done-dns-ttl}

可以在结果中附加 `ttl` 字段，单位是秒，必须为正数。

#### server {#done-dns-server}

用 `{server}` 指定交给哪个上游 DNS 服务器处理，可写 IP 或 `IP:端口`，省略端口时使用 53。

#### servers {#done-dns-servers}

用 `{servers: [...]}` 提供多个上游 DNS 服务器，每项格式与 `server` 相同。

### cron {#done-cron}

```javascript
$done("ok")
```

### event {#done-event}

```javascript
$done("ok")
```

### generic {#done-generic}

```javascript
$done("ok")
```
