---
description: "API среды выполнения MITM в Concord: объекты $request и $response."
---

# <span class="concord-new-field">$request и $response</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#request-response}

### <span class="concord-new-field">$request</span> {#request-object}

`$request` HTTP-скрипта.

#### <span class="concord-new-field">url</span> {#request-url}

```javascript
$request.url
```

Полный URL

#### <span class="concord-new-field">method</span> {#request-method}

```javascript
$request.method
```

Метод запроса

#### <span class="concord-new-field">headers</span> {#request-headers}

```javascript
$request.headers
```

Заголовки запроса, форма — см. `full-header-mode`

#### <span class="concord-new-field">id</span> {#request-id}

```javascript
$request.id
```

Идентификатор этого запроса

#### <span class="concord-new-field">scheme</span> {#request-scheme}

```javascript
$request.scheme
```

Схема.

#### <span class="concord-new-field">path</span> {#request-path}

```javascript
$request.path
```

Путь со строкой запроса.

#### <span class="concord-new-field">body</span> {#request-body}

```javascript
$request.body
```

Тело запроса, появляется только для `http-request` при `requires-body=true` и непустом теле

### <span class="concord-new-field">$response</span> {#response-object}

`$response` скрипта `http-response`.

#### <span class="concord-new-field">status</span> {#response-status}

```javascript
$response.status
```

Код статуса.

#### <span class="concord-new-field">statusCode</span> {#response-statuscode}

```javascript
$response.statusCode
```

Код статуса, одинаковый со `status`.

#### <span class="concord-new-field">headers</span> {#response-headers}

```javascript
$response.headers
```

Заголовки ответа, форма — см. `full-header-mode`

#### <span class="concord-new-field">body</span> {#response-body}

```javascript
$response.body
```

Тело ответа, появляется только при `requires-body=true` и непустом теле

#### <span class="concord-new-field">trailers</span> {#response-trailers}

```javascript
$response.trailers
```

Хвосты ответа, появляются только когда полное тело прочитано и они есть

### <span class="concord-new-field">$request</span> {#rule-request}

`$request` типа `rule` — сведения о соединении. Недоступные пункты — `null`.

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
