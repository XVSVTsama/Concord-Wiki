---
description: "Строки перезаписи MITM в Concord: url-rewrite, header-rewrite, body-rewrite, map-local, request-body-mock, $1 и request-head/response-head."
---

# Строки перезаписи {#rewrite}

```text
^https://ads\.example\.com/ reject-dict
```

Расшифровываются только HTTPS-подключения, хост которых указан в [`hostname`](hostname.md#hostname) и которым устройство доверяет CA; открытый HTTP не требует расшифровки и сразу переходит к перезаписи.

## Пять списков {#five-lists}

`url-rewrite`, `header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock`

## Пустые строки и комментарии {#blank-and-comment-lines}

```text
# comment

```

### Порядок выполнения {#execution-order}

**Перезапись заголовков запроса → перезапись URL и Map Local → подмена тела запроса → перезапись тела запроса → скрипты запроса**; **Перезапись заголовков ответа → перезапись тела ответа → скрипты ответа**

### Первое совпадение {#first-match}

Три списка `url-rewrite`, `map-local` и `request-body-mock` выполняют только первую совпавшую строку.

### Все совпадения {#all-matches}

`header-rewrite` и `body-rewrite` выполняют все совпавшие строки в порядке списка, поэтому последующие строки видят изменения, уже внесённые предыдущими строками.

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
http-response ^https://api\.example\.com/ "a b" "c d"
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
^https://api\.example\.com/config data-type=json data="{"k":1}"
^(?i)https://ads\.example\.com/ reject-dict
```

Сопоставление URL по регулярному выражению выполняется в режиме поиска: совпадение в любом месте полного URL считается попаданием; только `^` ограничивает совпадение началом URL. По умолчанию регулярные выражения чувствительны к регистру; `(?i)` внутри выражения включает нечувствительность к регистру.

## $1 {#ref-1}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

`$1` в тексте замены раскрывается в содержимое группы захвата 1; если эта группа не участвовала в совпадении, она заменяется пустой строкой.

## $2 {#ref-2}

```text
^https://old\.example\.com/([^/]+)/(.*)$ https://new.example.com/$2 header
```

`$2` соответствует группе захвата 2 и также заменяется пустой строкой, если группа не участвовала в совпадении.

## ${host} {#ref-name}

```text
^https://(?<host>[^.]+)\.example\.com/ https://example.com/${host} header
```

`${name}` раскрывается в текст, захваченный именованной группой `(?<name>…)`; в данном примере используется `host`.

## $& {#ref-amp}

```text
^https://api\.example\.com/.*$ https://new.example.com/$& header
```

`$&` обозначает весь текст, совпавший с регулярным выражением.

## $0 {#ref-0}

```text
^https://api\.example\.com/.*$ https://new.example.com/$0 header
```

`$0`, как и `$&`, обозначает весь совпавший фрагмент.

## $` {#ref-backtick}

```text
^https://api\.example\.com/.*$ https://new.example.com/$` header
```

Раскрывается в часть исходного текста перед этим совпадением.

## $' {#ref-quote}

```text
^https://api\.example\.com/.*$ https://new.example.com/$' header
```

Раскрывается в часть исходного текста после этого совпадения.

## $_ {#ref-underscore}

```text
^https://api\.example\.com/.*$ https://new.example.com/$_ header
```

`$_` раскрывается во весь входной текст, к которому применяется замена, а не только в совпавший фрагмент.

## $$ {#ref-dollar}

```text
^https://api\.example\.com/ https://new.example.com/$$ header
```

`$$` выводит буквальный знак доллара и не запускает раскрытие переменных.

`header-rewrite`, `body-rewrite`, `map-local`, `request-body-mock` и HTTP-скрипты поддерживают добавление условия `request-head` к правилу; правила со стороны ответа могут также добавлять `response-head`. В `url-rewrite` вместо этого используется форма `url-and-header`, в которой после URL задаётся регулярное выражение для заголовков запроса.

## request-head {#request-head}

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

Это условие могут использовать правила как запросов, так и ответов; оно проверяет текст заголовков запроса регулярным выражением.

## response-head {#response-head}

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Это условие доступно только правилам со стороны ответа; проверка выполняется по тексту заголовков ответа.

## Оба условия одновременно {#both-head-conditions}

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

`request-head` и `response-head` могут использоваться вместе; в этом случае строка выполняется только при выполнении обоих условий. Каждое условие можно указать не более одного раза, а ключевые слова условий нечувствительны к регистру.

## Текст заголовков {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

При формировании текста заголовков каждая строка заканчивается CRLF, а в конце добавляется ещё одна пустая строка.

### Строка запроса {#head-text-request-line}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
```

Первая строка запроса содержит только метод, цель запроса и версию HTTP, причём цель не включает имя хоста; имя хоста указывается отдельно в следующей строке `Host:`.

### Строка состояния {#head-text-status-line}

```text
HTTP/1.1 404 Not Found
```

### Форма имён заголовков {#head-text-header-names}

```text
Content-Type: application/json
```

Имена заголовков приводятся к виду из частей через дефис, каждая с заглавной буквы, например `Content-Type`.

## Момент проверки условий {#head-condition-timing}

В начале каждого этапа сначала выбираются правила, которые должны выполняться на этом этапе. Поэтому условия по заголовкам для всех строк одного этапа вычисляются по заголовкам на момент начала этапа; перезаписи, выполненные раньше на том же этапе, не меняют заголовки, которые видят условия последующих строк.
