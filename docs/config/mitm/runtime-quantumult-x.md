---
description: "Concord MITM 运行时 API：Quantumult X 形式的对象。"
---

# <span class="concord-new-field">Quantumult X 兼容对象</span> <span class="concord-new-badge">✦ Concord 新增</span> {#quantumult}

脚本中写有以下任一形式时，脚本中另有 Quantumult X 形式的对象：`$task.fetch`、`$prefs.`、`$notify(`。同时未写以下形式：`$httpClient`、`$persistentStore`、`$notification`

### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` 返回 Promise。

#### <span class="concord-new-field">结果</span> {#task-fetch-result}

结果含：`statusCode`、`headers`、`body`、`bodyBytes`

#### <span class="concord-new-field">opts</span> {#task-fetch-opts}

`opts.redirection`、`opts['skip-cert-verify']`。以上选项生效。

### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

同 `$persistentStore` 的读。读不到时返回 `undefined`。

### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("value", "key")
```

同 `$persistentStore` 的写。

### <span class="concord-new-field">$prefs.removeAllValues</span> {#prefs-removeallvalues}

```javascript
$prefs.removeAllValues()
```

无操作，始终返回 `false`，不会删除任何值。

### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

同 `$persistentStore` 的删除。

### <span class="concord-new-field">$notify</span> {#notify}

```javascript
$notify("title", "subtitle", "message")
```

`$notify(title, subtitle, message, options)`：同 `$notification.post`。
