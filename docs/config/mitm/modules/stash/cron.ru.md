# <span class="concord-new-title">Задачи по расписанию</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#cron}

Под `cron` только ключ `script`, код скриптов задаётся по именам в [`script-providers`](script-providers.md#script-providers) верхнего уровня:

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

Тип: список сопоставлений, без него скриптов по расписанию нет; каждый элемент пишется как одноимённые поля [`http.script`](script.md#http-script) с условием запуска в виде выражения `cron`, порядок списка — порядок объявления, элементы отсчитывают время независимо.

### <span class="concord-new-field">name</span> {#cron-name}

```yaml
    - name: daily
```

Тип: строка, обязательно; имя скрипта и ключ `script-providers`, код берётся из `url`, `path` или `payload` одноимённого элемента.

### <span class="concord-new-field">cron</span> {#script-cron}

```yaml
      cron: "0 9 * * *"
```

Тип: строка, обязательно; выражение cron для момента запуска, пять полей — минута, час, день, месяц, день недели, шестое первое поле — секунды, время местное.

Каждое поле может быть `*`, одним значением, списком через запятую, диапазоном `a-b` или `/шаг`; месяцы — от `jan` до `dec`, дни недели — от `sun` до `sat`, причём `0` и `7` — воскресенье, а при ограничении и дня, и дня недели запуск — по любому совпадению.

Моменты, пропущенные во сне устройства, при пробуждении выполняются один раз; запуск пропускается, пока предыдущий ещё выполняется.

### <span class="concord-new-field">timeout</span> {#cron-timeout}

```yaml
      timeout: 10
```

Тип: число (секунды), допустимы десятичные, без него — тайм-аут скрипта по умолчанию `5` секунд; тайм-аут одного запуска с пределом `3600` секунд, большие значения считаются как `3600`, как у [`timeout` в `http.script`](script.md#script-timeout).

### <span class="concord-new-field">argument</span> {#cron-argument}

```yaml
      argument: "region=${args.region}"
```

Тип: строка, без него пустая; аргумент, передаваемый скрипту и читаемый как `$argument`, `${args.<имя>}` сначала подставляется по [правилам заполнения](arguments.md#args-fill).
