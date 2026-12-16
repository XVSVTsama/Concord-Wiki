# <span class="concord-new-title">HTTP-движок</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#http}

Каждый ключ под `http` содержит список, по одной записи в
элементе.

## <span class="concord-new-field">mitm</span> {#http-mitm}

Каждая запись — один хост для расшифровки. Без порта имеется в
виду 443:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
    - "-ads.example.com"
```

Тип: список, каждая запись — одна строка хоста, допустимы подстановочные знаки `*`. Опущен: хосты не присоединяются к списку расшифровки.

### <span class="concord-new-title">`*.example.com`</span> {#mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

Без порта — 443.

### <span class="concord-new-title">`*.example.com:*`</span> {#mitm-host-all-ports}

```yaml
http:
  mitm:
    - "*.example.com:*"
```

Все порты.

### <span class="concord-new-title">`*.example.com:8443`</span> {#mitm-host-port}

```yaml
http:
  mitm:
    - "*.example.com:8443"
```

Только этот порт.

### <span class="concord-new-title">`-ads.example.com`</span> {#mitm-host-exclusion}

```yaml
http:
  mitm:
    - "-ads.example.com"
```

Префикс `-` — запись-исключение; этот хост не расшифровывается.

Записи присоединяются к списку `hostname` MITM профиля.
Совпадающий HTTPS расшифровывается и передаётся
HTTP-движку, где перезаписи, `mock` и `script` ниже действуют
на его запросы и ответы; открытый HTTP от этого списка не
зависит.

## <span class="concord-new-field">force-http-engine</span> {#http-force-http-engine}

Каждая запись — один хост, как `force-http-engine-hosts` в
`[General]` Surge. Совпадающий открытый HTTP идёт через
HTTP-движок, а его TLS не расшифровывается:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
    - "*:4480"
```

Тип: список, каждая запись — одна строка хоста, допустимы порты и подстановочные знаки `*`. Опущен: хосты не присоединяются к этому списку.

Его разделение труда с `mitm` — по протоколу: `mitm`
определяет, какой HTTPS расшифровывается, а
`force-http-engine` — какие соединения открытого HTTP входят
в HTTP-движок, чтобы на них действовали перезаписи и скрипты.

## <span class="concord-new-field">url-rewrite</span> {#http-url-rewrite}

Псевдоним `rewrite` — то же, что `url-rewrite`; записи под
двумя ключами имеют одну семантику списка:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Тип: список, каждая запись — одна строка. Опущен: записей перезаписи URL нет.

Каждая запись — `<регулярное выражение URL> [<замена>] <тип>`,
части разделены пробелами и пробелов не содержат. Регулярное
выражение ищет совпадение во всём URL; выполняется только
первая совпадающая запись. Замена заменяет только совпавшую
часть, остальное сохраняется, и можно ссылаться на группы
захвата, как `$1` выше.

Отказы и перенаправления отвечают напрямую, и поздние этапы
не выполняются; после перезаписи `transparent` / `header`
`mock` сопоставляется с новым URL.

### <span class="concord-new-title">reject</span> {#reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject
    - ^https://ads\.example\.com/ - reject
```

Замену можно опустить или записать `-`. Ответ — пустой ответ 404, вверх не отправляется.

### <span class="concord-new-title">reject-200</span> {#reject-200}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-200
    - ^https://ads\.example\.com/ - reject-200
```

Замену можно опустить или записать `-`. Ответ — пустой ответ 200.

### <span class="concord-new-title">reject-img</span> {#reject-img}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-img
    - ^https://ads\.example\.com/ - reject-img
```

Замену можно опустить или записать `-`. Ответ — GIF 1×1 со статусом 200.

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-dict
    - ^https://ads\.example\.com/ - reject-dict
```

Замену можно опустить или записать `-`. Ответ — `{}` со статусом 200.

### <span class="concord-new-title">reject-array</span> {#reject-array}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-array
    - ^https://ads\.example\.com/ - reject-array
```

Замену можно опустить или записать `-`. Ответ — `[]` со статусом 200.

### <span class="concord-new-title">302</span> {#302}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

Замена обязательна. Перенаправление со статусом 302; `Location` — цель из замены, тело пустое.

### <span class="concord-new-title">307</span> {#307}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 307
```

Замена обязательна. Перенаправление со статусом 307; `Location` — цель из замены, тело пустое.

