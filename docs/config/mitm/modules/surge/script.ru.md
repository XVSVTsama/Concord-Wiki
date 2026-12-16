# <span class="concord-new-title">`[Script]`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script}

Синтаксис как в разделе [Скрипты](../../script.md).

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

Типы:

| Тип | Примечание |
|---|---|
| `http-request`, `http-response` | Перед отправкой запроса или после возвращения ответа, когда `pattern` совпадает |
| `cron` | Выполняется по расписанию `cronexp` |
| `event` | Выполняется, когда происходит событие |
| `generic` | Выполняется вручную хостом |
| `rule` | Отвечает, совпадает ли, когда на него ссылается правило `SCRIPT` |
| `dns` | Отвечает разрешением, когда на него ссылается `script:` в `[Host]` |

Значения `event`: `network-changed`, `engine-started`,
`profile-reloaded`. При `enable=false` или `enabled=false` скрипт
не выполняется.

`script-path`, записанный как URL, загружается в фоне; записанный как
относительный путь, файл скрипта — соответствующий файл в
`attachments`.
