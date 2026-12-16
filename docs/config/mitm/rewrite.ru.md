---
description: "Строки перезаписи MITM в Concord: списки и выполнение, общий синтаксис и условия по заголовкам."
---

# <span class="concord-new-title">Строки перезаписи</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite}

```text
^https://ads\.example\.com/ reject-dict
```

Хост HTTPS находится в [`hostname`](index.md#hostname), устройство доверяет CA. Открытый HTTP не расшифровывается.

## <span class="concord-new-field">Списки и выполнение</span> {#lists-and-execution}

### <span class="concord-new-field">Пять списков</span> {#five-lists}

- `url-rewrite`
- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`

### <span class="concord-new-field">Пустые строки и комментарии</span> {#blank-and-comment-lines}

```text
# comment

```

### <span class="concord-new-field">Порядок выполнения</span> {#execution-order}

**перезапись заголовков запроса → перезапись URL и Map Local → подмена тела запроса → перезапись тела запроса → скрипты запроса**

**перезапись заголовков ответа → перезапись тела ответа → скрипты ответа**

### <span class="concord-new-field">Первое совпадение</span> {#first-match}

- `url-rewrite`
- `map-local`
- `request-body-mock`

Три вида выше выполняют только первую совпавшую строку.

### <span class="concord-new-field">Все совпадения</span> {#all-matches}

- `header-rewrite`
- `body-rewrite`

Два вида выше выполняют все строки в порядке списка. Последующие строки видят то, что изменили предыдущие.

## <span class="concord-new-field">Общий синтаксис</span> {#通用语法}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

```text
http-response ^https://api\.example\.com/ "a b" "c d"
```

```text
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
```

```text
^https://api\.example\.com/config data-type=json data="{"k":1}"
```

```text
^https://ads\.example\.com/ reject-dict
```

Строка совпадает, когда её регулярное выражение URL совпадает с любой частью всего URL; `^` ограничивает совпадение началом.

```text
^(?i)https://ads\.example\.com/ reject-dict
```

Регулярные выражения по умолчанию чувствительны к регистру. `(?i)` означает нечувствительность к регистру.

### <span class="concord-new-field">$1</span> {#ref-1}

Группа захвата 1; пусто, если группа не участвовала в совпадении.

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

### <span class="concord-new-field">$2</span> {#ref-2}

Группа захвата 2; пусто, если группа не участвовала в совпадении.

```text
^https://old\.example\.com/([^/]+)/(.*)$ https://new.example.com/$2 header
```

### <span class="concord-new-field">${host}</span> {#ref-name}

Содержимое именованной группы захвата `(?<host>…)`

```text
^https://(?<host>[^.]+)\.example\.com/ https://example.com/${host} header
```

### <span class="concord-new-field">$&</span> {#ref-amp}

Весь совпавший текст.

```text
^https://api\.example\.com/.*$ https://new.example.com/$& header
```

### <span class="concord-new-field">$0</span> {#ref-0}

Весь совпавший текст.

```text
^https://api\.example\.com/.*$ https://new.example.com/$0 header
```

### <span class="concord-new-field">$`</span> {#ref-backtick}

Текст перед совпадением

```text
^https://api\.example\.com/.*$ https://new.example.com/$` header
```

### <span class="concord-new-field">$'</span> {#ref-quote}

Текст после совпадения

```text
^https://api\.example\.com/.*$ https://new.example.com/$' header
```

### <span class="concord-new-field">$_</span> {#ref-underscore}

Весь заменяемый текст

```text
^https://api\.example\.com/.*$ https://new.example.com/$_ header
```

### <span class="concord-new-field">$$</span> {#ref-dollar}

Буквальный `$`

```text
^https://api\.example\.com/ https://new.example.com/$$ header
```

## <span class="concord-new-field">Условия по заголовкам</span> {#头部条件}

- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`
- HTTP-скрипты

Соответствующая форма в `url-rewrite` — `url-and-header`.

### <span class="concord-new-field">request-head</span> {#request-head}

Могут нести правила запроса и ответа; проверяется по тексту заголовков запроса.

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

### <span class="concord-new-field">response-head</span> {#response-head}

Могут нести правила ответа; проверяется по тексту заголовков ответа.

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

### <span class="concord-new-field">Оба условия вместе</span> {#both-head-conditions}

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

Оба условия могут появляться вместе, и строка выполняется, когда совпадают оба. Каждый вид появляется не более одного раза, имена условий нечувствительны к регистру.

### <span class="concord-new-field">Текст заголовков</span> {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

Строки оканчиваются CRLF, а пустая строка завершает текст.

#### <span class="concord-new-field">Строка запроса</span> {#head-text-request-line}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
```

Строка запроса содержит только метод, путь и версию, без хоста. Хост находится в строке `Host:` сразу после неё.

#### <span class="concord-new-field">Строка статуса</span> {#head-text-status-line}

```text
HTTP/1.1 404 Not Found
```

#### <span class="concord-new-field">Форма имён заголовков</span> {#head-text-header-names}

```text
Content-Type: application/json
```

Имена заголовков имеют форму с заглавной буквы.

### <span class="concord-new-field">Момент проверки</span> {#head-condition-timing}

В пределах этапа условия по заголовкам каждой строки проверяются по заголовкам в начале этапа. Перезаписи, выполненные раньше в этапе, не меняют заголовки, по которым проверяются последующие строки.
