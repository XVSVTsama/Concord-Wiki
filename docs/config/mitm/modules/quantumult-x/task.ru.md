# <span class="concord-new-title">Задачи</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#task}

Задача запускает скрипт по расписанию, при изменении сети или вручную. Три формы строк:

```text
<выражение cron> <скрипт>[,параметры…]
event-network <скрипт>[,параметры…]
event-interaction <скрипт>[,параметры…]
```

### <span class="concord-new-title">Скрипт</span> {#script}

Скрипт — удалённый URL или относительный путь (вложение модуля). Он берётся как часть до первой запятой.

### <span class="concord-new-title">Параметры</span> {#parameters}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

Параметры после скрипта — пары `имя=значение` через запятую. Имена параметров не зависят от регистра и оцениваются в порядке появления.

### <span class="concord-new-title">`mitm.script`</span> {#task-target}

Задачи попадают в `mitm.script`. Тайм-аут выполнения — 60 секунд.

## <span class="concord-new-title">`cron`</span> {#cron}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
0 0 9 * * mon-fri https://cdn.test/weekday.js
```

### <span class="concord-new-title">Выражение из пяти полей</span> {#cron-five}

```text
<минута> <час> <день> <месяц> <день недели> <скрипт>
```

Выражение cron из пяти полей стоит в начале строки, затем скрипт. Пять полей — минута, час, день, месяц, день недели.

### <span class="concord-new-title">Выражение из шести полей</span> {#cron-six}

```text
<секунда> <минута> <час> <день> <месяц> <день недели> <скрипт>
```

При шести полях первое поле — секунды. Далее идёт скрипт.

### <span class="concord-new-title">Символы полей</span> {#cron-chars}

Поля состоят только из букв, цифр и `*?/,-#`.

### <span class="concord-new-title">Формы полей</span> {#cron-forms}

Поле может быть:

- `*`
- `?`
- одним значением
- списком через запятую
- диапазоном `a-b`
- шагом `/шаг`

### <span class="concord-new-title">Имена месяцев и дней недели</span> {#cron-names}

```text
0 9 * jan * https://cdn.test/daily.js
0 9 * * mon-fri https://cdn.test/weekday.js
```

Месяцы можно писать от `jan` до `dec`. Дни недели можно писать от `sun` до `sat`.

### <span class="concord-new-title">`0` и `7` дня недели</span> {#cron-sunday}

`0` и `7` дня недели — оба воскресенье.

### <span class="concord-new-title">Форма скрипта</span> {#cron-script}

Скрипт содержит `.js` или `://`.

### <span class="concord-new-title">Если опущено</span> {#cron-omitted}

Выражение и скрипт обязательны. Времени по умолчанию нет.

### <span class="concord-new-title">Вид `cron`</span> {#cron-kind}

Попадает в вид `cron` в `mitm.script`. Выполняется по расписанию в местном времени устройства.

### <span class="concord-new-title">Ограничены день и день недели</span> {#cron-day-weekday}

Когда ограничены и день, и день недели, совпадение любого запускает задачу.

### <span class="concord-new-title">Пока устройство спало</span> {#cron-sleep}

Если устройство проспало несколько моментов, при пробуждении задача выполняется один раз.

### <span class="concord-new-title">Предыдущий запуск не закончился</span> {#cron-overlap}

Если предыдущий запуск не закончился, этот пропускается.

### <span class="concord-new-title">`$cronexp`</span> {#cron-cronexp}

В скрипте `$cronexp` — выражение cron этой строки как записано.

### <span class="concord-new-title">Ручной запуск</span> {#cron-manual}

Задачи этого вида можно также запускать вручную.

## <span class="concord-new-title">`event-network`</span> {#event-network}

```text
event-network https://cdn.test/on-network.js, tag=Network
```

### <span class="concord-new-title">Начало строки</span> {#event-network-head}

Буквальный `event-network` стоит в начале строки, без учёта регистра. Далее идёт скрипт.

### <span class="concord-new-title">Если опущено</span> {#event-network-omitted}

Скрипт обязателен.

### <span class="concord-new-title">Вид `event`</span> {#event-network-kind}

Попадает в вид `event` в `mitm.script`. Событие — `network-changed`.

### <span class="concord-new-title">При изменении сети</span> {#event-network-run}

Выполняется при изменении сети. `$event.name` в скрипте — имя события.

### <span class="concord-new-title">Ручной запуск</span> {#event-network-manual}

Задачи этого вида можно также запускать вручную. При ручном запуске `$event.name` равен `"manually"`.

## <span class="concord-new-title">`event-interaction`</span> {#event-interaction}

```text
event-interaction https://cdn.test/manual.js, tag=Manual
```

### <span class="concord-new-title">Начало строки</span> {#event-interaction-head}

Буквальный `event-interaction` стоит в начале строки, без учёта регистра. Далее идёт скрипт.

### <span class="concord-new-title">Если опущено</span> {#event-interaction-omitted}

Скрипт обязателен.

### <span class="concord-new-title">Вид `generic`</span> {#event-interaction-kind}

Попадает в вид `generic` в `mitm.script`.

### <span class="concord-new-title">Ручной запуск</span> {#event-interaction-run}

Выполняется при ручном запуске по имени задачи. При ручном запуске `$trigger` равен `"button"`.

### <span class="concord-new-title">Имя задачи</span> {#event-interaction-name}

Имя задачи даёт параметр `tag`. Без него — имя файла скрипта.

## <span class="concord-new-title">`tag`</span> {#tag}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">Значение</span> {#tag-value}

Значение — отображаемое имя задачи, текст после `tag=` до следующей запятой. Значение может содержать `=`.

### <span class="concord-new-title">По умолчанию</span> {#tag-default}

По умолчанию — имя файла скрипта, часть пути скрипта с именем файла. Всё после `?` или `#` в пути в имя не входит.

### <span class="concord-new-title">Использование имени</span> {#tag-use}

`tag` — имя задачи в списках и для ручного запуска.

### <span class="concord-new-title">Записан пустым</span> {#tag-empty}

Пустой `tag` оставляет именем имя файла скрипта.

### <span class="concord-new-title">Записан несколько раз</span> {#tag-repeated}

При нескольких записях действует последнее непустое значение.

### <span class="concord-new-title">Регистр имени параметра</span> {#tag-case}

Имена параметров не зависят от регистра.

## <span class="concord-new-title">`enabled`</span> {#enabled}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

### <span class="concord-new-title">`false`</span> {#enabled-false}

`false` без учёта регистра выключает. Другие значения соответствуют включённому состоянию.

### <span class="concord-new-title">По умолчанию</span> {#enabled-default}

По умолчанию включено.

### <span class="concord-new-title">Когда выключено</span> {#enabled-disabled}

При `enabled=false` задача этой строки выключена. Она не входит в список выполнения `mitm.script`.

### <span class="concord-new-title">Позиция относительно `tag`</span> {#enabled-position}

```text
0 9 * * * https://cdn.test/daily.js, enabled=false, tag=Daily
0 9 * * * https://cdn.test/daily.js, tag=Daily, enabled=false
```

Параметры оцениваются в порядке появления. Этот параметр действует одинаково до или после `tag`.

### <span class="concord-new-title">Регистр имени параметра</span> {#enabled-case}

Имена параметров не зависят от регистра.
