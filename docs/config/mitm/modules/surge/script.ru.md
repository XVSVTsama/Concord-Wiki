# <span class="concord-new-title">Скрипты</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script}

Каждая строка — `имя = параметр,параметр,…`, с синтаксисом
раздела [Скрипты](../../script.md). Строки входят в
`mitm.script` конфигурации после её собственных строк, по
порядку модулей и затем строк. Пропуск этого раздела оставляет
`mitm.script` конфигурации неизменным.

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

Значения `type` следующие; пропущенный или пустой `type` —
`generic`, значения не зависят от регистра:

| Тип | Примечание |
|---|---|
| `http-request`, `http-response` | Перед отправкой запроса или после возвращения ответа, когда `pattern` совпадает |
| `cron` | Выполняется по расписанию `cronexp` |
| `event` | Выполняется, когда происходит событие |
| `generic` | Выполняется вручную хостом |
| `rule` | Отвечает, совпадает ли, когда на него ссылается правило `SCRIPT` |
| `dns` | Отвечает разрешением, когда на него ссылается `script:` в `[Host]` |

## <span class="concord-new-field">Скрипты HTTP-запросов (http-request)</span> {#http-request}

```text
[Script]
check = type=http-request,pattern=^https://api\.example\.com/,script-path=https://cdn.test/check.js
```

Скрипт `type=http-request` выполняется перед отправкой
запроса; выполняется первая строка, у которой совпадают и
`pattern`, и условия заголовков. При `requires-body=true` он
ждёт полное тело запроса; без него или при `false` выполняется
при прибытии заголовков запроса. Файл скрипта задаёт
[`script-path`](#script-path) в той же строке.

## <span class="concord-new-field">Скрипты HTTP-ответов (http-response)</span> {#http-response}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

Скрипт `type=http-response` выполняется после возвращения
ответа, перед его передачей клиенту; выполняется первая
строка, у которой совпадают и `pattern`, и условия
заголовков. При `requires-body=true` он ждёт полное тело
ответа; без него или при `false` выполняется при прибытии
заголовков ответа. Файл скрипта задаёт
[`script-path`](#script-path) в той же строке.

## <span class="concord-new-field">Скрипты по расписанию (cron)</span> {#cron}

```text
[Script]
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Скрипт `type=cron` выполняется по расписанию выражения cron
`cronexp` в той же строке, по местному времени; трафик его не
запускает. `cronexp` определяет, когда он выполняется, а
[`script-path`](#script-path) — какой файл скрипта
выполняется. Скрипт `cron` хост также может выполнить вручную
по имени.

## <span class="concord-new-field">Скрипты событий (event)</span> {#event}

```text
[Script]
net = type=event,event-name=network-changed,script-path=net.js
```

Скрипт `type=event` выполняется, когда происходит событие,
названное [`event-name`](#event-name) в той же строке;
трафик его не запускает. Скрипт `event` хост также может
выполнить вручную по имени.

## <span class="concord-new-field">Универсальные скрипты (generic)</span> {#generic}

```text
[Script]
tool = type=generic,script-path=tool.js
```

Скрипт `type=generic` выполняется, когда хост выполняет его
вручную по имени. Строка скрипта с пропущенным или пустым
`type` — также `generic`. Этот тип не несёт условия запуска
от `pattern`, `cronexp` или `event-name`.

## <span class="concord-new-field">Скрипты правил (rule)</span> {#rule}

```text
[Script]
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

Скрипт `type=rule` выполняется, когда правило
[`SCRIPT`](rule.md#script) ссылается на него по имени, и
отвечает, совпадает ли это правило. Форма ссылки —
`SCRIPT,<имя>,<политика>`; политика правила определяет
исходящий при совпадении, а сам скрипт политики не несёт.

## <span class="concord-new-field">Скрипты разрешения DNS (dns)</span> {#dns}

```text
[Script]
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

Скрипт `type=dns` выполняется, когда цель
`script:<имя>` в [`[Host]`](host.md#script-target) ссылается
на него по имени, и отвечает разрешением этого домена. Ссылка
определяет, какой домен разрешает скрипт; файл скрипта задаёт
[`script-path`](#script-path) в той же строке.

## <span class="concord-new-field">Имя события (event-name)</span> {#event-name}

```text
[Script]
net = type=event,event-name=engine-started,script-path=net.js
```

Событие, по которому выполняется скрипт `event`, одно из
`network-changed`, `engine-started` и `profile-reloaded`:
изменение сети, запуск движка и перезагрузка конфигурации.
`event-name` определяет только событие запуска скриптов
`event`; другие типы им не запускаются.

## <span class="concord-new-field">Переключатель включения скрипта (enable)</span> {#enable}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

При `enable=false` (`false` без учёта регистра) скрипт в этой
строке не выполняется. При любом другом значении или при
пропуске `enable` скрипт выполняется по своему `type`. Когда
этот ключ или [`enabled`](#enabled) равен `false`, скрипт не
выполняется.

## <span class="concord-new-field">Переключатель включения скрипта (enabled)</span> {#enabled}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

При `enabled=false` (`false` без учёта регистра) скрипт в
этой строке не выполняется. При любом другом значении или при
пропуске `enabled` скрипт выполняется по своему `type`. Когда
этот ключ или [`enable`](#enable) равен `false`, скрипт не
выполняется.

## <span class="concord-new-field">Путь к файлу скрипта (script-path)</span> {#script-path}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Файл скрипта, выполняющийся для этой строки. `script-path`,
записанный как URL, загружается в фоне; записанный как
относительный путь, файл скрипта — соответствующий файл в
`attachments`. `script-path` независим от `type`: `type`
определяет, когда выполняется, `script-path` — какой файл
выполняется.
