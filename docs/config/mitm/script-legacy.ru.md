---
description: "Скрипты MITM в Concord: устаревшие строки http-request, cron и network-changed."
---

# <span class="concord-new-field">`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

`tag` даёт имя, а параметры те же, что в именованных строках.

### <span class="concord-new-field">Значение HTTP-типа</span> {#legacy-http-value}

Значение HTTP-типов — `pattern`.

### <span class="concord-new-field">Значение cron</span> {#legacy-cron-value}

Несколько полей значения `cron` вместе образуют `cronexp`.

### <span class="concord-new-field">Значение event</span> {#legacy-event-value}

Значение `event` — имя события.

### <span class="concord-new-field">network-changed</span> {#legacy-network-changed}

`network-changed` в начале строки равен событию `network-changed` типа `event`.

### <span class="concord-new-field">Регистр шаблона URL</span> {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

В старых HTTP-строках в модулях шаблон URL нечувствителен к регистру. В собственных старых строках конфигурации шаблон URL чувствителен к регистру.