### <span class="concord-new-title">transparent</span> {#transparent}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

Замена обязательна. URL переписывается заменой и пересылается, без уведомления клиента.

### <span class="concord-new-title">header</span> {#header}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Замена обязательна. URL переписывается заменой и пересылается, без уведомления клиента.

## <span class="concord-new-field">header-rewrite</span> {#http-header-rewrite}

Тип: список, каждая запись — одна строка. Опущен: записей перезаписи заголовков нет.

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

Каждая запись — `<регулярное выражение URL> <фаза>-<действие> <имя заголовка> [значение]`,
фаза — `request` или `response`, определяющая, заголовки
запроса или ответа редактируются. Все совпадающие записи
выполняются по порядку списка, поздние видят заголовки,
изменённые ранними; имена заголовков сопоставляются без учёта
регистра.

### <span class="concord-new-title">add</span> {#header-rewrite-add}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

Значение — остаток строки, может содержать пробелы. Добавляет один заголовок; существующий заголовок с тем же именем сосуществует с ним.

### <span class="concord-new-title">del</span> {#header-rewrite-del}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

Значение не пишется. Удаляет все значения этого заголовка.

### <span class="concord-new-title">replace</span> {#header-rewrite-replace}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace Server concord
```

Значение — остаток строки, может содержать пробелы. Заменяет все значения этого заголовка этим одним.

### <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

Значение — `<regex> <замена>`. Заменяет по регулярному выражению каждое значение этого заголовка, все совпадения; замена может содержать пробелы и ссылаться на группы захвата.

## <span class="concord-new-field">body-rewrite</span> {#http-body-rewrite}

Тип: список, каждая запись — одна строка. Опущен: записей перезаписи тела нет.

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Каждая запись — `<регулярное выражение URL> <фаза>-<действие> …`,
фаза — `request` или `response`. Все совпадающие записи
выполняются по порядку списка, поздние видят тело, изменённое
ранними.

Пути ключей — как в Loon: `data.ads[0].id`, с необязательным
префиксом `$` или `$.`. Значение, записываемое `json-add` или
`json-replace`, — значение JSON, когда оно записано как JSON,
и эта строка в противном случае.

### <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Аргументы — пары «регулярное выражение и замена», возможно несколько. Заменяет тело по парам, каждая пара видит результат предыдущей; ни одна часть пары не содержит пробелов, замена может ссылаться на группы захвата.

### <span class="concord-new-title">jq</span> {#body-rewrite-jq}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

Аргумент — выражение jq, остаток строки, может содержать пробелы. Выполняет jq над телом.

### <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

Аргументы — пары «путь ключа и значение». Пишет только отсутствующие пути или пути со значением `null`.

### <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-replace data.ad false
```

Аргументы — пары «путь ключа и значение». Трогает только пути, которые не `null` и не `false`.

### <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads
```

Аргумент — путь ключа. Удаляет только пути, которые не `null` и не `false`.

## <span class="concord-new-field">mock</span> {#http-mock}

Каждая запись — сопоставление, дающее совпадающим запросам
статичный ответ; запрос не идёт вверх по потоку, и выполняется
только первая совпадающая запись:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

### <span class="concord-new-field">match</span> {#mock-match}

Тип: регулярное выражение URL, обязательно.

```yaml
    - match: ^https://api\.example\.com/ping
```

`match` определяет, на какие запросы отвечает запись:
регулярное выражение ищет совпадение во всём URL, с учётом
регистра. С `text` / `base64`, `status-code` и `headers` той
же записи оно образует один статичный ответ.

### <span class="concord-new-field">text</span> {#mock-text}

Тип: строка. Опущен: тело пустое (при `base64` в той же записи побеждает `base64`).

```yaml
      text: '{"ok":true}'
```

`text` — тело ответа как текст, с `Content-Type` по
умолчанию `text/plain; charset=utf-8`; `Content-Type` в
`headers` занимает его место.

### <span class="concord-new-field">base64</span> {#mock-base64}

Тип: строка, в кодировке base64. Опущен: тело — `text` той же записи.

```yaml
      base64: 'CgVUZXJyeQ=='
