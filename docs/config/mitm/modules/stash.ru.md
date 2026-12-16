---
description: "Переопределения Stash MITM в Concord (.stoverride): ключи верхнего уровня, arguments, http, cron, rules, dns и hosts."
---

# <span class="concord-new-title">Перезаписи Stash (.stoverride)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#stash}

Переопределение Stash — документ YAML. Один документ YAML может
содержать хосты для расшифровки, перезаписи URL и
заголовков/тел, скрипты, правила, DNS и hosts, а также
объявления `arguments`; значения аргументов выбираются при
включении переопределения.

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

В примере — аргумент `select` с именем `region` (`default` —
`HK`), хост `mitm` `*.example.com`, `reject` в `url-rewrite`,
скрипт `clean` на ответах API и одно правило `REJECT`. У
`clean` задан `require-body: true`, а сам скрипт дан через
`script-providers.clean.url`.

Файл без строк заголовков разделов, на верхнем уровне которого
есть один из ключей `http`, `script-providers`, `cron`,
`rules`, `tiles`, `dns`, `hosts`, действует как
переопределение Stash.

## Ключи верхнего уровня {#top-level}

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `arguments` | Сопоставление | Пусто | Объявления аргументов; см. [`arguments`](#arguments) |
| `http` | Сопоставление | Пусто | Хосты, перезаписи, mock и скрипты; см. [`http`](#http) |
| `cron` | Сопоставление | Пусто | Скрипты по расписанию; см. [`cron`](#cron) |
| `rules` | Список | Пусто | Строки правил; см. [`rules`](#rules) |
| `rule-providers` | Сопоставление | Пусто | Объявления наборов правил; см. [`rule-providers`](#rule-providers) |
| `script-providers` | Сопоставление | Пусто | Источники скриптов; см. [`script-providers`](#script-providers) |
| `dns` | Сопоставление | Пусто | Списки DNS; см. [`dns`](#dns) |
| `hosts` | Сопоставление | Пусто | Разрешение доменов; см. [`hosts`](#hosts) |

## arguments {#arguments}

`arguments` — сопоставление имён аргументов с объявлениями;
значения аргументов выбираются при включении переопределения:

```yaml
arguments:
  region:
    type: select
    title: Region
    default: HK
    options:
      - value: HK
        label: Hong Kong
      - JP
  retries:
    type: input
    value-type: integer
    default: 3
  verbose:
    type: switch
```

В примере — три значения `type`: `select`, `input` и `switch`.

| Имя | Значения | По умолчанию | Примечания |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | Форма элемента управления |
| `title` | Строка | Пусто | Заголовок |
| `description` | Строка | Пусто | Описание |
| `default` | Любой скаляр | Пусто; `false` для `switch` | Значение по умолчанию, когда значение не дано |
| `options` | Список | Пусто | Варианты `select` |
| `value-type` | `integer` | — | При `integer` значение аргумента — число |

- Каждая запись `options` пишется как `{value, label}` или как
  голое значение; в `{value, label}` значение варианта — `value`.
- Когда все варианты — целые числа, значение аргумента — число.

### Подстановка ${args.<имя>} {#args-fill}

Итоговое содержимое на месте ссылки `${args.<имя>}` —
выбранное значение, а когда значение не выбрано — объявленный
`default`:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

| Форма | Примечания |
|---|---|
| Вся строка — одна ссылка, как в `timeout: "${args.retries}"` | Итоговое значение сохраняет тип аргумента: `switch` — логическое значение, числовой аргумент — число, остальные — строку |
| Ссылка внутри строки, как в `https://${args.region}.example.com/` | На этом месте — значение как текст |
| `${args.<имя>\|json}` | На этом месте — JSON-форма значения |
| `$${args.<имя>}` | Итоговое содержимое — буквальный текст |
| Необъявленная ссылка | Итоговое содержимое остаётся текстом ссылки |

## Якоря YAML и ключи слияния {#yaml-anchors}

Итоговое содержимое на месте псевдонима (`*имя`) — содержимое
на месте его якоря (`&имя`); ключ слияния (`<<`) вносит ключи
сливаемого сопоставления в текущее сопоставление:

```yaml
http:
  script:
    - &clean
      name: clean
      type: response
      match: ^https://api\.example\.com/
    - <<: *clean
      name: clean-copy
```

Вторая запись выше в итоге — `name: clean-copy`,
`type: response` и `match` записи с якорем. Значение ключа
слияния — сопоставление или список сопоставлений; одноимённый
ключ в итоге имеет явно записанное значение, а при списке
сопоставлений — значение более раннего сопоставления.

## http {#http}

Каждый ключ под `http` содержит список, по одной записи в
элементе.

### mitm {#http-mitm}

Каждая запись — один хост для расшифровки. Без порта имеется в
виду 443:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
```

| Форма | Примечания |
|---|---|
| `*.example.com` | Без порта означает 443 |
| `*.example.com:*` | Все порты |
| `*.example.com:8443` | Только этот порт |

### force-http-engine {#http-force-http-engine}

Каждая запись — один хост, как `force-http-engine-hosts` в
`[General]` Surge. Совпадающий открытый HTTP идёт через
HTTP-движок, а его TLS не расшифровывается:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

### url-rewrite {#http-url-rewrite}

Псевдоним `rewrite` — то же, что `url-rewrite`:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
```

Каждая запись — `<регулярное выражение URL> [<замена>] <тип>`,
части разделены пробелами и пробелов не содержат.

| Тип | Замена | Примечания |
|---|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | Необязательна, или `-` | Отвечает отказом, в пяти формах |
| `302`, `307` | Обязательна | Перенаправляет на цель из замены |
| `transparent`, `header` | Обязательна | Переписывает URL на замену и пересылает |

### header-rewrite {#http-header-rewrite}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

Каждая запись — `<регулярное выражение URL> <фаза>-<действие> <имя заголовка> [значение]`,
фаза — `request` или `response`.

| Действие | Значение | Примечания |
|---|---|---|
| `add` | Остаток текста до конца строки, пробелы допустимы | Добавляет заголовок |
| `del` | Нет | Удаляет заголовок |
| `replace` | Остаток текста до конца строки, пробелы допустимы | Заменяет значение заголовка |
| `replace-regex` | `<регулярное выражение> <замена>` | Замена по регулярному выражению в значении заголовка; замена может содержать пробелы |

### body-rewrite {#http-body-rewrite}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Каждая запись — `<регулярное выражение URL> <фаза>-<действие> …`,
фаза — `request` или `response`.

| Действие | Параметры | Примечания |
|---|---|---|
| `replace-regex` | Регулярное выражение и замена парами | Замена по регулярному выражению в теле; ни одна часть пары не содержит пробелов |
| `jq` | Выражение jq | Выполняет jq над телом; выражение — остаток текста |
| `json-add` | Пути ключей и значения парами | Пишет только отсутствующие или `null` пути |
| `json-replace` | Пути ключей и значения парами | Трогает только пути, не являющиеся ни `null`, ни `false` |
| `json-del` | Пути ключей | Удаляет только пути, не являющиеся ни `null`, ни `false` |

Пути ключей — как в Loon: `data.ads[0].id`, с необязательным
префиксом `$` или `$.`. Значение, записываемое `json-add` или
`json-replace`, — значение JSON, когда оно записано как JSON,
и эта строка в противном случае.

### mock {#http-mock}

Каждая запись — сопоставление:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `match` | Регулярное выражение URL | Обязательно | Совпадающие запросы |
| `text` | Строка | Пусто | Тело ответа |
| `base64` | Строка | — | Тело ответа в base64 |
| `status-code` | Целое число | `200` | Статус ответа |
| `headers` | Сопоставление | Пусто | Имена заголовков к значениям или спискам значений |

- `Content-Type` по умолчанию для `text` —
  `text/plain; charset=utf-8`; для `base64` —
  `application/octet-stream`. Если даны оба, тело — содержимое
  `base64`; без обоих тело пустое.
- При записи `Content-Type` в `headers` итоговый
  `Content-Type` — её значение.

### script {#http-script}

Каждая запись — сопоставление, а `name` соответствует скрипту
в одноимённой записи [`script-providers`](#script-providers):

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `name` | Строка | Обязательно | Имя скрипта, оно же ключ в `script-providers` |
| `type` | `request` / `response` | Обязательно | Фаза |
| `match` | Регулярное выражение URL | Обязательно | Совпадающие запросы |
| `require-body` | Логическое | `false` | При `true` ждёт полное тело |
| `binary-mode` | Логическое | `false` | При `true` тело передаётся скрипту как байты |
| `max-size` | Целое число | `0` | Предел размера тела |
| `timeout` | Число (секунды) | Не задано | Время ожидания скрипта |
| `argument` | Строка | Пусто | Аргумент, передаваемый скрипту |

## cron {#cron}

Каждая запись `cron.script` пишется, как в
[`http.script`](#http-script), с выражением cron в качестве
триггера:

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

| Имя | Примечания |
|---|---|
| `cron` | Выражение cron, обязательно |

## script-providers {#script-providers}

`script-providers` даёт код каждого скрипта по имени скрипта.
Ключ совпадает с `name` в `http.script` и `cron.script`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `url` | Строка | — | URL скрипта |
| `path` | Строка | — | Путь скрипта |
| `payload` | Строка | — | Полный текст скрипта |

Когда даны все три, действующий скрипт — скрипт из `url`; без
`url` — скрипт из `path`; без `url` и `path` — `payload`.

## rules {#rules}

Каждая запись `rules` — одна строка правила, синтаксис как в
`[Rule]` Surge. Набор правил, объявленный в `rule-providers`,
упоминается как `RULE-SET,<имя>,<политика>`:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

## rule-providers {#rule-providers}

`rule-providers` объявляет наборы правил по именам, чтобы на них
ссылались [`rules`](#rules). Содержимое набора правил
записывается inline или даётся по URL:

```yaml
rule-providers:
  extra:
    behavior: domain
    type: inline
    payload:
      - ads.example.com
      - tracker.example.net
  remote:
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
    interval: 86400
```

| Имя | Значения | По умолчанию | Примечания |
|---|---|---|---|
| `behavior` | `domain` / `ipcidr` / `classical` | Обязательно | Форма содержимого |
| `format` | `yaml` / `text` / `mrs` | `yaml` | Формат содержимого |
| `type` | `inline` / `http` | `http` | Источник |
| `payload` | Список | — | Содержимое при `type: inline`; см. ниже |
| `url` | Строка | — | Обязателен при `type: http` или опущенном `type` |
| `interval` | Целое число (секунды) | — | Интервал обновления |

При `type: inline` каждая запись `payload` по `behavior` —:

| `behavior` | Каждая запись |
|---|---|
| `domain` | Один домен |
| `ipcidr` | Один CIDR |
| `classical` | Одно правило без политики |

## dns {#dns}

`dns` содержит серверы DNS, фильтр fake-ip и сервер для
отдельных доменов:

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

| Имя | Тип | По умолчанию | Примечания |
|---|---|---|---|
| `nameserver` | Список серверов или одно значение | Пусто | Серверы DNS |
| `default-nameserver` | Список серверов или одно значение | Пусто | Серверы DNS по умолчанию |
| `fake-ip-filter` | Список или одно значение | Пусто | Список фильтра fake-ip |
| `nameserver-policy` | Сопоставление | Пусто | Домены к серверу или списку серверов |

Формы серверов — как в `[General]` Surge: IP (с необязательным
портом, IPv6 в скобках), `system` / `syslib` или URL со схемой
`udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`, `dhcp`
или `rcode`.

Итоговый порядок трёх ключей-списков (`nameserver`,
`default-nameserver` и `fake-ip-filter`): по умолчанию этот
список первым, соответствующий список профиля после него; при
метке `#!append` в комментарии в строке ключа список профиля
первым, этот список после него; при `#!replace` остаётся
только этот список. В примере выше `nameserver` идёт после
`nameserver` профиля.

## hosts {#hosts}

`hosts` — сопоставление доменов с целями разрешения, значение —
одна цель или список целей:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

| Значение | Примечания |
|---|---|
| IP или домен-псевдоним, или их список | Домен разрешается в эти цели |
| `server:<сервер DNS>` | `nameserver-policy` этого домена; формы серверов как в `dns` |
| `script:<имя скрипта>` | Разрешается этим скриптом `dns` |
