# <span class="concord-new-title">Управление скриптами</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script-providers}

`script-providers` задаёт код скриптов по именам, ключи соответствуют `name` элементов `http.script` и `cron.script`, и один элемент может упоминаться из нескольких мест под тем же `name`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

Код берётся из `url`, `path` или `payload` элемента, в этом порядке приоритета.

## <span class="concord-new-field">url</span> {#url}

```yaml
    url: https://cdn.test/clean.js
```

Тип: строка. Без него используется `path` элемента, а при его отсутствии — `payload`.

## <span class="concord-new-field">path</span> {#path}

```yaml
    path: clean.js
```

Тип: строка. Без него используется `payload` элемента; если задан `url`, побеждает `url`.

## <span class="concord-new-field">payload</span> {#payload}

```yaml
    payload: |
      $done();
```

Тип: строка, полный текст скрипта. Без него код берётся из `url` или `path` элемента.
