---
description: "API среды выполнения MITM в Concord: объекты $request и $response."
---

# Объекты запроса и ответа {#request-response}

### $request {#request-object}

В HTTP-скриптах `$request` представляет текущий HTTP-запрос.

#### url {#request-url}

```javascript
$request.url
```

Полный URL-адрес запроса в виде строки.

#### method {#request-method}

```javascript
$request.method
```

Имя HTTP-метода, например `GET` или `POST`.

#### headers {#request-headers}

```javascript
$request.headers
```

Заголовки запроса в виде объекта или массива записей; формат определяется `full-header-mode`.

#### id {#request-id}

```javascript
$request.id
```

Строка, идентифицирующая этот запрос.

#### scheme {#request-scheme}

```javascript
$request.scheme
```

Схема URL-адреса, например `http` или `https`.

#### path {#request-path}

```javascript
$request.path
```

Путь URL-адреса; параметры запроса, если они есть, дописываются после знака вопроса.

#### body {#request-body}

```javascript
$request.body
```

Тело запроса; предоставляется только для скрипта `http-request` с `requires-body=true` и непустым телом.

### $response {#response-object}

В скрипте `http-response` `$response` представляет ответ, возвращённый вышестоящим сервером.

#### status {#response-status}

```javascript
$response.status
```

Числовое значение HTTP-кода состояния.

#### statusCode {#response-statuscode}

```javascript
$response.statusCode
```

То же числовое значение кода состояния, что и `status`, для совместимости с разными вариантами написания скриптов.

#### headers {#response-headers}

```javascript
$response.headers
```

Заголовки ответа с той же структурой, что и заголовки запроса; их форму также определяет `full-header-mode`.

#### body {#response-body}

```javascript
$response.body
```

Тело ответа; появляется только при `requires-body=true` и непустом теле.

#### trailers {#response-trailers}

```javascript
$response.trailers
```

Трейлеры ответа; появляются только после полного чтения тела и при условии, что вышестоящий сервер действительно отправил трейлеры.

### $request {#rule-request}

В скрипте `rule` `$request` — не HTTP-запрос, а объект сведений о соединении; недоступные поля равны `null`.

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
