---
description: "Concord MITM: runtime API for Quantumult X form objects."
---

# Quantumult X compatibility objects {#quantumult}

When any one of `$task.fetch`, `$prefs.`, or `$notify(` appears in the script source, and `$httpClient`, `$persistentStore`, and `$notification` do not appear at all, the runtime additionally injects Quantumult X-style compatibility objects.

### $task.fetch {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` makes a request and returns a Promise; `request` may be a URL string or an options object.

#### Result {#task-fetch-result}

The Promise resolves to an object containing `statusCode`, `headers`, `body`, and `bodyBytes`, where `body` is UTF-8 text and `bodyBytes` is the raw byte buffer.

#### opts {#task-fetch-opts}

`redirection` and `skip-cert-verify` in `request.opts` are recognized: setting the former to `false` disables automatic redirection, and a truthy value of the latter skips certificate verification.

### $prefs.valueForKey {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

Behaves the same as `$persistentStore.read`, except that it returns `undefined` instead of `null` when the key does not exist.

### $prefs.setValueForKey {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("value", "key")
```

Behaves the same as `$persistentStore.write`, writing the value to the corresponding key.

### $prefs.removeAllValues {#prefs-removeallvalues}

```javascript
$prefs.removeAllValues()
```

This call performs no cleanup, always returns `false`, and existing keys and values are not deleted.

### $prefs.removeValueForKey {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

Behaves the same as `$persistentStore.write(null, key)`, deleting the specified key.

### $notify {#notify}

```javascript
$notify("title", "subtitle", "message")
```

`$notify(title, subtitle, message, options)` takes the same arguments and has the same effect as `$notification.post`.
