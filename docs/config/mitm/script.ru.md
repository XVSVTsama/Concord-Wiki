---
description: "Скрипты MITM в Concord: параметры строк скриптов, типы http-request/http-response/rule/dns/cron/event и старые строки."
---

# <span class="concord-new-title">Скрипты</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

Скрипты обрабатывают запросы и ответы. `clean.js` находится в каталоге ресурсов (`mitm/resources/` под домашним каталогом). Когда имя хоста HTTPS находится в списке [`hostname`](hostname.md#hostname) и устройство доверяет CA, скрипт читает расшифрованное содержимое.

## <span class="concord-new-field">requires-body=true</span> {#intro-requires-body-true}

Скрипт выполняется после того, как придёт полное тело ответа.

## <span class="concord-new-field">requires-body=false</span> {#intro-requires-body-false}

Скрипт выполняется, когда приходят заголовки ответа. `$response.body` не появляется.

## <span class="concord-new-field">$done</span> {#intro-done}

```javascript
$done({})
```

`$done(...)` даёт результат выполнения. `$done({})` означает отсутствие изменений, и ответ достигает клиента.

## <span class="concord-new-field">`clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js`</span> {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### <span class="concord-new-field">Имя опущено</span> {#script-line-name-omitted}

Имя можно опустить. Тогда именем служит имя файла скрипта.

### <span class="concord-new-field">Регистр имён параметров</span> {#script-line-parameter-case}

Имена параметров нечувствительны к регистру.

### <span class="concord-new-field">Кавычки</span> {#script-line-quotes}

Значения с пробелами заключаются в кавычки.

### <span class="concord-new-field">Разделение запятыми</span> {#script-line-commas}

```text
clean = type=http-response,pattern=^https://api\.example\.com/.{1,2},script-path=clean.js
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### <span class="concord-new-field">Один параметр несколько раз</span> {#script-line-duplicate-parameters}

Когда один параметр записан несколько раз, действует последний.

- [type](script-type.md)
- [script-path / timeout / argument / argument-json](script-argument.md)
- [pattern / request-head / response-head](script-pattern.md)
- [requires-body / binary-body-mode / full-header-mode / max-size](script-body.md)
- [cronexp / event-name / tag](script-cron-event.md)
- [`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`](script-legacy.md)
