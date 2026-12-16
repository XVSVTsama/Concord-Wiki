---
description: "Concord MITM runtime API: $done result forms."
---

# <span class="concord-new-field">$done</span> <span class="concord-new-badge">✦ New in Concord</span> {#done}

`$done(value)` ends the run and gives the result, in a form depending on the type. The first call's result is taken.

a string, an `ArrayBuffer` or a view of one, an object, as a JSON body

Non-HTTP types answer with any JSON value.

All script types have these objects:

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

`$request`, `$response`, `$cronexp`, `$event`, `$trigger`, manual runs only, `$domain`, `dns` only

### <span class="concord-new-field">http-request</span> {#done-http-request}

#### <span class="concord-new-field">$done({})</span> {#done-request-empty}

```javascript
$done({})
```

No change; the request is sent as usual

#### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

```javascript
$done({url, headers, body})
```

Changes the URL, request headers, and request body; `path` may replace `url` to change only the path

#### <span class="concord-new-field">$done("body")</span> {#done-request-body}

```javascript
$done("body")
```

Changes only the request body

#### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

```javascript
$done({response: {status, headers, body}})
```

Answers with this response without sending the request; `status` and the rest may also stand directly at the top level

#### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

```javascript
$done({abort: true})
```

Aborts the request

### <span class="concord-new-field">http-response</span> {#done-http-response}

#### <span class="concord-new-field">$done({})</span> {#done-response-empty}

```javascript
$done({})
```

No change; the response reaches the client as usual

#### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

```javascript
$done({status, headers, body, trailers})
```

Changes the status code, response headers, response body, and trailers; `status` may also be a string such as `"HTTP/1.1 404 Not Found"`

#### <span class="concord-new-field">$done("body")</span> {#done-response-body}

```javascript
$done("body")
```

Changes only the response body

#### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

```javascript
$done({abort: true})
```

Aborts the response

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

`{address}` gives one address.

#### <span class="concord-new-field">addresses</span> {#done-dns-addresses}

`{addresses: [...]}` gives several addresses.

#### <span class="concord-new-field">ttl</span> {#done-dns-ttl}

A `ttl` may be included, in seconds.

#### <span class="concord-new-field">server</span> {#done-dns-server}

`{server}` names a DNS server, as an IP or IP:port. The port defaults to 53.

#### <span class="concord-new-field">servers</span> {#done-dns-servers}

`{servers: [...]}` names several DNS servers, in the same form as `server`.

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
