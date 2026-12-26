---
description: "Concord MITM: runtime API for $done result forms."
---

# $done {#done}

`$done(value)` ends the script and provides the result; how `value` is interpreted depends on the script type; only the first call takes effect, and later calls are ignored.

In HTTP scripts, a string passed directly to `$done` is returned as the body; an object is handled by fields such as `status`, `headers`, `body`, and `bodyBytes`, where `body` may be a string, an `ArrayBuffer`, or a view over one. For non-HTTP scripts, the value passed to `$done` is saved as a JSON serialization.

`rule` and `dns` must return the field objects specified below, while `cron`, `event`, and `generic` may return any JSON value.

Every script run can access the following global objects:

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

`$argument` appears only when `argument` or `argument-json` is declared and the parsed result is not `null`; it still appears when an empty string is passed. `$request` is used by HTTP and `rule` scripts, `$response` appears only in HTTP response scripts, `$cronexp` belongs to scheduled scripts, `$event` belongs to event scripts, `$domain` belongs to DNS scripts, and `$trigger` is provided only during manual runs.

### http-request {#done-http-request}

#### $done({}) {#done-request-empty}

```javascript
$done({})
```

Returning an empty object means no modification, and the request is sent upstream as-is.

#### $done({url, headers, body}) {#done-request-object}

```javascript
$done({url, headers, body})
```

The returned object updates the request URL, request headers, and request body; `path` may also be written to modify only the path and query string.

#### $done("body") {#done-request-body}

```javascript
$done("body")
```

When a string is returned directly, that string becomes the new request body.

#### $done({response: {status, headers, body}}) {#done-request-response}

```javascript
$done({response: {status, headers, body}})
```

A response is constructed directly at the request stage and returned without contacting upstream; `status`, `headers`, and `body` are placed inside `response`, and these fields may also be written directly in the top-level object.

#### $done({abort: true}) {#done-request-abort}

```javascript
$done({abort: true})
```

Setting `abort: true` aborts this request.

### http-response {#done-http-response}

#### $done({}) {#done-response-empty}

```javascript
$done({})
```

An empty object means the response is not modified, and the original response is returned to the client as usual.

#### $done({status, headers, body, trailers}) {#done-response-object}

```javascript
$done({status, headers, body, trailers})
```

The returned object overwrites the status code, response headers, response body, and trailers; besides a number, `status` can also be a string such as `"HTTP/1.1 404 Not Found"`, and parsing takes the three-digit status code from it.

#### $done("body") {#done-response-body}

```javascript
$done("body")
```

When a string is returned directly, only the response body is replaced with that string.

#### $done({abort: true}) {#done-response-abort}

```javascript
$done({abort: true})
```

Setting `abort: true` aborts this response.

### rule {#done-rule}

```javascript
$done({matched: true})
```

The script must return an object with the boolean value `matched`, indicating whether the rule matched.

### dns {#done-dns}

```javascript
$done({address: "1.2.3.4"})
```

#### address {#done-dns-address}

`{address: "IP"}` returns a single resolved address.

#### addresses {#done-dns-addresses}

`{addresses: ["IP1", "IP2"]}` returns multiple addresses at once.

#### ttl {#done-dns-ttl}

A `ttl` field may be appended to the result; the unit is seconds and it must be positive.

#### server {#done-dns-server}

`{server}` specifies which upstream DNS server handles it; an IP or `IP:port` may be written, and port 53 is used when the port is omitted.

#### servers {#done-dns-servers}

`{servers: [...]}` provides multiple upstream DNS servers, each item in the same format as `server`.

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
