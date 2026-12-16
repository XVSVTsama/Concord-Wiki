---
description: "Перезапись Quantumult X в MITM Concord: типы url и url-and-header."
---

# <span class="concord-new-title">`url` / `url-and-header`</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-title">`url`</span> {#url}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Позиция</span> {#url-position}

### <span class="concord-new-title">Если опущено</span> {#url-omitted}

### <span class="concord-new-title">Совпадение</span> {#url-matching}

Строка оценивается только по регулярному выражению URL.

### <span class="concord-new-title">Что определяет тип</span> {#url-type}

Тип после `url` определяет, в какой список попадает строка и на какой стадии выполняется; см. разделы типов.

## <span class="concord-new-title">`url-and-header`</span> {#url-and-header}

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### <span class="concord-new-title">Позиция</span> {#url-and-header-position}

### <span class="concord-new-title">Выражение заголовков запроса</span> {#url-and-header-regex}

Выражение заголовков может содержать пробелы; это весь текст между выражением URL и `url-and-header`.

### <span class="concord-new-title">Если опущено</span> {#url-and-header-omitted}

### <span class="concord-new-title">Совпадение</span> {#url-and-header-matching}

Строка выполняется, только когда совпадают и URL, и текст заголовков запроса.

### <span class="concord-new-title">Текст заголовков запроса</span> {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

В тексте заголовков первая строка — строка запроса, каждая следующая — один `имя: значение`; строки заканчиваются CRLF, а завершает текст пустая строка.

### <span class="concord-new-title">Строка запроса</span> {#url-and-header-request-line}

Строка запроса содержит только метод, путь и версию; хост стоит в строке `Host:` сразу после неё.

### <span class="concord-new-title">Типы, к которым применимо</span> {#url-and-header-types}

Это условие может нести любой тип, включая типы ответа и скриптовые; оно всегда оценивается по заголовкам запроса.

### <span class="concord-new-title">Оценка внутри стадии</span> {#url-and-header-stage}

Внутри одной стадии условие на заголовки каждой строки оценивается по заголовкам начала этой стадии.
