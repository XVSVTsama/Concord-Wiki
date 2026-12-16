# <span class="concord-new-title">Управление скриптами</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script-providers}

`script-providers` даёт код каждого скрипта по имени скрипта.
Ключ совпадает с `name` в `http.script` и `cron.script`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

## <span class="concord-new-title">`url`</span> {#script-providers-url-first}

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
    path: clean.js
    payload: |
      $done();
```

Когда даны все три, действующий скрипт — скрипт из `url`.

## <span class="concord-new-title">`path`</span> {#script-providers-path-next}

```yaml
script-providers:
  clean:
    path: clean.js
    payload: |
      $done();
```

Без `url` — скрипт из `path`.

## <span class="concord-new-title">`payload`</span> {#script-providers-payload-last}

```yaml
script-providers:
  daily:
    payload: |
      $done();
```

Без `url` и `path` — `payload`.

## <span class="concord-new-title">Одно `name`, несколько ссылок</span> {#script-providers-shared}

```yaml
http:
  script:
    - name: clean
cron:
  script:
    - name: clean
```

На одну запись `script-providers` могут ссылаться несколько записей `http.script` и `cron.script` с тем же `name`.

## <span class="concord-new-field">url</span> {#url}

Тип: строка. Опущен: `path` той же записи, иначе её `payload`.

```yaml
  clean:
    url: https://cdn.test/clean.js
```

## <span class="concord-new-field">path</span> {#path}

Тип: строка. Опущен: `payload` той же записи (`url`, когда дан, имеет приоритет).

```yaml
  clean:
    path: clean.js
```

## <span class="concord-new-field">payload</span> {#payload}

Тип: строка. Опущен: код — `url` или `path` той же записи.

```yaml
  daily:
    payload: |
      $done();
```

`payload` — полный текст скрипта.

### <span class="concord-new-title">Приоритет</span> {#cron-payload-precedence}

```yaml
  daily:
    payload: |
      $done();
```

