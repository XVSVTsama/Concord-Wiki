---
description: "MITM в Concord: API среды выполнения — $script, $environment, $argument, console, $persistentStore, $notification.post, $httpClient и служебные объекты."
---

# Глобальные объекты

## $script {#runtime-script}

```javascript
$script.name
```

Предоставляет поля `{name, type, startTime, sessionID, binaryBodyMode}`: `name` — имя скрипта, `type` — тип скрипта, `startTime` — временная метка Unix в секундах на момент начала выполнения, `sessionID` — идентификатор сеанса этого запуска, а `binaryBodyMode` показывает, передаётся ли тело в двоичном виде.

## $environment {#environment}

```javascript
$environment.system
```

Содержит `system`, `'surge-version'`, `'surge-build'`, `language` и `'device-model'`. `system` — имя текущей системы, остальные поля — фиксированные отображаемые значения: `'surge-version'` — `5.10.0`, `'surge-build'` — `3000`, `language` — `en`, `'device-model'` — пустая строка.

## $argument {#runtime-argument}

```javascript
$argument
```

Хранит значение, переданное в этой строке через `argument` или `argument-json`; если указано `argument-json=null`, `$argument` не определяется.

## console {#console}

```javascript
console.log($script.name)
```

Предоставляет пять методов вывода: `log`, `info`, `debug`, `warn` и `error`; при ручном запуске сохраняется не более 200 строк вывода.

## setTimeout {#settimeout}

```javascript
setTimeout(() => {}, 1000)
```

Выполняет обратный вызов через указанное число миллисекунд; возвращаемое значение можно передать в `clearTimeout`.

## clearTimeout {#cleartimeout}

```javascript
clearTimeout(timer)
```

## $persistentStore {#persistentstore}

Предоставляет хранилище «ключ-значение» для строк, сохраняемых между запусками.

### $persistentStore.read(key) {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

Читает строку, соответствующую указанному ключу; если ключ отсутствует, возвращает `null`.

### $persistentStore.write(value, key) {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

Записывает значение в виде строки по указанному ключу; когда `value` равен `null` (или `undefined`), ключ удаляется.

### Ключ не задан {#persistentstore-no-key}

Если `key` опущен, в качестве ключа используется имя текущего скрипта.

### Пределы {#persistentstore-limits}

Общий объём всех ключей и значений ограничен 8 MiB, а одно значение не может превышать 4 MiB.

## $notification.post {#notification-post}

```javascript
$notification.post("title", "subtitle", "body")
```

Отправляет системное уведомление; аргументы по порядку — заголовок, подзаголовок и текст.

### options как строка URL {#notification-options-url}

Четвёртым аргументом можно напрямую передать строку URL — она станет ссылкой, прикреплённой к уведомлению.

### options как объект {#notification-options-object}

Четвёртым аргументом можно также передать объект; ссылка для открытия читается из `url`, `open-url` или `openUrl`.

## $httpClient {#apis}

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

Позволяет скрипту самостоятельно выполнять HTTP-запросы.

### Методы {#httpclient-methods}

Предоставляет семь методов: `$httpClient.get`, `post`, `put`, `delete`, `head`, `options`, `patch`; все они вызываются в форме `(options, callback)`.

### options как строка URL {#httpclient-options-url}

Первым аргументом может быть непосредственно строка URL с целевым адресом.

### options как объект {#httpclient-options-object}

Первым аргументом может быть и объект, поддерживающий ключи `url`, `headers`, `body`, `timeout`, `'auto-redirect'`, `'binary-mode'` и `insecure`; `'auto-redirect'` включён по умолчанию, значение `false` запрещает автоматическое следование перенаправлениям, а истинное `insecure` отключает проверку TLS-сертификата.

### body как объект {#httpclient-body-object}

Если `body` является объектом, он сначала сериализуется в JSON, а затем отправляется; при отсутствии `Content-Type` автоматически добавляется `application/json`.

### callback {#httpclient-callback}

Сигнатура обратного вызова — `callback(error, response, body)`; при успешном запросе `error` равен `null`, а `response` предоставляет три поля: `status`, `statusCode` и `headers`.

### binary-mode {#httpclient-binary-mode}

Если `'binary-mode'` истинно, `body` в обратном вызове является `Uint8Array`, иначе — строкой.

### Перенаправления {#httpclient-redirects}

При автоматическом следовании перенаправлениям выполняется не более 20 переходов.

### timeout {#httpclient-timeout}

`timeout` по умолчанию равен 5 секундам и ограничивает весь ход запроса (включая TLS-рукопожатие с вышестоящим сервером); значения меньше 300 считаются секундами, а 300 и выше — миллисекундами.

## $utils.ungzip {#utils-ungzip}

```javascript
$utils.ungzip(data)
```

Распаковывает данные gzip в байты; входом может быть `ArrayBuffer` или представление над ним; при ошибке распаковки или превышении ограничения размера возвращает `null`.

## URL {#url-object}

```javascript
new URL("https://api.example.com/")
```

Предоставляет стандартный разбор URL и работу с параметрами запроса.

## URLSearchParams {#urlsearchparams}

```javascript
new URLSearchParams("a=1")
```

## TextEncoder {#textencoder}

```javascript
new TextEncoder()
```

Текстовый кодировщик, поддерживающий только UTF-8.

## TextDecoder {#textdecoder}

```javascript
new TextDecoder()
```

## btoa {#btoa}

```javascript
btoa("text")
```

Кодирует строку в строку Base64 по её байтам Latin1.

## atob {#atob}

```javascript
atob("dGV4dA==")
```
