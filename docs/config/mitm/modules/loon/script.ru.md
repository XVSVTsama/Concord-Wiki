# <span class="concord-new-title">Скрипты (новый синтаксис)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#script-new}

```text
request if <условие> then script("<путь>"[, <аргумент>]) [with <параметры…>]
response if <условие> then script("<путь>"[, <аргумент>]) [with <параметры…>]
cron "<выражение>" then script("<путь>"[, <аргумент>]) [with <параметры…>]
generic then script("<путь>"[, <аргумент>]) [with <параметры…>]
network-changed then script("<путь>"[, <аргумент>]) [with <параметры…>]
```

Условия записываются как в [перезаписи, новый синтаксис](rewrite-new.md).

### <span class="concord-new-title">request</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
request if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

Объекты условия — URL, метод запроса, заголовки запроса и аргументы.

### <span class="concord-new-title">response</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

Объекты условия также включают статус ответа и заголовки ответа помимо URL, метода запроса, заголовков запроса и аргументов; условие содержит проверку URL.

### <span class="concord-new-title">cron</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
cron ${schedule} then script("daily.js")
```

Запускает скрипт по расписанию по выражению cron.

### <span class="concord-new-title">generic</span> {#generic}

```text
generic then script("tool.js")
```

Запускается вручную из интерфейса, а не автоматически по условию или времени.

### <span class="concord-new-title">network-changed</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` запускает скрипт при изменении сети.

### <span class="concord-new-title">script</span> {#script}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

### <span class="concord-new-title">"daily.js"</span> {#script-path}

```text
cron "0 9 * * *" then script("daily.js")
```

Содержимое пути скрипта используется буквально.

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
generic then script("tool.js", "arg")
cron "0 9 * * *" then script("daily.js")
```

Объявленные аргументы соответствуют по имени и сохраняют тип, а аргумент без значения — `null`; при пропущенном аргументе у скрипта нет аргумента.

### enable {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}, tag="Daily"
cron "0 9 * * *" then script("daily.js") with tag="Daily", enable=${enabled}
```

`enable` принимает `true`/`false` или аргумент-переключатель `${имя}`, по умолчанию `true`, а при ложном значении строка не включена и скрипт не входит в список скриптов; аргумент-переключатель без значения считается `true`, а порядок относительно остальных параметров не ограничен.

### <span class="concord-new-title">debug</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` принимает `true`/`false` или аргумент-переключатель `${имя}`, по умолчанию `false`, а аргумент-переключатель без значения считается `false`.

### <span class="concord-new-title">tag</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` — имя скрипта, его содержимое используется буквально, а при пропуске имя — часть имени файла из пути скрипта.

### <span class="concord-new-title">img_url</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

Содержимое `img_url` используется буквально, а при пропуске его нет.

### <span class="concord-new-title">timeout</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
cron "0 9 * * *" then script("daily.js") with timeout=300
```

`timeout` — время ожидания в секундах, положительное число либо числовой аргумент или аргумент числовой строки `${имя}`; значение по умолчанию следует триггеру — 20 секунд для скриптов HTTP (`request`, `response`) и 300 секунд для скриптов-задач (`cron`, `generic`, `network-changed`), а аргумент без значения сохраняет значение по умолчанию.

### <span class="concord-new-title">requires_body</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` принимает `true`/`false`, по умолчанию `false`, и предназначен для скриптов HTTP; `true` означает, что скрипту нужно тело, и тело передаётся скрипту вместе с запросом или ответом.

### <span class="concord-new-title">binary_body_mode</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` принимает `true`/`false`, по умолчанию `false`, и предназначен для скриптов HTTP; `true` означает, что тело передаётся в двоичной форме, а при записи вместе с `requires_body` тело передаётся скрипту в двоичной форме.

### <span class="concord-new-title">Устаревшие строки скриптов</span>

Устаревшие строки скриптов — как устаревшие строки Loon в разделе [Скрипты](../../script.md).

### <span class="concord-new-title">argument=[{host},{enabled}] / argument={host,enabled}</span>

```text
argument=[{host},{enabled}]
argument={host,enabled}
```

Аргументы соответствуют по имени и сохраняют тип, а аргумент без значения — `null`.

## <span class="concord-new-title">Сопоставление и выполнение</span> {#matching}

Для скриптов Request и Response выбирается не более одного правила — первое по порядку конфигурации, условие которого полностью совпало; Cron, Network Changed и Generic не используют правило первого совпадения HTTP-скриптов. Response Script должен содержать проверку URL регулярным выражением как обязательное условие и не может использовать именованные захваты `as`.

Условия HTTP поддерживают `==` (точное сравнение с совпадающим типом), `~=` (поиск регулярным выражением), `&&`, `||` и скобки, приоритет: сравнение > `&&` > `||`. Доступны `${url}`, `${request.method}`, `${request.header['name']}`, `${response.status}`, `${response.header['name']}` и аргументы плагина; на стадии запроса нельзя читать переменные ответа, поиск заголовков нечувствителен к регистру, отсутствующий заголовок — `null`, существующий пустой заголовок — `""`.

Условия не могут читать тело Request или Response; для чтения тела используйте `requires_body`, а затем обрабатывайте `$request.body` или `$response.body` в JavaScript.

## <span class="concord-new-title">Устаревший синтаксис</span> {#legacy}

Устаревшие строки Script по-прежнему поддерживаются; новые или сохранённые конфигурации используют новый формат. Типичное преобразование:

```text
# Устаревший
http-request ^https?:\/\/api\.example\.com script-path=request.js,requires-body=true,timeout=20,tag=Request
# Новый
request if ${url} ~= /^https?:\/\/api\.example\.com/i then script("request.js") with tag="Request", timeout=20, requires_body=true
```
