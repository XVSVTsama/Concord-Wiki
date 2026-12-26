---
description: "MITM в Concord: API среды выполнения — объекты формы Quantumult X."
---

# Объекты совместимости Quantumult X {#quantumult}

Когда в исходном коде скрипта встречается любое из написаний `$task.fetch`, `$prefs.` или `$notify(`, а `$httpClient`, `$persistentStore` и `$notification` полностью отсутствуют, среда выполнения дополнительно внедряет объекты совместимости в стиле Quantumult X.

### $task.fetch {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` выполняет запрос и возвращает Promise; `request` может быть строкой URL или объектом параметров.

#### Результат {#task-fetch-result}

Promise разрешается объектом, содержащим `statusCode`, `headers`, `body` и `bodyBytes`, где `body` — текст в UTF-8, а `bodyBytes` — буфер исходных байтов.

#### opts {#task-fetch-opts}

В `request.opts` распознаются `redirection` и `skip-cert-verify`: установка первого в `false` отключает автоматические перенаправления, а истинное значение второго пропускает проверку сертификата.

### $prefs.valueForKey {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

Поведение совпадает с `$persistentStore.read`, но при отсутствии ключа возвращается `undefined`, а не `null`.

### $prefs.setValueForKey {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("value", "key")
```

Поведение совпадает с `$persistentStore.write`: значение записывается по соответствующему ключу.

### $prefs.removeAllValues {#prefs-removeallvalues}

```javascript
$prefs.removeAllValues()
```

Этот вызов не выполняет никакой очистки, всегда возвращает `false`, а существующие ключи и значения не удаляются.

### $prefs.removeValueForKey {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

Поведение совпадает с `$persistentStore.write(null, key)` — удаление указанного ключа.

### $notify {#notify}

```javascript
$notify("title", "subtitle", "message")
```

`$notify(title, subtitle, message, options)` имеет те же аргументы и тот же эффект, что и `$notification.post`.
