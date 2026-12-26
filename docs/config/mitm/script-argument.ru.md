---
description: "Параметры скриптов MITM в Concord: script-path, timeout, argument и argument-json."
---

# Параметры скрипта

## script-path {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

Обязательный параметр, указывающий расположение файла скрипта, читаемого при выполнении строки; путь задаётся относительно каталога ресурсов (`mitm/resources/` в домашнем каталоге). В строке модуля здесь можно указать удалённый URL напрямую; способ обработки см. в разделе [модули](modules/index.md).

## timeout {#timeout}

Тайм-аут одного запуска скрипта в секундах; допускаются положительные дробные значения, по умолчанию `5` секунд. Все типы скриптов ограничены этим значением: типы HTTP, `rule` и `dns` — не более `60` секунд, `cron`, `event` и `generic` — не более `3600` секунд; превышение обрезается до соответствующего предела. Время ожидания слота параллельного выполнения перед запуском также засчитывается в тайм-аут.

#### http-request {#timeout-http-request}

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### http-response {#timeout-http-response}

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### rule {#timeout-rule}

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### dns {#timeout-dns}

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### cron {#timeout-cron}

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### event {#timeout-event}

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### generic {#timeout-generic}

```text
a = type=generic,timeout=3600,script-path=a.js
```

## argument {#argument}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

Передаёт скрипту строковый аргумент; скрипт получает это значение через `$argument`.

## argument-json {#argument-json}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

Передаёт скрипту аргумент в формате JSON; разобранное значение помещается в `$argument`.

### Тип {#argument-json-types}

`$argument` сохраняет соответствующий тип данных JSON и может быть объектом, массивом, числом, логическим значением или строкой.

### Записан вместе с argument {#argument-json-with-argument}

Если одновременно указаны `argument` и `argument-json`, используется значение, разобранное из `argument-json`.

### argument-json=null {#argument-json-null}

При `argument-json=null` переменная `$argument` в скрипте не определяется.
