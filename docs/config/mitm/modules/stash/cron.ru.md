# <span class="concord-new-title">Задачи по расписанию и управление скриптами</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#cron}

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

## <span class="concord-new-field">Скрипты по расписанию (script)</span> {#cron-script}

Тип: список, каждая запись — сопоставление. Опущен: скриптов по расписанию нет.

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
```

Каждая запись пишется, как в
[`http.script`](http.md#http-script), с триггером в виде
выражения [`cron`](#script-cron): `name` совпадает с
одноимённой записью `script-providers`, а `timeout` и
`argument` означают то же, что в `http.script`. Порядок
списка — порядок объявления; записи отсчитываются независимо.

### <span class="concord-new-field">Имя скрипта (name)</span> {#cron-name}

Тип: строка, обязательно.

```yaml
    - name: daily
```

`name` — имя скрипта и одновременно его ключ в
`script-providers`: выполняется код одноимённой записи —
`url`, `path` или `payload`, ниже.

### <span class="concord-new-field">Выражение запуска (cron)</span> {#script-cron}

Тип: строка, обязательно.

```yaml
      cron: "0 9 * * *"
```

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

### <span class="concord-new-field">Тайм-аут (timeout)</span> {#cron-timeout}

Тип: число (секунды), допустимы дроби. Опущен: время ожидания скрипта по умолчанию, `5` секунд.

```yaml
      timeout: 10
```

`timeout` — время ожидания одного запуска в секундах, с
пределом `3600` секунд; большее значение считается как
`3600`. Значение то же, что у
[`timeout` в `http.script`](http.md#script-timeout).

### <span class="concord-new-field">Аргумент скрипта (argument)</span> {#cron-argument}

Тип: строка. Опущен: пусто.

```yaml
      argument: "region=HK"
```

`argument` — аргумент, передаваемый скрипту, читается как
`$argument`; `${args.<имя>}` внутри него подставляется
сначала, по [правилам подстановки](arguments.md#args-fill).

## <span class="concord-new-field">Поставщики скриптов (script-providers)</span> {#script-providers}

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

### <span class="concord-new-field">URL скрипта (url)</span> {#url}

Тип: строка. Опущен: `path` той же записи, иначе её `payload`.

```yaml
  clean:
    url: https://cdn.test/clean.js
```

`url` — удалённый адрес кода скрипта, под именем скрипта в
`script-providers`.

### <span class="concord-new-field">Путь к скрипту (path)</span> {#path}

Тип: строка. Опущен: `payload` той же записи (`url`, когда дан, имеет приоритет).

```yaml
  clean:
    path: clean.js
```

`path` — путь кода скрипта, рядом с `url` и `payload` под
тем же именем скрипта; приоритет между тремя — как выше.

### <span class="concord-new-field">Исходный текст скрипта (payload)</span> {#payload}

Тип: строка. Опущен: код — `url` или `path` той же записи.

```yaml
  daily:
    payload: |
      $done();
```

`payload` — полный текст скрипта, записанный в самом
переопределении, обычно блочным скаляром YAML (`|`) для
сохранения переводов строки. У него самый низкий приоритет
из трёх: он действует, только когда не даны ни `url`, ни
`path`.
