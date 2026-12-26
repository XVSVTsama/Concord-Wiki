---
description: "Скрипты MITM в Concord: параметры строк скриптов, типы http-request/http-response/rule/dns/cron/event и устаревшие строки."
---

# Скрипты {#script}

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

Скрипты могут обрабатывать HTTP-запросы и ответы, а также поддерживают типы rule, DNS, cron и event. Файл `clean.js` из примера читается из каталога ресурсов (`mitm/resources/` в домашнем каталоге). HTTPS-скрипт может читать расшифрованное содержимое запроса или ответа, только если целевой хост указан в [`hostname`](hostname.md#hostname) и устройство доверяет CA.

## requires-body=true {#intro-requires-body-true}

При включённом `requires-body` скрипт выполняется только после полного чтения тела и может читать тело через `$response.body` или `$request.body`.

## requires-body=false {#intro-requires-body-false}

При отключённом `requires-body` (значение по умолчанию) скрипт выполняется, как только приходят заголовки ответа; `$response.body` (а в скрипте запроса — `$request.body`) не появляется.

## $done {#intro-done}

```javascript
$done({})
```

Скрипт передаёт результат через `$done(...)`. Вызов `$done({})` означает отсутствие изменений, и ответ напрямую передаётся клиенту.

## `clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js` {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### Имя опущено {#script-line-name-omitted}

Имя слева от знака равенства можно опустить; тогда именем автоматически становится имя файла из пути к скрипту.

### Регистр имён параметров {#script-line-parameter-case}

Имена параметров, как и `type`, нечувствительны к регистру.

### Кавычки {#script-line-quotes}

Значение с пробелами или запятой заключается в кавычки; запятые внутри кавычек, классов символов или фигурных скобок не считаются разделителями.

### Разделение запятыми {#script-line-commas}

```text
clean = type=http-response,pattern=^https://api\.example\.com/.{1,2},script-path=clean.js
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### Один параметр несколько раз {#script-line-duplicate-parameters}

Если один и тот же параметр указан несколько раз, последующее значение перекрывает предыдущее и действует только последнее записанное значение.

- [type](script-type.md)
- [Параметры скрипта](script-argument.md)
- [Условия сопоставления](script-pattern.md)
- [Параметры выполнения](script-body.md)
- [Расписание и идентификаторы](script-cron-event.md)
- [`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`](script-legacy.md)
