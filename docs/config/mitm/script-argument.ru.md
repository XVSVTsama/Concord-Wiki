---
description: "Параметры скриптов MITM в Concord: script-path, timeout, argument и argument-json."
---

# <span class="concord-new-title">script-path / timeout / argument / argument-json</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-field">script-path</span> {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

Путь файла скрипта, выполняющегося при выполнении строки, обязателен, относительно каталога ресурсов (`mitm/resources/` под домашним каталогом). В строках модулей здесь можно записать удалённый URL, см. [модули](modules/index.md).

## <span class="concord-new-field">timeout</span> {#timeout}

Время ожидания одного выполнения в секундах, допустима дробная часть, значение положительное, по умолчанию `5` секунд. Выполнения всех типов ограничены этим значением. Типы HTTP, `rule` и `dns` — не более `60` секунд; `cron`, `event` и `generic` — не более `3600` секунд; большее считается как предел, ожидание перед запуском входит в тайм-аут.

#### <span class="concord-new-field">http-request</span> {#timeout-http-request}

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">http-response</span> {#timeout-http-response}

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">rule</span> {#timeout-rule}

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### <span class="concord-new-field">dns</span> {#timeout-dns}

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### <span class="concord-new-field">cron</span> {#timeout-cron}

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### <span class="concord-new-field">event</span> {#timeout-event}

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### <span class="concord-new-field">generic</span> {#timeout-generic}

```text
a = type=generic,timeout=3600,script-path=a.js
```

## <span class="concord-new-field">argument</span> {#argument}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

Строковый аргумент, передаваемый скрипту, скрипт читает его как `$argument`.

## <span class="concord-new-field">argument-json</span> {#argument-json}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

Параметр JSON, передаваемый скрипту и читаемый как `$argument`.

### <span class="concord-new-field">Тип</span> {#argument-json-types}

Тип `$argument` соответствует JSON: объект, массив, число, логическое значение, строка

### <span class="concord-new-field">Записан вместе с argument</span> {#argument-json-with-argument}

Когда записан вместе с `argument`, `$argument` берёт значение `argument-json`.

### <span class="concord-new-field">argument-json=null</span> {#argument-json-null}

При `argument-json=null` `$argument` не появляется.
