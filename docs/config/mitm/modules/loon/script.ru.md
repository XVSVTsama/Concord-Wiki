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

Условия записываются как в [перезаписи, новый
синтаксис](rewrite-new.md#condition).

### <span class="concord-new-title">request</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

`request if <условие>` — триггер HTTP-скрипта на этапе запроса: скрипт
запускается, когда запрос совпадает с условием.

#### <span class="concord-new-title">Объекты условия</span>

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

Объекты условия — URL, метод запроса, заголовки запроса и аргументы.

#### <span class="concord-new-title">requires_body / binary_body_mode</span>

```text
request if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

Параметры `with` `requires_body` и `binary_body_mode` применяются к
скриптам этого вида.

### <span class="concord-new-title">response</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

`response if <условие>` — триггер HTTP-скрипта на этапе ответа: скрипт
запускается, когда ответ совпадает с условием.

#### <span class="concord-new-title">Объекты условия</span>

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

Кроме URL, метода запроса, заголовков запроса и аргументов, объекты
условия включают состояние ответа и заголовки ответа. Условие содержит
тест URL.

#### <span class="concord-new-title">requires_body / binary_body_mode</span>

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`requires_body` и `binary_body_mode` применяются к скриптам этого вида.

### <span class="concord-new-title">cron</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
```

`cron "<выражение>"` запускает скрипт по расписанию cron. Выражение —
строка в двойных или обратных кавычках.

#### <span class="concord-new-title">${schedule}</span>

```text
cron ${schedule} then script("daily.js")
```

Выражение может также задаваться строковым аргументом, как в
`cron ${schedule} then script("daily.js")`.

#### <span class="concord-new-title">Задача-скрипт</span>

```text
cron "0 9 * * *" then script("daily.js")
```

Скрипты этого вида — скрипты задач, `timeout` по умолчанию — 300 секунд.

### <span class="concord-new-title">generic</span> {#generic}

```text
generic then script("tool.js")
```

`generic` — триггер общего скрипта, запускается вручную из
интерфейса, а не автоматически по условию или времени. Скрипты этого
вида — скрипты задач, `timeout` по умолчанию — 300 секунд.

### <span class="concord-new-title">network-changed</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` запускает скрипт при изменении сети. Скрипты этого
вида — скрипты задач, `timeout` по умолчанию — 300 секунд.

### <span class="concord-new-title">script</span> {#script}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

`script(…)` задаёт путь скрипта и аргумент, после триггера и перед
параметрами `with`.

### <span class="concord-new-title">"daily.js"</span> {#script-path}

```text
cron "0 9 * * *" then script("daily.js")
```

Первый аргумент `script(…)` — путь скрипта. Путь — фиксированная строка,
строка в двойных или обратных кавычках, содержимое которой используется
буквально.

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
generic then script("tool.js", "arg")
```

Второй аргумент `script(…)` — аргумент, передаваемый скрипту. Аргумент —
строка или `{${имя}, ${имя}}`, где объявленные аргументы соответствуют
по именам, а типы сохраняются. Аргумент без значения равен `null`.

#### <span class="concord-new-title">По умолчанию</span>

```text
cron "0 9 * * *" then script("daily.js")
```

Без аргумента у скрипта нет аргумента.

За `with` следуют параметры через запятую, каждый записывается
`параметр=значение`, каждый параметр один раз в строке.

### <span class="concord-new-title">enable</span> {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

`enable` принимает `true` /`false` или аргумент-переключатель `${имя}`,
по умолчанию `true`. При ложном значении строка не включается, и скрипт
не входит в список скриптов.

#### <span class="concord-new-title">Переключатель без значения</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

Аргумент-переключатель без значения считается `true`.

#### <span class="concord-new-title">Позиция</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}, tag="Daily"
cron "0 9 * * *" then script("daily.js") with tag="Daily", enable=${enabled}
```

`enable` находится среди параметров `with`, в любом порядке относительно
остальных.

### <span class="concord-new-title">debug</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` принимает `true`/`false` или аргумент-переключатель
`${имя}`, по умолчанию `false`. Аргумент-переключатель без значения
считается `false`.

### <span class="concord-new-title">tag</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` — имя скрипта; значение — фиксированная строка, строка в
двойных или обратных кавычках, содержимое которой используется
буквально. Без него имя — часть пути скрипта с именем файла.

### <span class="concord-new-title">img_url</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

Значение `img_url` — фиксированная строка, строка в двойных или
обратных кавычках, содержимое которой используется буквально, без
него значения нет.

### <span class="concord-new-title">timeout</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

`timeout` — время ожидания в секундах: положительное число или числовой
либо числово-строковый аргумент `${имя}`.

#### <span class="concord-new-title">По умолчанию</span>

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=20
response if ${url} ~= /api/ then script("clean.js") with timeout=20
cron "0 9 * * *" then script("daily.js") with timeout=300
generic then script("tool.js") with timeout=300
network-changed then script("on-network.js") with timeout=300
```

Значение по умолчанию следует триггеру: 20 секунд для HTTP-скриптов
(`request`, `response`), 300 секунд для скриптов задач (`cron`,
`generic`, `network-changed`).

#### <span class="concord-new-title">Аргумент без значения</span>

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

Аргумент без значения сохраняет значение по умолчанию.

### <span class="concord-new-title">requires_body</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` принимает `true`/`false`, по умолчанию `false`,
применяется к HTTP-скриптам. `true` означает, что скрипту нужно
тело, которое передаётся скрипту вместе с запросом или ответом.

### <span class="concord-new-title">binary_body_mode</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` принимает `true`/`false`, по умолчанию `false`,
применяется к HTTP-скриптам. `true` означает, что тело передаётся
как двоичное; вместе с `requires_body` тело достигает скрипта в
двоичной форме.

#### <span class="concord-new-title">Устаревшие строки скриптов</span>

Устаревшие строки скриптов — как устаревшие строки Loon в разделе
[Скрипты](../../script.md).

#### <span class="concord-new-title">argument=[{host},{enabled}] / argument={host,enabled}</span>

```text
argument=[{host},{enabled}]
argument={host,enabled}
```

В их `argument=[{имя},{имя}]` или `argument={имя,имя}` аргументы
соответствуют по имени, типы сохраняются. Аргумент без значения —
`null`.
