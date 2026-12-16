# <span class="concord-new-title">Задачи по расписанию и управление скриптами (cron, script-providers)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#cron}

У `cron` один ключ — `script`, каждая запись — скрипт по
расписанию; код скрипта даёт верхний уровень
[`script-providers`](#script-providers) по имени:

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
      timeout: 10
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

## <span class="concord-new-field">script</span> {#cron-script}

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
```

- Тип: список, каждая запись — сопоставление.
- Опущен: скриптов по расписанию нет.

Каждая запись пишется, как в
[`http.script`](http.md#http-script), с триггером в виде
выражения [`cron`](#script-cron): `name` совпадает с
одноимённой записью `script-providers`, а `timeout` и
`argument` означают то же, что в `http.script`. Порядок
списка — порядок объявления; записи отсчитываются независимо.

### <span class="concord-new-field">name</span> {#cron-name}

```yaml
    - name: daily
```

- Тип: строка, обязательно.

`name` — имя скрипта и одновременно его ключ в
`script-providers`: выполняется код одноимённой записи —
`url`, `path` или `payload`, ниже.

### <span class="concord-new-field">cron</span> {#script-cron}

```yaml
      cron: "0 9 * * *"
```

- Тип: строка, обязательно.

`cron` — выражение cron для моментов запуска: пять полей —
минута, час, день, месяц и день недели, а при шести полях
первое — секунды. Каждое поле может быть `*`, одним
значением, списком через запятую, диапазоном `a-b` или шагом
`/шаг`; месяцы можно писать `jan`–`dec`, дни недели —
`sun`–`sat`, а `0` и `7` дня недели — оба воскресенье.
Когда ограничены и день, и день недели, запуск — при
совпадении любого из них; время местное. Моменты,
пропущенные во сне устройства, выполняются один раз при
пробуждении; запуск пропускается, пока предыдущий ещё идёт.

### <span class="concord-new-field">timeout</span> {#cron-timeout}

```yaml
      timeout: 10
```

- Тип: число (секунды), допустимы дроби.
- Опущен: время ожидания скрипта по умолчанию, `5` секунд.

`timeout` — время ожидания одного запуска в секундах, с
пределом `3600` секунд; большее значение считается как
`3600`. Значение то же, что у
[`timeout` в `http.script`](http.md#script-timeout).

### <span class="concord-new-field">argument</span> {#cron-argument}

```yaml
      argument: "region=HK"
```

- Тип: строка.
- Опущен: пусто.

`argument` — аргумент, передаваемый скрипту, читается как
`$argument`; `${args.<имя>}` внутри него подставляется
сначала, по [правилам подстановки](arguments.md#args-fill).

## <span class="concord-new-field">script-providers</span> {#script-providers}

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

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `url` | Строка | — | URL скрипта |
| `path` | Строка | — | Путь скрипта |
| `payload` | Строка | — | Полный текст скрипта |

Когда даны все три, действующий скрипт — скрипт из `url`; без
`url` — скрипт из `path`; без `url` и `path` — `payload`.
На одну запись `script-providers` могут ссылаться несколько
записей `http.script` и `cron.script` с тем же `name`.

### <span class="concord-new-field">url</span> {#url}

```yaml
  clean:
    url: https://cdn.test/clean.js
```

- Тип: строка.
- Опущен: `path` той же записи, иначе её `payload`.

`url` — удалённый адрес кода скрипта, под именем скрипта в
`script-providers`.

### <span class="concord-new-field">path</span> {#path}

```yaml
  clean:
    path: clean.js
```

- Тип: строка.
- Опущен: `payload` той же записи (`url`, когда дан, имеет
  приоритет).

`path` — путь кода скрипта, рядом с `url` и `payload` под
тем же именем скрипта; приоритет между тремя — как выше.

### <span class="concord-new-field">payload</span> {#payload}

```yaml
  daily:
    payload: |
      $done();
```

- Тип: строка.
- Опущен: код — `url` или `path` той же записи.

`payload` — полный текст скрипта, записанный в самом
переопределении, обычно блочным скаляром YAML (`|`) для
сохранения переводов строки. У него самый низкий приоритет
из трёх: он действует, только когда не даны ни `url`, ни
`path`.
