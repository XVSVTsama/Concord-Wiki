---
description: "Concord MITM runtime API: Quantumult X form objects."
---

# <span class="concord-new-field">Quantumult X compatibility objects</span> <span class="concord-new-badge">✦ New in Concord</span> {#quantumult}

When a script contains any of these forms, it also has Quantumult X form objects: `$task.fetch`, `$prefs.`, `$notify(`. And it does not contain these forms: `$httpClient`, `$persistentStore`, `$notification`

### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` returns a Promise.

#### <span class="concord-new-field">Result</span> {#task-fetch-result}

The result holds: `statusCode`, `headers`, `body`, `bodyBytes`

#### <span class="concord-new-field">opts</span> {#task-fetch-opts}

`opts.redirection`, `opts['skip-cert-verify']`. The options above take effect.

### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

The read of `$prefs`, as `$persistentStore`. Returns `undefined` when absent.

### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("key")
```

The write of `$prefs`, as `$persistentStore`.

### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

The delete of `$prefs`, as `$persistentStore`.

### <span class="concord-new-field">$notify</span> {#notify}

```javascript
$notify("title", "subtitle", "message")
```

`$notify(title, subtitle, message, options)`: as `$notification.post`.
