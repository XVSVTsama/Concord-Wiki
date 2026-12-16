---
description: "Скрипты MITM в Concord: значения type http-request, http-response, rule, dns, cron, event и generic."
---

# <span class="concord-new-field">type</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#type}

`type` определяет, когда скрипт выполняется, что получает и чем отвечает. Отсутствие или пустое значение означает `generic`, значения нечувствительны к регистру.

### <span class="concord-new-field">http-request</span> {#type-http-request}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Выполняется перед отправкой запроса. Выполняется первая строка, у которой совпадают и `pattern`, и условия на заголовки, остальные не выполняются. При `requires-body=true` ждёт полное тело запроса; при `false` выполняется, когда пришли заголовки запроса. Результат `$done` может изменить URL, заголовки запроса и (когда прочитано) тело запроса, а также сразу дать ответ или прервать запрос. В скрипте `$request` — этот запрос.

### <span class="concord-new-field">http-response</span> {#type-http-response}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Выполняется после возврата ответа, до передачи клиенту. Выполняется первая строка, у которой совпадают и `pattern`, и условия на заголовки. При `requires-body=true` ждёт полное тело ответа; при `false` выполняется, когда пришли заголовки ответа. Результат `$done` может изменить код статуса, заголовки ответа и (когда прочитано) тело ответа, а также прервать ответ. В скрипте есть и `$request` (исходный запрос, без тела), и `$response`.

### <span class="concord-new-field">rule</span> {#type-rule}

```text
pick = type=rule,script-path=pick.js
```

Выполняется, когда правило `SCRIPT,pick,DIRECT` ссылается на скрипт, и отвечает, совпадает ли это правило. `$request` — объект сведений о соединении, поля см. в разделе [API времени выполнения](runtime-request-response.md#request-response). Отвечает через `$done({matched: true})` или `$done({matched: false})`.

### <span class="concord-new-field">dns</span> {#type-dns}

```text
resolve = type=dns,script-path=resolve.js
```

Выполняется, когда запись `hosts` ссылается на домен как `script:resolve`, и отвечает разрешением этого домена. `$domain` — разрешаемый домен. Отвечает объектом вида `$done({address: "1.2.3.4"})`, формы см. в разделе [API времени выполнения](runtime-done.md#done).

### <span class="concord-new-field">cron</span> {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

Выполняется по расписанию в местном времени согласно `cronexp`.

#### <span class="concord-new-field">Моменты, пропущенные во сне</span> {#type-cron-sleep}

Когда устройство спит через несколько моментов, при пробуждении происходит только один догоняющий запуск.

#### <span class="concord-new-field">Предыдущий запуск не завершён</span> {#type-cron-overlap}

Когда предыдущий запуск не завершился, этот запуск пропускается.

#### <span class="concord-new-field">$cronexp</span> {#type-cron-cronexp}

`$cronexp` — исходный текст выражения cron этой строки.

#### <span class="concord-new-field">$done</span> {#type-cron-done}

Значение `$done` показывается при ручных запусках.

### <span class="concord-new-field">event</span> {#type-event}

Выполняется, когда происходит событие, указанное в `event-name`. `$event.name` — имя события.

#### <span class="concord-new-field">network-changed</span> {#event-network-changed}

```text
net = type=event,event-name=network-changed,script-path=net.js
```

сеть изменилась.

#### <span class="concord-new-field">engine-started</span> {#event-engine-started}

```text
net = type=event,event-name=engine-started,script-path=net.js
```

движок запустился.

#### <span class="concord-new-field">profile-reloaded</span> {#event-profile-reloaded}

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

конфигурация перезагружена.

### <span class="concord-new-field">generic</span> {#type-generic}

```text
clean = type=generic,script-path=clean.js
```

Выполняется при ручном запуске по имени. Скрипты `cron` и `event` также можно запускать вручную.

#### <span class="concord-new-field">$trigger</span> {#type-generic-trigger}

При ручных запусках `$trigger` равен `"button"`.

#### <span class="concord-new-field">$event.name</span> {#type-generic-event-name}

При ручных запусках скриптов `event` `$event.name` равен `"manually"`.
