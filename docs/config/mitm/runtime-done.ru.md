---
description: "MITM в Concord: API среды выполнения — формы результата $done."
---

# $done {#done}

`$done(value)` завершает скрипт и передаёт результат; способ интерпретации `value` зависит от типа скрипта; действует только первый вызов, последующие вызовы игнорируются.

В HTTP-скриптах строка, переданная напрямую в `$done`, возвращается как тело; объект обрабатывается по полям `status`, `headers`, `body`, `bodyBytes` и т. п., где `body` может быть строкой, `ArrayBuffer` или представлением над ним. Для скриптов, не являющихся HTTP-скриптами, значение, переданное в `$done`, сохраняется в виде JSON-сериализации.

`rule` и `dns` должны возвращать описанный ниже объект с полями, тогда как `cron`, `event` и `generic` могут возвращать любое значение JSON.

Каждый запуск скрипта может обращаться к следующим глобальным объектам:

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

`$argument` появляется только тогда, когда объявлен `argument` или `argument-json`, а разобранный результат не равен `null`; при передаче пустой строки он всё равно появляется. `$request` используется HTTP- и `rule`-скриптами, `$response` встречается только в скриптах ответа HTTP, `$cronexp` относится к скриптам по расписанию, `$event` — к скриптам событий, `$domain` — к DNS-скриптам, а `$trigger` предоставляется только при ручном запуске.

### http-request {#done-http-request}

#### $done({}) {#done-request-empty}

```javascript
$done({})
```

Возврат пустого объекта означает, что изменений нет, и запрос отправляется наверх как есть.

#### $done({url, headers, body}) {#done-request-object}

```javascript
$done({url, headers, body})
```

Возвращённым объектом обновляются URL запроса, заголовки запроса и тело запроса; можно также указать `path`, чтобы изменить только путь и строку запроса.

#### $done("body") {#done-request-body}

```javascript
$done("body")
```

При прямом возврате строки она становится новым телом запроса.

#### $done({response: {status, headers, body}}) {#done-request-response}

```javascript
$done({response: {status, headers, body}})
```

На этапе запроса можно сразу сформировать ответ и вернуть его, не обращаясь к вышестоящему серверу; `status`, `headers` и `body` помещаются в `response`, причём эти поля можно записать и прямо в объекте верхнего уровня.

#### $done({abort: true}) {#done-request-abort}

```javascript
$done({abort: true})
```

Установка `abort: true` прерывает этот запрос.

### http-response {#done-http-response}

#### $done({}) {#done-response-empty}

```javascript
$done({})
```

Пустой объект означает, что ответ не изменяется, и исходный ответ как обычно возвращается клиенту.

#### $done({status, headers, body, trailers}) {#done-response-object}

```javascript
$done({status, headers, body, trailers})
```

Возвращённым объектом перезаписываются код состояния, заголовки ответа, тело ответа и трейлеры; помимо числа, `status` может быть строкой вроде `"HTTP/1.1 404 Not Found"`, из которой при разборе берётся трёхзначный код состояния.

#### $done("body") {#done-response-body}

```javascript
$done("body")
```

При прямом возврате строки только тело ответа заменяется этой строкой.

#### $done({abort: true}) {#done-response-abort}

```javascript
$done({abort: true})
```

Установка `abort: true` прерывает этот ответ.

### rule {#done-rule}

```javascript
$done({matched: true})
```

Скрипт должен вернуть объект с логическим значением `matched`, показывающим, сработало ли правило.

### dns {#done-dns}

```javascript
$done({address: "1.2.3.4"})
```

#### address {#done-dns-address}

С помощью `{address: "IP"}` вернуть один разрешённый адрес.

#### addresses {#done-dns-addresses}

С помощью `{addresses: ["IP1", "IP2"]}` вернуть несколько адресов сразу.

#### ttl {#done-dns-ttl}

В результат можно добавить поле `ttl`; единица измерения — секунды, значение должно быть положительным.

#### server {#done-dns-server}

С помощью `{server}` указать, какому вышестоящему DNS-серверу передать обработку; можно записать IP или `IP:порт`, при отсутствии порта используется 53.

#### servers {#done-dns-servers}

С помощью `{servers: [...]}` предоставить несколько вышестоящих DNS-серверов; формат каждого элемента такой же, как у `server`.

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
