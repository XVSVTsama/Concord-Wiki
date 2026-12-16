# <span class="concord-new-title">Скрипты (новый синтаксис)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script-new}

Порядок строки скрипта нового стиля — триггер, `script(…)`, параметры
`with`:

```text
request if <условие> then script("<путь>"[, <аргумент>]) [with <параметры…>]
response if <условие> then script("<путь>"[, <аргумент>]) [with <параметры…>]
cron "<выражение>" then script("<путь>"[, <аргумент>]) [with <параметры…>]
generic then script("<путь>"[, <аргумент>]) [with <параметры…>]
network-changed then script("<путь>"[, <аргумент>]) [with <параметры…>]
```

| Триггер | Смысл |
|---|---|
| `request if <условие>` | Запуск, когда запрос совпадает с условием |
| `response if <условие>` | Запуск, когда ответ совпадает с условием |
| `cron "<выражение>"` | Запуск по расписанию cron |
| `generic` | Общий скрипт, запускается вручную из интерфейса |
| `network-changed` | Запуск при изменении сети |

Условия записываются как в [перезаписи, новый синтаксис](rewrite-new.md#condition).

### <span class="concord-new-title">Триггер на этапе запроса (request)</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

`request if <условие>` — триггер HTTP-скрипта на этапе запроса:
скрипт запускается, когда запрос совпадает с условием. Объекты
условия — URL, метод запроса, заголовки запроса и аргументы.
Параметры `with` `requires_body` и `binary_body_mode` применяются к
скриптам этого вида.

### <span class="concord-new-title">Триггер на этапе ответа (response)</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

`response if <условие>` — триггер HTTP-скрипта на этапе ответа:
скрипт запускается, когда ответ совпадает с условием. Кроме URL,
метода запроса, заголовков запроса и аргументов, объекты условия
включают состояние ответа и заголовки ответа; условие содержит тест
URL. `requires_body` и `binary_body_mode` применяются к скриптам
этого вида.

### <span class="concord-new-title">Триггер по расписанию (cron)</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
```

`cron "<выражение>"` запускает скрипт по расписанию cron; выражение
— строка в двойных или обратных кавычках. Выражение может также
задаваться строковым аргументом, как в
`cron ${schedule} then script("daily.js")`. Скрипты этого вида —
скрипты задач, `timeout` по умолчанию — 300 секунд.

### <span class="concord-new-title">Триггер универсального скрипта (generic)</span> {#generic}

```text
generic then script("tool.js")
```

`generic` — триггер общего скрипта, запускается вручную из
интерфейса, а не автоматически по условию или времени. Скрипты этого
вида — скрипты задач, `timeout` по умолчанию — 300 секунд.

### <span class="concord-new-title">Триггер при смене сети (network-changed)</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` запускает скрипт при изменении сети. Скрипты этого
вида — скрипты задач, `timeout` по умолчанию — 300 секунд.

Первый аргумент `script(…)` — путь скрипта, второй — аргумент,
передаваемый скрипту. Путь — фиксированная строка, строка в двойных
или обратных кавычках, содержимое которой используется буквально.

Аргумент — строка или `{${имя}, ${имя}}`, где объявленные аргументы
соответствуют по именам, а типы сохраняются; аргумент без значения
равен `null`. Без аргумента у скрипта нет аргумента.

За `with` следуют параметры через запятую, каждый записывается
`параметр=значение`, каждый параметр один раз в строке:

| Параметр | Значения | По умолчанию |
|---|---|---|
| `enable` | `true`/`false` или аргумент-переключатель `${имя}` | `true` |
| `debug` | `true`/`false` или аргумент-переключатель | `false` |
| `tag` | Фиксированная строка | Имя файла скрипта |
| `img_url` | Фиксированная строка | Нет |
| `timeout` | Положительное число секунд или числовой / числово-строковый аргумент | 20 для HTTP-скриптов, 300 для скриптов задач |
| `requires_body` | `true`/`false` | `false` |
| `binary_body_mode` | `true`/`false` | `false` |

### <span class="concord-new-title">Состояние включения (enable)</span> {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

`enable` принимает `true`/`false` или аргумент-переключатель
`${имя}`, по умолчанию `true`. При ложном значении строка не
включается, и скрипт не входит в список скриптов.
Аргумент-переключатель без значения считается `true`. `enable`
находится среди параметров `with`, в любом порядке относительно
остальных.

### <span class="concord-new-title">Режим отладки (debug)</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` принимает `true`/`false` или аргумент-переключатель
`${имя}`, по умолчанию `false`. Аргумент-переключатель без значения
считается `false`.

### <span class="concord-new-title">Название скрипта (tag)</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` — имя скрипта; значение — фиксированная строка, строка в
двойных или обратных кавычках, содержимое которой используется
буквально. Без него имя — часть пути скрипта с именем файла.

### <span class="concord-new-title">URL значка (img_url)</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

Значение `img_url` — фиксированная строка, строка в двойных или
обратных кавычках, содержимое которой используется буквально, без
него значения нет.

### <span class="concord-new-title">Тайм-аут в секундах (timeout)</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

`timeout` — время ожидания в секундах: положительное число или
числовой либо числово-строковый аргумент `${имя}`. Значение по
умолчанию следует триггеру: 20 секунд для HTTP-скриптов (`request`,
`response`), 300 секунд для скриптов задач (`cron`, `generic`,
`network-changed`). Аргумент без значения сохраняет значение по
умолчанию.

### <span class="concord-new-title">Требуется тело (requires_body)</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` принимает `true`/`false`, по умолчанию `false`,
применяется к HTTP-скриптам. `true` означает, что скрипту нужно
тело, которое передаётся скрипту вместе с запросом или ответом.

### <span class="concord-new-title">Двоичный режим тела (binary_body_mode)</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` принимает `true`/`false`, по умолчанию `false`,
применяется к HTTP-скриптам. `true` означает, что тело передаётся
как двоичное; вместе с `requires_body` тело достигает скрипта в
двоичной форме.

Устаревшие строки скриптов — как устаревшие строки Loon в разделе
[Скрипты](../../script.md); в их `argument=[{имя},{имя}]` или
`argument={имя,имя}` аргументы соответствуют по именам, типы
сохраняются, а аргументы без значений равны `null`.
