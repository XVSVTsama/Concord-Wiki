# <span class="concord-new-title">cron</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#cron}

Каждая запись `cron.script` пишется, как в
[`http.script`](http.md#http-script), с выражением cron в качестве
триггера:

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

| Имя | Примечания |
|---|---|
| `cron` | Выражение cron, обязательно |

## script-providers {#script-providers}

`script-providers` даёт код каждого скрипта по имени скрипта.
Ключ совпадает с `name` в `http.script` и `cron.script`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `url` | Строка | — | URL скрипта |
| `path` | Строка | — | Путь скрипта |
| `payload` | Строка | — | Полный текст скрипта |

Когда даны все три, действующий скрипт — скрипт из `url`; без
`url` — скрипт из `path`; без `url` и `path` — `payload`.
