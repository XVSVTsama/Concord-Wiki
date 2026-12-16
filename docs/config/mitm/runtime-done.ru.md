---
description: "API среды выполнения MITM в Concord: формы результата $done."
---

# <span class="concord-new-field">$done</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#done}

`$done(value)` завершает запуск и даёт результат в форме, зависящей от типа. Берётся результат первого вызова.

строка, `ArrayBuffer` или его представление, объект, как тело JSON

Не-HTTP типы отвечают любым значением JSON.

У всех типов скриптов есть эти объекты:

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

`$request`, `$response`, `$cronexp`, `$event`, `$trigger`, только ручные запуски, `$domain`, только `dns`

### <span class="concord-new-field">http-request</span> {#done-http-request}

#### <span class="concord-new-field">$done({})</span> {#done-request-empty}

```javascript
$done({})
```

Без изменений, запрос отправляется как обычно

#### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

```javascript
$done({url, headers, body})
```

Изменить URL, заголовки запроса, тело запроса; `path` может заменить `url` и изменить только путь

#### <span class="concord-new-field">$done("body")</span> {#done-request-body}

```javascript
$done("body")
```

Изменить только тело запроса

#### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

```javascript
$done({response: {status, headers, body}})
```

Не отправлять запрос, сразу ответить этим ответом; `status` и остальное можно также писать на верхнем уровне

#### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

```javascript
$done({abort: true})
```

Прервать запрос

### <span class="concord-new-field">http-response</span> {#done-http-response}

#### <span class="concord-new-field">$done({})</span> {#done-response-empty}

```javascript
$done({})
```

Без изменений, ответ как обычно передаётся клиенту

#### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

```javascript
$done({status, headers, body, trailers})
```

Изменить код статуса, заголовки ответа, тело ответа, хвосты; `status` можно также писать строкой вида `"HTTP/1.1 404 Not Found"`

#### <span class="concord-new-field">$done("body")</span> {#done-response-body}

```javascript
$done("body")
```

Изменить только тело ответа

#### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

```javascript
$done({abort: true})
```

Прервать ответ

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
