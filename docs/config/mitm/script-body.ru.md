---
description: "Параметры скриптов MITM в Concord: requires-body, binary-body-mode, full-header-mode и max-size."
---

# Параметры выполнения

## requires-body {#requires-body}

Определяет, читают ли HTTP-скрипты тело целиком; по умолчанию `false`.

#### true {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Выполняет скрипт после полного чтения тела; тело появляется в `$request.body` или `$response.body`.

##### Content-Encoding {#requires-body-encoding}

Если тело содержит `Content-Encoding`, скрипт получает декодированный текст; если скрипт не изменяет тело, исходные сжатые данные и заголовок кодировки отправляются как есть, а изменённое тело отправляется без сжатия с удалённым заголовком кодировки.

#### false {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Выполняется, как только приходят заголовки, без чтения тела, поэтому ни `$request.body`, ни `$response.body` не появляются.

### Варианты записи значения {#requires-body-spellings}

Эти переключатели принимают `true`, `1`, `yes`, `false`, `0` и `no` без учёта регистра; пустое значение равносильно `false`. `binary-body-mode` и `full-header-mode` используют те же варианты записи.

### Пустое тело {#requires-body-empty}

Даже при `requires-body=true`, если тело пустое, свойство `body` в скрипте всё равно не появляется.

## binary-body-mode {#binary-body-mode}

Определяет представление `body` в HTTP-скриптах; по умолчанию `false`. Реально влияет на переданное тело только при `requires-body=true`.

#### false {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` передаётся в виде строки.

#### true {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` передаётся как `Uint8Array`, поэтому байты можно обрабатывать напрямую по индексу; тело, возвращаемое через `$done`, также может быть `ArrayBuffer` или его представлением.

### Строки модулей Quantumult X {#binary-body-mode-quantumult-x}

В скриптах для строк модулей Quantumult X `body` обычно является строкой, а для содержимого не в UTF-8 становится байтами; также предоставляется `bodyBytes` (`ArrayBuffer`).

## full-header-mode {#full-header-mode}

Определяет структуру `headers` в HTTP-скриптах; по умолчанию `false`.

#### false {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` — обычный объект с ключами из канонизированных имён заголовков; несколько значений одного имени объединяются в одну строку через `, `. Чтение, запись и удаление по имени нечувствительны к регистру.

#### true {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` становится массивом записей `{field, value}`, упорядоченным по имени заголовка; каждое значение одного имени занимает отдельную запись.

### headers, возвращаемые $done {#full-header-mode-done}

При любом режиме `headers`, возвращаемый в `$done`, можно записать как объект или как массив записей `{field, value}`.

### trailers {#full-header-mode-trailers}

Трейлеры ответа `trailers` следуют тому же формату и появляются только после полного чтения тела и при наличии трейлеров.

## max-size {#max-size}

Ограничивает размер тела, которое может прочитать скрипт, в байтах; по умолчанию берётся `limits.max-body-size`. Действует только для HTTP-скриптов с `requires-body=true`. При превышении предела скрипт не выполняется, а тело продолжает передаваться как есть.

#### 0 {#max-size-0}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

Если параметр не указан или записан как `0`, в качестве предела используется `limits.max-body-size`.

#### max-size=1048576 {#max-size-positive}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

Положительное число задаёт предел, который не превышает `limits.body-buffer`.

#### -1 {#max-size-minus-1}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

Значение `-1` позволяет использовать весь `limits.body-buffer`.

Тело, созданное скриптом через `$done` и отправляемое вместе с сообщением (включая напрямую сконструированный ответ), также занимает `limits.body-buffer` до момента фактической отправки. Если лимита буфера недостаточно, этот запуск скрипта считается неуспешным: сообщение отправляется как есть, а запрос, на который скрипт запроса собирался ответить напрямую, вместо этого перенаправляется вышестоящему серверу.
