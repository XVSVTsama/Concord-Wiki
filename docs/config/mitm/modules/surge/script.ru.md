# <span class="concord-new-title">Скрипты</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script}

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
clean2 = type=HTTP-RESPONSE,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
```

Строки попадают в `mitm.script` конфигурации после её собственных строк, модули по порядку модулей, строки по порядку строк, пропуск раздела оставляет `mitm.script` конфигурации без изменений; пропущенный или пустой `type` означает `generic`, значения без учёта регистра, а файл скрипта задаёт [`script-path`](#script-path) той же строки.

## <span class="concord-new-title">http-request</span> {#http-request}

```text
check = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=check.js
check2 = type=http-request,pattern=^https://api\.example\.com/,requires-body=false,script-path=check.js
```

Запускается перед отправкой запроса, выполняется первая строка, у которой совпали и `pattern`, и условия заголовков; `requires-body=true` ждёт полное тело запроса, пропуск или `false` запускает при приходе заголовков запроса.

## <span class="concord-new-title">http-response</span> {#http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
clean2 = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Запускается после возвращения ответа и перед передачей клиенту, выполняется первая строка, у которой совпали и `pattern`, и условия заголовков; `requires-body=true` ждёт полное тело ответа, пропуск или `false` запускает при приходе заголовков ответа.

## <span class="concord-new-title">cron</span> {#cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Запускается по расписанию в местном времени по cron-выражению `cronexp` той же строки, трафиком не запускается, а также может запускаться хостом вручную по имени.

## <span class="concord-new-title">event</span> {#event}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

Запускается при наступлении события, названного [`event-name`](#event-name) той же строки, трафиком не запускается, а также может запускаться хостом вручную по имени.

## <span class="concord-new-title">generic</span> {#generic}

```text
tool = type=generic,script-path=tool.js
tool2 = script-path=tool.js
tool3 = type=,script-path=tool.js
```

Запускается при ручном запуске хостом по имени, строка скрипта с пропущенным или пустым `type` также является `generic`; у этого типа нет условия запуска (`pattern`, `cronexp`, `event-name`).

## <span class="concord-new-title">rule</span> {#rule}

```text
pick = type=rule,script-path=pick.js
[Rule]
SCRIPT,pick,Proxy
```

Запускается при ссылке по имени из правила [`SCRIPT`](rule.md#script), скрипт отвечает, совпадает ли это правило; политика правила определяет исходящее при совпадении, у самого скрипта политики нет.

## <span class="concord-new-title">dns</span> {#dns}

```text
resolve = type=dns,script-path=resolve.js
[Host]
api.example.com = script:resolve
```

Запускается при ссылке по имени из цели `script:<имя>` раздела [`[Host]`](host.md#script-target), скрипт отвечает результат разрешения этого домена, ссылка определяет только, какой домен разрешает скрипт.

## <span class="concord-new-title">event-name</span> {#event-name}

```text
net = type=event,event-name=network-changed,script-path=net.js
net2 = type=event,event-name=engine-started,script-path=net.js
net3 = type=event,event-name=profile-reloaded,script-path=net.js
```

Имя события, по которому запускается скрипт `event` (`network-changed` — изменение сети, `engine-started` — запуск движка, `profile-reloaded` — перезагрузка конфигурации), определяет только событие запуска скриптов `event`, другие типы им не запускаются.

## <span class="concord-new-title">enable</span> {#enable}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,enable=false,script-path=clean.js
```

При `enable=false` (`false` без учёта регистра) скрипт этой строки не запускается, при другом значении или пропуске запускается по своему `type`; если этот ключ или [`enabled`](#enabled) равен `false`, скрипт не запускается.

## <span class="concord-new-title">enabled</span> {#enabled}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,enabled=false,script-path=clean.js
```

При `enabled=false` (`false` без учёта регистра) скрипт этой строки не запускается, при другом значении или пропуске запускается по своему `type`; если этот ключ или [`enable`](#enable) равен `false`, скрипт не запускается.

## <span class="concord-new-title">script-path</span> {#script-path}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=https://cdn.test/clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Файл скрипта, запускаемый при запуске этой строки, независим от `type` (`type` определяет, когда запускать); URL загружается в фоне, относительный путь — соответствующий файл в `attachments`.
