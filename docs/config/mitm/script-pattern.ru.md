---
description: "Параметры скриптов MITM в Concord: pattern, request-head и response-head."
---

# <span class="concord-new-title">pattern / request-head / response-head</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-field">pattern</span> {#pattern}

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

Шаблон URL HTTP-скриптов, обязателен.

### <span class="concord-new-field">Поиск совпадения</span> {#pattern-search}

Ищет совпадение по полному URL. `^` и `$` — собственные якоря шаблона.

### <span class="concord-new-field">Регистр</span> {#pattern-case}

Совпадение чувствительно к регистру. `(?i)` делает его нечувствительным к регистру.

### <span class="concord-new-field">Старые строки</span> {#pattern-legacy}

Старые строки в модулях — исключение; см. [Старые строки](script-legacy.md#legacy).

## <span class="concord-new-field">request-head</span> {#request-head}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

Шаблон условия для заголовков запроса, необязателен.

### <span class="concord-new-field">Условие совпадения</span> {#request-head-match}

Строка выполняется, когда совпадают и `pattern`, и он. Он совпадает с текстом заголовков запроса.

### <span class="concord-new-field">Нет совпадения</span> {#request-head-no-match}

Когда он не совпадает, следующий скрипт продолжает проверку.

### <span class="concord-new-field">Оба HTTP-типа</span> {#request-head-http-types}

Могут писать оба HTTP-типа. В `http-response` он совпадает с заголовками исходного запроса.

### <span class="concord-new-field">Текст заголовков запроса</span> {#request-head-text}

```text
POST /api/list HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

Окончания строк CRLF и завершающая пустая строка.

## <span class="concord-new-field">response-head</span> {#response-head}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

Шаблон условия для заголовков ответа, необязателен, используется `http-response`.

### <span class="concord-new-field">Условие совпадения</span> {#response-head-match}

Строка выполняется, когда совпадают и `pattern`, и он.

### <span class="concord-new-field">Текст заголовков ответа</span> {#response-head-text}

```text
HTTP/1.1 200 OK
Content-Type: application/json

```

Окончания строк CRLF и завершающая пустая строка.
