---
description: "Concord MITM runtime API: the $request and $response objects."
---

# <span class="concord-new-field">$request and $response</span> <span class="concord-new-badge">✦ New in Concord</span> {#request-response}

### <span class="concord-new-field">$request</span> {#request-object}

The `$request` of an HTTP script.

#### <span class="concord-new-field">url</span> {#request-url}

```javascript
$request.url
```

The complete URL

#### <span class="concord-new-field">method</span> {#request-method}

```javascript
$request.method
```

The request method

#### <span class="concord-new-field">headers</span> {#request-headers}

```javascript
$request.headers
```

Request headers, in the `full-header-mode` form

#### <span class="concord-new-field">id</span> {#request-id}

```javascript
$request.id
```

The identifier of this request

#### <span class="concord-new-field">scheme</span> {#request-scheme}

```javascript
$request.scheme
```

The scheme.

#### <span class="concord-new-field">path</span> {#request-path}

```javascript
$request.path
```

The path with query string.

#### <span class="concord-new-field">body</span> {#request-body}

```javascript
$request.body
```

The request body, appearing only for `http-request` with `requires-body=true` and a non-empty body

### <span class="concord-new-field">$response</span> {#response-object}

The `$response` of an `http-response` script.

#### <span class="concord-new-field">status</span> {#response-status}

```javascript
$response.status
```

The status code.

#### <span class="concord-new-field">statusCode</span> {#response-statuscode}

```javascript
$response.statusCode
```

The status code, the same as `status`.

#### <span class="concord-new-field">headers</span> {#response-headers}

```javascript
$response.headers
```

Response headers, in the `full-header-mode` form

#### <span class="concord-new-field">body</span> {#response-body}

```javascript
$response.body
```

The response body, appearing only with `requires-body=true` and a non-empty body

#### <span class="concord-new-field">trailers</span> {#response-trailers}

```javascript
$response.trailers
```

Response trailers, appearing only when the complete body was read and they exist

### <span class="concord-new-field">$request</span> {#rule-request}

A `rule` script's `$request` is connection information. Unavailable items are `null`.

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
