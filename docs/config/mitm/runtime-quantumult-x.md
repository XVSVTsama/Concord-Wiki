---
description: "Concord MITM 运行时 API：Quantumult X 形式的对象。"
---

# Quantumult X 兼容对象 {#quantumult}

当脚本源码中出现 `$task.fetch`、`$prefs.` 或 `$notify(` 中任意一种写法，并且完全没有出现 `$httpClient`、`$persistentStore` 和 `$notification` 时，运行环境会额外注入 Quantumult X 风格的兼容对象。

### $task.fetch {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` 发起请求并返回 Promise；`request` 可以给 URL 字符串或选项对象。

#### 结果 {#task-fetch-result}

Promise 兑现为包含 `statusCode`、`headers`、`body` 和 `bodyBytes` 的对象，其中 `body` 是 UTF-8 文本，`bodyBytes` 是原始字节缓冲区。

#### opts {#task-fetch-opts}

`request.opts` 中的 `redirection` 和 `skip-cert-verify` 会被识别：前者设为 `false` 可关闭自动重定向，后者为真时跳过证书校验。

### $prefs.valueForKey {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

行为等同于 `$persistentStore.read`，但键不存在时返回 `undefined` 而不是 `null`。

### $prefs.setValueForKey {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("value", "key")
```

行为等同于 `$persistentStore.write`，把值写入对应键。

### $prefs.removeAllValues {#prefs-removeallvalues}

```javascript
$prefs.removeAllValues()
```

该调用不会执行任何清理操作，固定返回 `false`，已有键值不会被删除。

### $prefs.removeValueForKey {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

行为等同于 `$persistentStore.write(null, key)`，删除指定键。

### $notify {#notify}

```javascript
$notify("title", "subtitle", "message")
```

`$notify(title, subtitle, message, options)` 的参数和效果与 `$notification.post` 相同。
