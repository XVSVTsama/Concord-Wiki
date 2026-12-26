---
description: "Скрипты MITM в Concord: устаревшие строки http-request, cron и network-changed."
---

# `http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true` {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

В этой устаревшей форме имя скрипта задаётся через `tag`, а остальные параметры совпадают с именованными строками с `type=`.

### Значение HTTP-типа {#legacy-http-value}

Для `http-request` и `http-response` первое поле после имени типа является `pattern`.

### Значение cron {#legacy-cron-value}

Несколько разделённых пробелами полей после `cron` объединяются в `cronexp`.

### Значение event {#legacy-event-value}

Поле после `event` используется как имя события.

### network-changed {#legacy-network-changed}

Устаревшая строка, начинающаяся с `network-changed`, эквивалентна скрипту `event`, прослушивающему событие `network-changed`.

### Регистр шаблона URL {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

Устаревшие строки HTTP-скриптов в модулях при компиляции автоматически получают нечувствительную к регистру обработку шаблона URL; устаревшие строки, записанные напрямую в `mitm.script` конфигурации, остаются чувствительными к регистру.
