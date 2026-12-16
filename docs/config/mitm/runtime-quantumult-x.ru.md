---
description: "API среды выполнения MITM в Concord: объекты формы Quantumult X."
---

# <span class="concord-new-field">Объекты совместимости Quantumult X</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#quantumult}

Когда скрипт содержит любую из этих форм, у него также есть объекты формы Quantumult X: `$task.fetch`, `$prefs.`, `$notify(`. И он не содержит этих форм: `$httpClient`, `$persistentStore`, `$notification`

### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` возвращает Promise.

#### <span class="concord-new-field">Результат</span> {#task-fetch-result}

Результат содержит: `statusCode`, `headers`, `body`, `bodyBytes`

#### <span class="concord-new-field">opts</span> {#task-fetch-opts}

`opts.redirection`, `opts['skip-cert-verify']`. Опции выше действуют.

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

```javascript
$notify("title", "subtitle", "message")
```

`$notify(title, subtitle, message, options)`: как `$notification.post`.
