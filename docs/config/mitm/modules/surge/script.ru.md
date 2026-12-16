# <span class="concord-new-title">Скрипты</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script}

Каждая строка — `имя = параметр,параметр,…`, с синтаксисом [Скриптов](../../script.md).

Строки входят в `mitm.script` конфигурации после её собственных строк, в порядке модулей, затем в порядке строк.

Пропуск этого раздела оставляет `mitm.script` конфигурации неизменным.

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
clean2 = type=HTTP-RESPONSE,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

Пропущенный или пустой `type` — `generic`, значения не зависят от регистра.

## <span class="concord-new-title">http-request</span> {#http-request}

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,script-path=https://cdn.test/check.js
```

Скрипт `type=http-request` выполняется перед отправкой запроса.

Выполняется первая строка, у которой совпадают и `pattern`, и условия заголовков.

### <span class="concord-new-title">`requires-body`</span>

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=check.js
check2 = type=http-request,pattern=^https://api\.example\.com/,requires-body=false,script-path=check.js
```

При `requires-body=true` он ждёт полное тело запроса.

Пропущенный или `false`, он выполняется при прибытии заголовков запроса.

### <span class="concord-new-title">Файл скрипта</span>

Файл скрипта задаётся [`script-path`](#script-path) в той же строке.

## <span class="concord-new-title">http-response</span> {#http-response}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

Скрипт `type=http-response` выполняется после возврата ответа, перед его передачей клиенту.

Выполняется первая строка, у которой совпадают и `pattern`, и условия заголовков.

### <span class="concord-new-title">`requires-body`</span>

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
clean2 = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

При `requires-body=true` он ждёт полное тело ответа.

Пропущенный или `false`, он выполняется при прибытии заголовков ответа.

### <span class="concord-new-title">Файл скрипта</span>

Файл скрипта задаётся [`script-path`](#script-path) в той же строке.

## <span class="concord-new-title">cron</span> {#cron}

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Скрипт `type=cron` выполняется по расписанию выражения cron `cronexp` в той же строке, в местном времени.

Трафик его не запускает.

### <span class="concord-new-title">`cronexp` и `script-path`</span>

`cronexp` определяет, когда он выполняется.

[`script-path`](#script-path) определяет, какой файл скрипта выполняется.

### <span class="concord-new-title">Ручной запуск</span>

Скрипт `cron` также может быть запущен вручную по имени хостом.

## <span class="concord-new-title">event</span> {#event}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
```

Скрипт `type=event` выполняется, когда происходит событие, названное [`event-name`](#event-name) в той же строке.

Трафик его не запускает.

### <span class="concord-new-title">Ручной запуск</span>

Скрипт `event` также может быть запущен вручную по имени хостом.

## <span class="concord-new-title">generic</span> {#generic}

```text
[Script]
tool = type=generic,script-path=tool.js
tool2 = script-path=tool.js
tool3 = type=,script-path=tool.js
```

Скрипт `type=generic` выполняется, когда хост запускает его вручную по имени.

### <span class="concord-new-title">`type` пропущен или пуст</span>

Строка скрипта с пропущенным или пустым `type` также является `generic`.

### <span class="concord-new-title">Условия запуска</span>

Этот тип не несёт условия запуска от:

- `pattern`
- `cronexp`
- `event-name`

## <span class="concord-new-title">rule</span> {#rule}

```text
[Script]
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

Скрипт `type=rule` выполняется, когда правило [`SCRIPT`](rule.md#script) ссылается на него по имени.

Он отвечает, совпадает ли это правило.

### <span class="concord-new-title">Форма ссылки</span>

```text
[Rule]
SCRIPT,pick,Proxy
```

Форма ссылки — `SCRIPT,<имя>,<политика>`.

Политика правила определяет исходящее соединение при совпадении, а сам скрипт политики не несёт.

## <span class="concord-new-title">dns</span> {#dns}

```text
[Script]
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

Скрипт `type=dns` выполняется, когда цель `script:<имя>` в [`[Host]`](host.md#script-target) ссылается на него по имени.

Он отвечает за разрешение этого домена.

### <span class="concord-new-title">Ссылка и файл скрипта</span>

Ссылка определяет, какой домен разрешает скрипт.

Файл скрипта задаётся [`script-path`](#script-path) в той же строке.

## <span class="concord-new-title">event-name</span> {#event-name}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
net2 = type=event,event-name=engine-started,script-path=net.js
net3 = type=event,event-name=profile-reloaded,script-path=net.js
```

Событие, по которому выполняется скрипт `event`, одно из:

- `network-changed`: изменение сети
- `engine-started`: запуск движка
- `profile-reloaded`: перезагрузка конфигурации

### <span class="concord-new-title">Область</span>

`event-name` определяет только событие запуска скриптов `event`.

Другие типы им не запускаются.

## <span class="concord-new-title">enable</span> {#enable}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

При `enable=false` (`false` без учёта регистра) скрипт в этой строке не выполняется.

### <span class="concord-new-title">Другие значения и пропуск</span>

При любом другом значении или при пропуске `enable` скрипт выполняется по своему `type`.

### <span class="concord-new-title">С `enabled`</span>

Когда этот ключ или [`enabled`](#enabled) равен `false`, скрипт не выполняется.

## <span class="concord-new-title">enabled</span> {#enabled}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

При `enabled=false` (`false` без учёта регистра) скрипт в этой строке не выполняется.

### <span class="concord-new-title">Другие значения и пропуск</span>

При любом другом значении или при пропуске `enabled` скрипт выполняется по своему `type`.

### <span class="concord-new-title">С `enable`</span>

Когда этот ключ или [`enable`](#enable) равен `false`, скрипт не выполняется.

## <span class="concord-new-title">script-path</span> {#script-path}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Файл скрипта, который выполняется для этой строки.

### <span class="concord-new-title">URL</span>

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

`script-path`, записанный как URL, загружается в фоне.

### <span class="concord-new-title">Относительный путь</span>

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

`script-path`, записанный как относительный путь, берёт соответствующий файл в `attachments`.

### <span class="concord-new-title">С `type`</span>

`script-path` независим от `type`.

`type` определяет, когда он выполняется, `script-path` — какой файл выполняется.
