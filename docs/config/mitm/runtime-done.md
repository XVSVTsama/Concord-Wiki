---
description: "Concord MITM 运行时 API：$done 结果形式。"
---

# <span class="concord-new-field">$done</span> <span class="concord-new-badge">✦ Concord 新增</span> {#done}

`$done(value)` 结束运行并给出结果，形式随类型。结果取第一次调用。

字符串、`ArrayBuffer` 或其视图、对象，作为 JSON 正文

非 HTTP 类以任意 JSON 值回答。

所有类型脚本中都有以下对象：

- `$script`
- `$environment`
- `$argument`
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

`$request`、`$response`、`$cronexp`、`$event`、`$trigger`，仅手动运行、`$domain`，仅 `dns`

### <span class="concord-new-field">http-request</span> {#done-http-request}

#### <span class="concord-new-field">$done({})</span> {#done-request-empty}

```javascript
$done({})
```

不改动，请求照常发出

#### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

```javascript
$done({url, headers, body})
```

改 URL、请求头、请求体；`path` 可代替 `url` 只改路径

#### <span class="concord-new-field">$done("body")</span> {#done-request-body}

```javascript
$done("body")
```

只改请求体

#### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

```javascript
$done({response: {status, headers, body}})
```

不发请求，直接以此响应回答；也可把 `status` 等直接写在顶层

#### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

```javascript
$done({abort: true})
```

中止请求

### <span class="concord-new-field">http-response</span> {#done-http-response}

#### <span class="concord-new-field">$done({})</span> {#done-response-empty}

```javascript
$done({})
```

不改动，响应照常交给客户端

#### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

```javascript
$done({status, headers, body, trailers})
```

改状态码、响应头、响应体、尾部；`status` 也可写 `"HTTP/1.1 404 Not Found"` 一类字符串

#### <span class="concord-new-field">$done("body")</span> {#done-response-body}

```javascript
$done("body")
```

只改响应体

#### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

```javascript
$done({abort: true})
```

中止响应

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
