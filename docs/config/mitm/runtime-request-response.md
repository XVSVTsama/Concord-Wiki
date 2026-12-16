---
description: "Concord MITM 运行时 API：$request 与 $response 对象。"
---

# <span class="concord-new-field">$request 与 $response</span> <span class="concord-new-badge">✦ Concord 新增</span> {#request-response}

### <span class="concord-new-field">$request</span> {#request-object}

HTTP 类脚本的 `$request`。

#### <span class="concord-new-field">url</span> {#request-url}

```javascript
$request.url
```

完整 URL

#### <span class="concord-new-field">method</span> {#request-method}

```javascript
$request.method
```

请求方法

#### <span class="concord-new-field">headers</span> {#request-headers}

```javascript
$request.headers
```

请求头，形式见 `full-header-mode`

#### <span class="concord-new-field">id</span> {#request-id}

```javascript
$request.id
```

本次请求的标识

#### <span class="concord-new-field">scheme</span> {#request-scheme}

```javascript
$request.scheme
```

协议。

#### <span class="concord-new-field">path</span> {#request-path}

```javascript
$request.path
```

路径加查询串。

#### <span class="concord-new-field">body</span> {#request-body}

```javascript
$request.body
```

请求体，仅 `http-request` 且 `requires-body=true` 且正文非空时出现

### <span class="concord-new-field">$response</span> {#response-object}

`http-response` 脚本的 `$response`。

#### <span class="concord-new-field">status</span> {#response-status}

```javascript
$response.status
```

状态码。

#### <span class="concord-new-field">statusCode</span> {#response-statuscode}

```javascript
$response.statusCode
```

状态码，与 `status` 相同。

#### <span class="concord-new-field">headers</span> {#response-headers}

```javascript
$response.headers
```

响应头，形式见 `full-header-mode`

#### <span class="concord-new-field">body</span> {#response-body}

```javascript
$response.body
```

响应体，仅 `requires-body=true` 且正文非空时出现

#### <span class="concord-new-field">trailers</span> {#response-trailers}

```javascript
$response.trailers
```

响应尾部，仅读过完整正文且存在时出现

### <span class="concord-new-field">$request</span> {#rule-request}

`rule` 类的 `$request` 是连接信息对象。拿不到的项为 `null`。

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
