# <span class="concord-new-title">http</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http}

Каждый ключ под `http` содержит список, по одной записи в
элементе.

## mitm {#http-mitm}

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

## force-http-engine {#http-force-http-engine}

Каждая запись — один хост, как `force-http-engine-hosts` в
`[General]` Surge. Совпадающий открытый HTTP идёт через
HTTP-движок, а его TLS не расшифровывается:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

## url-rewrite {#http-url-rewrite}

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

## header-rewrite {#http-header-rewrite}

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

## body-rewrite {#http-body-rewrite}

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

## mock {#http-mock}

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

## script {#http-script}

Каждая запись — сопоставление, а `name` соответствует скрипту
в одноимённой записи [`script-providers`](cron.md#script-providers):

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
