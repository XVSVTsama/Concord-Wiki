---
description: "API времени выполнения скриптов MITM в Concord: $request, $response, $done и глобальные объекты."
---

# <span class="concord-new-title">API времени выполнения</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#runtime}

## <span class="concord-new-field">Глобальные переменные</span> {#runtime-globals}

Глобальные переменные, установленные в одном запуске, не появляются в следующем запуске.

## <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` даёт результат и завершает запуск.

## <span class="concord-new-field">return</span> {#runtime-return}

`return` можно писать на верхнем уровне скрипта.

## <span class="concord-new-field">$request и $response</span> {#request-response}

### <span class="concord-new-field">$request</span> {#request-object}

`$request` HTTP-скрипта.

#### <span class="concord-new-field">url</span> {#request-url}

Полный URL

```javascript
$request.url
```

#### <span class="concord-new-field">method</span> {#request-method}

Метод запроса

```javascript
$request.method
```

#### <span class="concord-new-field">headers</span> {#request-headers}

Заголовки запроса, форма — см. `full-header-mode`

```javascript
$request.headers
```

#### <span class="concord-new-field">id</span> {#request-id}

Идентификатор этого запроса

```javascript
$request.id
```

#### <span class="concord-new-field">scheme</span> {#request-scheme}

Схема.

```javascript
$request.scheme
```

#### <span class="concord-new-field">path</span> {#request-path}

Путь со строкой запроса.

```javascript
$request.path
```

#### <span class="concord-new-field">body</span> {#request-body}

Тело запроса, появляется только для `http-request` при `requires-body=true` и непустом теле

```javascript
$request.body
```

### <span class="concord-new-field">$response</span> {#response-object}

`$response` скрипта `http-response`.

#### <span class="concord-new-field">status</span> {#response-status}

Код статуса.

```javascript
$response.status
```

#### <span class="concord-new-field">statusCode</span> {#response-statuscode}

Код статуса, одинаковый со `status`.

```javascript
$response.statusCode
```

#### <span class="concord-new-field">headers</span> {#response-headers}

Заголовки ответа, форма — см. `full-header-mode`

```javascript
$response.headers
```

#### <span class="concord-new-field">body</span> {#response-body}

Тело ответа, появляется только при `requires-body=true` и непустом теле

```javascript
$response.body
```

#### <span class="concord-new-field">trailers</span> {#response-trailers}

Хвосты ответа, появляются только когда полное тело прочитано и они есть

```javascript
$response.trailers
```

### <span class="concord-new-field">$request</span> {#rule-request}

`$request` типа `rule` — сведения о соединении. Недоступные пункты — `null`.

#### <span class="concord-new-field">hostname</span> {#rule-hostname}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.hostname
```

#### <span class="concord-new-field">destPort</span> {#rule-destport}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.destPort
```

#### <span class="concord-new-field">protocol</span> {#rule-protocol}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.protocol
```

#### <span class="concord-new-field">sourceIP</span> {#rule-sourceip}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.sourceIP
```

#### <span class="concord-new-field">sourcePort</span> {#rule-sourceport}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.sourcePort
```

#### <span class="concord-new-field">listenPort</span> {#rule-listenport}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.listenPort
```

#### <span class="concord-new-field">processPath</span> {#rule-processpath}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.processPath
```

#### <span class="concord-new-field">userAgent</span> {#rule-useragent}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.userAgent
```

#### <span class="concord-new-field">url</span> {#rule-url}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.url
```

#### <span class="concord-new-field">dnsResult</span> {#rule-dnsresult}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.dnsResult
```