```

`base64` — тело ответа в base64, декодируется для ответа, с
`Content-Type` по умолчанию `application/octet-stream`. Если
даны и `text`, и `base64`, тело — содержимое `base64`; без
обоих тело пустое.

### <span class="concord-new-field">status-code</span> {#mock-status-code}

Тип: целое число. Опущен: `200`.

```yaml
      status-code: 201
```

`status-code` — статус ответа, независимый от источника тела
(`text` / `base64`).

### <span class="concord-new-field">headers</span> {#mock-headers}

Тип: сопоставление, имена заголовков к значениям или спискам значений. Опущен: только `Content-Type` по умолчанию.

```yaml
      headers:
        Content-Type: application/json
        X-Tag:
          - a
          - b
```

`headers` даёт заголовки ответа: значение-список заставляет
одноимённый заголовок появляться несколько раз, все
сохраняются. При записи `Content-Type` итоговый
`Content-Type` — её значение, заменяющее значение по
умолчанию для `text` / `base64`.

## <span class="concord-new-field">script</span> {#http-script}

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

### <span class="concord-new-field">name</span> {#script-name}

Тип: строка, обязательно.

```yaml
      name: clean
```

`name` — имя скрипта и одновременно его ключ в
`script-providers`: выполняется код одноимённой записи —
`url`, `path` или `payload`. Одно `name` может встречаться в
нескольких записях `script`, повешенное на разные значения
`match` и `type`.

### <span class="concord-new-field">type</span> {#script-type}

Значения: `request`, `response`; обязательно.

```yaml
      type: response
```

Внутри одного этапа выполняется первая запись, чей `match` совпал; остальные не выполняются.

#### <span class="concord-new-title">request</span> {#script-type-request}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: request
```

`request` выполняется перед отправкой запроса.

#### <span class="concord-new-title">response</span> {#script-type-response}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
```

`response` выполняется после возврата ответа, перед передачей клиенту.

### <span class="concord-new-field">match</span> {#script-match}

Тип: регулярное выражение URL, обязательно.

```yaml
      match: ^https://api\.example\.com/
```

`match` определяет, на какие запросы повешена запись:
регулярное выражение ищет совпадение во всём URL, с учётом
регистра. При `type: response` оно по-прежнему
сопоставляется с URL исходного запроса.

### <span class="concord-new-field">require-body</span> {#script-require-body}

Тип: логическое. Опущен: `false`.

```yaml
      require-body: true
```

При `true` скрипт выполняется, когда полное тело прибыло,
тело — в `$request.body` или `$response.body`; при `false`
он выполняется, когда прибывают заголовки, и `body` не
появляется. Он принадлежит вместе с `binary-mode` и
`max-size` к стороне чтения тела: те два действуют, только
когда тело читается.

### <span class="concord-new-field">binary-mode</span> {#script-binary-mode}

Тип: логическое. Опущен: `false`.

```yaml
      binary-mode: true
```

`binary-mode` определяет форму `body`: строка при `false`,
`ArrayBuffer` при `true`. При совместном использовании с
`require-body: true` тело, которое читает скрипт, принимает
эту форму.

### <span class="concord-new-field">max-size</span> {#script-max-size}

Тип: целое число (байты). Опущен или `0`: предел — `limits.max-body-size` профиля.

```yaml
      max-size: 1048576
```

`max-size` — предел тела, которое может прочитать скрипт,
действующий при `require-body: true`: положительное значение
— предел (не выше `limits.body-buffer`), а `-1` берёт полный
`limits.body-buffer`.

### <span class="concord-new-field">timeout</span> {#script-timeout}

Тип: число (секунды), допустимы дроби. Опущен: время ожидания скрипта по умолчанию, `5` секунд.

```yaml
      timeout: 10
```

`timeout` — время ожидания одного запуска в секундах, с
пределом `60` секунд для HTTP-скриптов; большее значение
считается как `60`, а время ожидания перед запуском входит в
него. У скриптов по расписанию другой предел, см.
[`timeout` в `cron`](cron.md#cron-timeout).

### <span class="concord-new-field">argument</span> {#script-argument}

Тип: строка. Опущен: пусто.

```yaml
      argument: "region=${args.region}"
```

`argument` — аргумент, передаваемый скрипту, читается как
`$argument`. `${args.<имя>}` внутри него подставляется
сначала, по [правилам подстановки](arguments.md#args-fill),
так что пример в итоге — `region=` плюс выбранное значение
`region`.
