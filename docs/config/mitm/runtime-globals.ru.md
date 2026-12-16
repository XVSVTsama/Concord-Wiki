---
description: "API среды выполнения MITM в Concord: $script, $environment, $argument, console, $persistentStore, $notification.post, $httpClient и служебные объекты."
---

# <span class="concord-new-title">$script / $environment / $argument / console / $persistentStore / $notification.post / $httpClient / $utils.ungzip / URL / TextEncoder / btoa / atob</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-field">$script</span> {#runtime-script}

```javascript
$script.name
```

`{name, type, startTime, sessionID, binaryBodyMode}`; `startTime` — момент начала в секундах Unix

## <span class="concord-new-field">$environment</span> {#environment}

```javascript
$environment.system
```

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

## <span class="concord-new-field">$argument</span> {#runtime-argument}

```javascript
$argument
```

Значение `argument` или `argument-json` этой строки; при `argument-json=null` отсутствует

## <span class="concord-new-field">console</span> {#console}

```javascript
console.log($script.name)
```

`log/info/debug/warn/error`; при ручном запуске сохраняется не более 200 строк

## <span class="concord-new-field">setTimeout</span> {#settimeout}

```javascript
setTimeout(() => {}, 1000)
```

Обратные вызовы по таймеру

## <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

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

```javascript
$notification.post("title", "subtitle", "body")
```

Отправляет уведомление.

### <span class="concord-new-field">options как строка URL</span> {#notification-options-url}

`options` может быть строкой URL.

### <span class="concord-new-field">options как объект</span> {#notification-options-object}

`options` может быть объектом с этими ключами: `url`, `open-url`, `openUrl`

## <span class="concord-new-field">$httpClient</span> {#apis}

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

Скрипт сам делает HTTP-запросы.

### <span class="concord-new-field">Методы</span> {#httpclient-methods}

`$httpClient.get`, `$httpClient.post`, `$httpClient.put`, `$httpClient.delete`, `$httpClient.head`, `$httpClient.options`, `$httpClient.patch`. Все методы выше имеют форму `(options, callback)`.

### <span class="concord-new-field">options как строка URL</span> {#httpclient-options-url}

`options` — строка URL.

### <span class="concord-new-field">options как объект</span> {#httpclient-options-object}

`options` — объект с этими ключами: `url`, `headers`, `body`, `timeout`, `'auto-redirect'`, `'binary-mode'`, `insecure`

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

```javascript
$utils.ungzip(data)
```

Распаковывает байты gzip

## <span class="concord-new-field">URL</span> {#url-object}

```javascript
new URL("https://api.example.com/")
```

Разбор URL и параметры запроса

## <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

```javascript
new URLSearchParams("a=1")
```

## <span class="concord-new-field">TextEncoder</span> {#textencoder}

```javascript
new TextEncoder()
```

Кодирование и декодирование UTF-8

## <span class="concord-new-field">TextDecoder</span> {#textdecoder}

```javascript
new TextDecoder()
```

## <span class="concord-new-field">btoa</span> {#btoa}

```javascript
btoa("text")
```

Кодирование и декодирование Base64

## <span class="concord-new-field">atob</span> {#atob}

```javascript
atob("dGV4dA==")
```