#### <span class="concord-new-field">v4Addresses</span> {#rule-v4addresses}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.dnsResult.v4Addresses
```

#### <span class="concord-new-field">v6Addresses</span> {#rule-v6addresses}

Поле сведений о соединении; недоступное — `null`.

```javascript
$request.dnsResult.v6Addresses
```

## <span class="concord-new-field">$done</span> {#done}

`$done(value)` завершает запуск и даёт результат в форме, зависящей от типа. Берётся результат первого вызова.

### <span class="concord-new-field">Формы тела</span> {#done-body-forms}

- строка
- `ArrayBuffer` или его представление
- объект, как тело JSON

### <span class="concord-new-field">Не-HTTP типы</span> {#done-non-http}

Не-HTTP типы отвечают любым значением JSON.

### <span class="concord-new-field">Объекты во всех типах</span> {#done-common-objects}

У всех типов скриптов есть эти объекты:

- `$script`
- `$environment`
- `$argument`
- `console`
- `setTimeout`, `clearTimeout`
- `$persistentStore`
- `$notification.post`
- `$httpClient`
- `$utils.ungzip`
- `URL`, `URLSearchParams`
- `TextEncoder`, `TextDecoder`
- `btoa`, `atob`

### <span class="concord-new-field">Объекты по типу</span> {#done-type-objects}

- `$request`
- `$response`
- `$cronexp`
- `$event`
- `$trigger`, только ручные запуски
- `$domain`, только `dns`

### <span class="concord-new-field">http-request</span> {#done-http-request}

#### <span class="concord-new-field">$done({})</span> {#done-request-empty}

Без изменений, запрос отправляется как обычно

```javascript
$done({})
```

#### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

Изменить URL, заголовки запроса, тело запроса; `path` может заменить `url` и изменить только путь

```javascript
$done({url, headers, body})
```

#### <span class="concord-new-field">$done("body")</span> {#done-request-body}

Изменить только тело запроса

```javascript
$done("body")
```

#### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

Не отправлять запрос, сразу ответить этим ответом; `status` и остальное можно также писать на верхнем уровне

```javascript
$done({response: {status, headers, body}})
```

#### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

Прервать запрос

```javascript
$done({abort: true})
```

### <span class="concord-new-field">http-response</span> {#done-http-response}

#### <span class="concord-new-field">$done({})</span> {#done-response-empty}

Без изменений, ответ как обычно передаётся клиенту

```javascript
$done({})
```

#### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

Изменить код статуса, заголовки ответа, тело ответа, хвосты; `status` можно также писать строкой вида `"HTTP/1.1 404 Not Found"`

```javascript
$done({status, headers, body, trailers})
```

#### <span class="concord-new-field">$done("body")</span> {#done-response-body}

Изменить только тело ответа

```javascript
$done("body")
```

#### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

Прервать ответ

```javascript
$done({abort: true})
```

### <span class="concord-new-field">rule</span> {#done-rule}

`{matched: true/false}`

```javascript
$done({matched: true})
```

### <span class="concord-new-field">dns</span> {#done-dns}

```javascript
$done({address: "1.2.3.4"})
```

#### <span class="concord-new-field">address</span> {#done-dns-address}

`{address}` даёт один адрес.

#### <span class="concord-new-field">addresses</span> {#done-dns-addresses}

`{addresses: [...]}` даёт несколько адресов.

#### <span class="concord-new-field">ttl</span> {#done-dns-ttl}

Можно включить `ttl`, в секундах.

#### <span class="concord-new-field">server</span> {#done-dns-server}

`{server}` называет DNS-сервер в виде IP или IP:порт. Порт по умолчанию 53.

#### <span class="concord-new-field">servers</span> {#done-dns-servers}

`{servers: [...]}` называет несколько DNS-серверов в той же форме, что `server`.

### <span class="concord-new-field">cron</span> {#done-cron}

Любое значение, показывается при ручном запуске

```javascript
$done("ok")
```

### <span class="concord-new-field">event</span> {#done-event}

Любое значение, показывается при ручном запуске

```javascript
$done("ok")
```

### <span class="concord-new-field">generic</span> {#done-generic}

Любое значение, показывается при ручном запуске

```javascript
$done("ok")
```

## <span class="concord-new-field">$script</span> {#runtime-script}

`{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` — момент начала в секундах Unix

```javascript
$script.name
```

## <span class="concord-new-field">$environment</span> {#environment}

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

```javascript
$environment.system
```

## <span class="concord-new-field">$argument</span> {#runtime-argument}

Значение `argument` или `argument-json` этой строки; при `argument-json=null` отсутствует

```javascript
$argument
```

## <span class="concord-new-field">console</span> {#console}

`log/info/debug/warn/error`; при ручном запуске сохраняется не более 200 строк

```javascript
console.log($script.name)
```

## <span class="concord-new-field">setTimeout</span> {#settimeout}

Обратные вызовы по таймеру

```javascript
setTimeout(() => {}, 1000)
```

## <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

Обратные вызовы по таймеру

```javascript
clearTimeout(timer)
```

## <span class="concord-new-field">$persistentStore</span> {#persistentstore}

Постоянные пары ключ-значение.

### <span class="concord-new-field">$persistentStore.read(key)</span> {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

Читает строку. Возвращает `null`, когда отсутствует.

### <span class="concord-new-field">$persistentStore.write(value, key)</span> {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

Пишет строку. `value` равное `null` удаляет.

### <span class="concord-new-field">Ключ не задан</span> {#persistentstore-no-key}

Без `key` ключом служит имя скрипта.

### <span class="concord-new-field">Пределы</span> {#persistentstore-limits}

Общий предел 8 MiB. Предел одного значения 4 MiB.

## <span class="concord-new-field">$notification.post</span> {#notification-post}

Отправляет уведомление.

```javascript
$notification.post("title", "subtitle", "body")
```

### <span class="concord-new-field">options как строка URL</span> {#notification-options-url}

`options` может быть строкой URL.

### <span class="concord-new-field">options как объект</span> {#notification-options-object}

`options` может быть объектом с этими ключами:

- `url`
- `open-url`
- `openUrl`

## <span class="concord-new-field">$httpClient</span> {#apis}

Скрипт сам делает HTTP-запросы.

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

### <span class="concord-new-field">Методы</span> {#httpclient-methods}

- `$httpClient.get`
- `$httpClient.post`
- `$httpClient.put`
- `$httpClient.delete`
- `$httpClient.head`
- `$httpClient.options`
- `$httpClient.patch`

Все методы выше имеют форму `(options, callback)`.

### <span class="concord-new-field">options как строка URL</span> {#httpclient-options-url}

`options` — строка URL.

### <span class="concord-new-field">options как объект</span> {#httpclient-options-object}

`options` — объект с этими ключами:

- `url`
- `headers`
- `body`
- `timeout`
- `'auto-redirect'`
- `'binary-mode'`
- `insecure`

### <span class="concord-new-field">body как объект</span> {#httpclient-body-object}

Объект `body` отправляется как JSON.

### <span class="concord-new-field">callback</span> {#httpclient-callback}

Обратный вызов — `callback(error, response, body)`. `response` содержит `status`, `statusCode` и `headers`.

### <span class="concord-new-field">binary-mode</span> {#httpclient-binary-mode}

При истинном `'binary-mode'` `body` — `Uint8Array`. Иначе это строка.

### <span class="concord-new-field">Перенаправления</span> {#httpclient-redirects}

Следует не более чем за 20 перенаправлениями.

### <span class="concord-new-field">timeout</span> {#httpclient-timeout}

`timeout` по умолчанию 5 секунд. Ниже 300 — в секундах; при 300 и выше — в миллисекундах.

## <span class="concord-new-field">$utils.ungzip</span> {#utils-ungzip}

Распаковывает байты gzip

```javascript
$utils.ungzip(data)
```

## <span class="concord-new-field">URL</span> {#url-object}

Разбор URL и параметры запроса

```javascript
new URL("https://api.example.com/")
```

## <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

Разбор URL и параметры запроса

```javascript
new URLSearchParams("a=1")
```

## <span class="concord-new-field">TextEncoder</span> {#textencoder}

Кодирование и декодирование UTF-8

```javascript
new TextEncoder()
```

## <span class="concord-new-field">TextDecoder</span> {#textdecoder}

Кодирование и декодирование UTF-8

```javascript
new TextDecoder()
```

## <span class="concord-new-field">btoa</span> {#btoa}

Кодирование и декодирование Base64

```javascript
btoa("text")
```

## <span class="concord-new-field">atob</span> {#atob}

Кодирование и декодирование Base64

```javascript
atob("dGV4dA==")
```

## <span class="concord-new-field">Объекты совместимости Quantumult X</span> {#quantumult}

Когда скрипт содержит любую из этих форм, у него также есть объекты формы Quantumult X:

- `$task.fetch`
- `$prefs.`
- `$notify(`

И он не содержит этих форм:

- `$httpClient`
- `$persistentStore`
- `$notification`

### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` возвращает Promise.

#### <span class="concord-new-field">Результат</span> {#task-fetch-result}

Результат содержит:

- `statusCode`
- `headers`
- `body`
- `bodyBytes`

#### <span class="concord-new-field">opts</span> {#task-fetch-opts}

- `opts.redirection`
- `opts['skip-cert-verify']`

Опции выше действуют.

### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

Чтение `$prefs`, как `$persistentStore`. Возвращает `undefined`, когда отсутствует.

### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("key")
```

Запись `$prefs`, как `$persistentStore`.

### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

Удаление `$prefs`, как `$persistentStore`.

### <span class="concord-new-field">$notify</span> {#notify}

`$notify(title, subtitle, message, options)`: как `$notification.post`.

```javascript
$notify("title", "subtitle", "message")
```
