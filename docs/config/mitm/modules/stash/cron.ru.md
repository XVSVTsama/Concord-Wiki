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

## <span class="concord-new-field">script</span> {#cron-script}

Тип: список, каждая запись — сопоставление. Опущен: скриптов по расписанию нет.

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
```

Каждая запись пишется, как в [`http.script`](http.md#http-script), с триггером в виде выражения [`cron`](#script-cron).

### <span class="concord-new-title">Соответствие `name`</span> {#cron-script-name-match}

```yaml
cron:
  script:
    - name: daily
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

`name` совпадает с одноимённой записью `script-providers`.

### <span class="concord-new-title">`timeout`, `argument`</span> {#cron-script-shared-fields}

```yaml
      timeout: 10
      argument: "region=HK"
```

`timeout` и `argument` означают то же, что в `http.script`.

### <span class="concord-new-title">Порядок списка</span> {#cron-script-order}

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
    - name: weekly
      cron: "0 9 * * 1"
```

Порядок списка — порядок объявления. Записи отсчитываются независимо.

### <span class="concord-new-field">name</span> {#cron-name}

Тип: строка, обязательно.

```yaml
    - name: daily
```

`name` — имя скрипта и одновременно его ключ в `script-providers`.

#### <span class="concord-new-title">Источник кода</span> {#cron-name-source}

```yaml
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

Выполняется код одноимённой записи — `url`, `path` или `payload`, ниже.

### <span class="concord-new-field">cron</span> {#script-cron}

Тип: строка, обязательно.

```yaml
      cron: "0 9 * * *"
```

`cron` — выражение cron для моментов запуска.

#### <span class="concord-new-title">Пять полей</span> {#cron-five-fields}

```yaml
      cron: "0 9 * * *"
```

Пять полей — минута, час, день, месяц и день недели.

#### <span class="concord-new-title">Шесть полей</span> {#cron-six-fields}

```yaml
      cron: "0 0 9 * * *"
```

При шести полях первое — секунды.

#### <span class="concord-new-title">Формы каждого поля</span> {#cron-field-forms}

```yaml
      cron: "*/15 9-17 * * 1,3,5"
```

Каждое поле может быть:

- `*`
- одним значением
- списком через запятую
- диапазоном `a-b`
- шагом `/шаг`

#### <span class="concord-new-title">`jan`–`dec`</span> {#cron-month-names}

```yaml
      cron: "0 9 * jan *"
```

Месяцы можно писать `jan`–`dec`.

#### <span class="concord-new-title">`sun`–`sat`</span> {#cron-weekday-names}

```yaml
      cron: "0 9 * * mon"
```

Дни недели можно писать `sun`–`sat`. `0` и `7` дня недели — оба воскресенье.

#### <span class="concord-new-title">День и день недели ограничены</span> {#cron-day-weekday}

```yaml
      cron: "0 9 1 * mon"
```

Когда ограничены и день, и день недели, запуск — при совпадении любого из них. Время местное.

#### <span class="concord-new-title">Пропущено во сне</span> {#cron-sleep-missed}

```yaml
      cron: "0 9 * * *"
```

Моменты, пропущенные во сне устройства, выполняются один раз при пробуждении.

#### <span class="concord-new-title">Предыдущий ещё идёт</span> {#cron-still-running}

```yaml
      cron: "*/5 * * * *"
```

Запуск пропускается, пока предыдущий ещё идёт.

### <span class="concord-new-field">timeout</span> {#cron-timeout}

Тип: число (секунды), допустимы дроби. Опущен: время ожидания скрипта по умолчанию, `5` секунд.

```yaml
      timeout: 10
```

`timeout` — время ожидания одного запуска в секундах, с пределом `3600` секунд.

#### <span class="concord-new-title">`timeout: 7200`</span> {#cron-timeout-cap}

```yaml
      timeout: 7200
```

Большее значение считается как `3600`. Значение то же, что у [`timeout` в `http.script`](http.md#script-timeout).

### <span class="concord-new-field">argument</span> {#cron-argument}

Тип: строка. Опущен: пусто.

```yaml
      argument: "region=HK"
```

`argument` — аргумент, передаваемый скрипту, читается как `$argument`.

#### <span class="concord-new-title">`${args.region}`</span> {#cron-argument-fill}

```yaml
      argument: "region=${args.region}"
```

`${args.<имя>}` внутри него подставляется сначала, по [правилам подстановки](arguments.md#args-fill).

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

### <span class="concord-new-title">`url`</span> {#script-providers-url-first}

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
    path: clean.js
    payload: |
      $done();
```

Когда даны все три, действующий скрипт — скрипт из `url`.

### <span class="concord-new-title">`path`</span> {#script-providers-path-next}

```yaml
script-providers:
  clean:
    path: clean.js
    payload: |
      $done();
```

Без `url` — скрипт из `path`.

### <span class="concord-new-title">`payload`</span> {#script-providers-payload-last}

```yaml
script-providers:
  daily:
    payload: |
      $done();
```

Без `url` и `path` — `payload`.

### <span class="concord-new-title">Одно `name`, несколько ссылок</span> {#script-providers-shared}

```yaml
http:
  script:
    - name: clean
cron:
  script:
    - name: clean
```

На одну запись `script-providers` могут ссылаться несколько записей `http.script` и `cron.script` с тем же `name`.

### <span class="concord-new-field">url</span> {#url}

Тип: строка. Опущен: `path` той же записи, иначе её `payload`.

```yaml
  clean:
    url: https://cdn.test/clean.js
```

`url` — удалённый адрес кода скрипта, под именем скрипта в `script-providers`.

### <span class="concord-new-field">path</span> {#path}

Тип: строка. Опущен: `payload` той же записи (`url`, когда дан, имеет приоритет).

```yaml
  clean:
    path: clean.js
```

`path` — путь кода скрипта, рядом с `url` и `payload` под тем же именем скрипта. Приоритет между тремя — как выше.

### <span class="concord-new-field">payload</span> {#payload}

Тип: строка. Опущен: код — `url` или `path` той же записи.

```yaml
  daily:
    payload: |
      $done();
```

`payload` — полный текст скрипта, записанный в самом переопределении, обычно блочным скаляром YAML (`|`) для сохранения переводов строки.

#### <span class="concord-new-title">Приоритет</span> {#cron-payload-precedence}

```yaml
  daily:
    payload: |
      $done();
```

У него самый низкий приоритет из трёх. Он действует, только когда не даны ни `url`, ни `path`.