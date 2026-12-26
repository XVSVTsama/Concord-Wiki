---
description: "Concord MITM 运行时 API：$request 与 $response 对象。"
---

# 请求与响应对象 {#request-response}

### $request {#request-object}

HTTP 类脚本中 `$request` 表示当前 HTTP 请求。

#### url {#request-url}

```javascript
$request.url
```

请求的完整 URL 字符串。

#### method {#request-method}

```javascript
$request.method
```

HTTP 方法名，例如 `GET` 或 `POST`。

#### headers {#request-headers}

```javascript
$request.headers
```

请求头部对象或条目数组，格式由 `full-header-mode` 决定。

#### id {#request-id}

```javascript
$request.id
```

用于标识本次请求的字符串。

#### scheme {#request-scheme}

```javascript
$request.scheme
```

URL 的协议部分，例如 `http` 或 `https`。

#### path {#request-path}

```javascript
$request.path
```

URL 的路径部分，若带查询参数则一并拼接在问号之后。

#### body {#request-body}

```javascript
$request.body
```

请求正文，只在 `http-request` 脚本开启 `requires-body=true` 且正文非空时提供。

### $response {#response-object}

`http-response` 脚本中 `$response` 表示上游返回的响应。

#### status {#response-status}

```javascript
$response.status
```

HTTP 状态码的数值。

#### statusCode {#response-statuscode}

```javascript
$response.statusCode
```

与 `status` 相同的状态码数值，便于兼容不同脚本写法。

#### headers {#response-headers}

```javascript
$response.headers
```

响应头部，结构与请求头一致，也由 `full-header-mode` 控制。

#### body {#response-body}

```javascript
$response.body
```

响应正文，仅在开启 `requires-body=true` 且正文非空时出现。

#### trailers {#response-trailers}

```javascript
$response.trailers
```

响应的尾部头部，仅在完整读取正文且上游确实发送了尾部头部时出现。

### $request {#rule-request}

`rule` 脚本里的 `$request` 不是 HTTP 请求，而是连接信息对象；无法取得的字段值为 `null`。

#### hostname {#rule-hostname}

```javascript
$request.hostname
```

#### destPort {#rule-destport}

```javascript
$request.destPort
```

#### protocol {#rule-protocol}

```javascript
$request.protocol
```

#### sourceIP {#rule-sourceip}

```javascript
$request.sourceIP
```

#### sourcePort {#rule-sourceport}

```javascript
$request.sourcePort
```

#### listenPort {#rule-listenport}

```javascript
$request.listenPort
```

#### processPath {#rule-processpath}

```javascript
$request.processPath
```

#### userAgent {#rule-useragent}

```javascript
$request.userAgent
```

#### url {#rule-url}

```javascript
$request.url
```

#### dnsResult {#rule-dnsresult}

```javascript
$request.dnsResult
```

#### v4Addresses {#rule-v4addresses}

```javascript
$request.dnsResult.v4Addresses
```

#### v6Addresses {#rule-v6addresses}

```javascript
$request.dnsResult.v6Addresses
```
