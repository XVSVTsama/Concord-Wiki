---
description: "Concord MITM runtime API: the $request and $response objects."
---

# Request and response objects {#request-response}

### $request {#request-object}

In HTTP scripts, `$request` represents the current HTTP request.

#### url {#request-url}

```javascript
$request.url
```

The complete URL string of the request.

#### method {#request-method}

```javascript
$request.method
```

The HTTP method name, such as `GET` or `POST`.

#### headers {#request-headers}

```javascript
$request.headers
```

Request headers as an object or an array of entries; the form is determined by `full-header-mode`.

#### id {#request-id}

```javascript
$request.id
```

A string identifying this request.

#### scheme {#request-scheme}

```javascript
$request.scheme
```

The scheme part of the URL, such as `http` or `https`.

#### path {#request-path}

```javascript
$request.path
```

The path part of the URL, with any query parameters appended after a question mark.

#### body {#request-body}

```javascript
$request.body
```

The request body, provided only for an `http-request` script with `requires-body=true` and a non-empty body.

### $response {#response-object}

In an `http-response` script, `$response` represents the response returned by the upstream server.

#### status {#response-status}

```javascript
$response.status
```

The numeric HTTP status code.

#### statusCode {#response-statuscode}

```javascript
$response.statusCode
```

The same status code value as `status`, for compatibility with different script styles.

#### headers {#response-headers}

```javascript
$response.headers
```

Response headers with the same structure as request headers, also controlled by `full-header-mode`.

#### body {#response-body}

```javascript
$response.body
```

The response body, appearing only with `requires-body=true` and a non-empty body.

#### trailers {#response-trailers}

```javascript
$response.trailers
```

Response trailers, appearing only when the complete body has been read and the upstream server actually sent trailers.

### $request {#rule-request}

In a `rule` script, `$request` is not an HTTP request but a connection information object; fields that cannot be obtained are `null`.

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
