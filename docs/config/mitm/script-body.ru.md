---
description: "Параметры скриптов MITM в Concord: requires-body, binary-body-mode, full-header-mode и max-size."
---

# <span class="concord-new-title">requires-body / binary-body-mode / full-header-mode / max-size</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-field">requires-body</span> {#requires-body}

Как HTTP-скрипты читают тело, по умолчанию `false`.

#### <span class="concord-new-field">true</span> {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

Выполняется после полного чтения тела. Тело находится в `$request.body` или `$response.body`.

##### <span class="concord-new-field">Content-Encoding</span> {#requires-body-encoding}

Когда тело несёт `Content-Encoding`, скрипт читает декодированное тело. Когда скрипт не меняет тело, исходное кодирование отправляется как есть.

#### <span class="concord-new-field">false</span> {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

Выполняется, как только приходят заголовки. `$request.body` и `$response.body` не появляются.

### <span class="concord-new-field">Написания значения</span> {#requires-body-spellings}

`true`, `1`, `yes`, `false`, `0`, `no`. Написания выше нечувствительны к регистру, а пустое значение — `false`. `binary-body-mode` и `full-header-mode` работают так же.

### <span class="concord-new-field">Пустое тело</span> {#requires-body-empty}

Когда тело пусто, свойство `body` не появляется даже при `true`.

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

Форма `body` в HTTP-скриптах, по умолчанию `false`. Вместе с `requires-body=true` `body` принимает формы ниже.

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` — строка.

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` — `ArrayBuffer`, читаемый через `new Uint8Array($response.body)`. Возвращаемое тело также может быть `ArrayBuffer` или его представлением.

### <span class="concord-new-field">Строки модулей Quantumult X</span> {#binary-body-mode-quantumult-x}

В строках модулей Quantumult X `body` — строка, а при не-UTF-8 — байты. Есть также `bodyBytes` (`ArrayBuffer`).

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

Форма `headers` в HTTP-скриптах, по умолчанию `false`.

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` — объект с ключами из канонических имён заголовков, повторяющиеся значения соединяются через `, `. Чтение и запись по имени нечувствительны к регистру.

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` — массив записей `{field, value}`, отсортированный по имени. Повторяющиеся значения занимают по одной записи.

### <span class="concord-new-field">headers, возвращаемые $done</span> {#full-header-mode-done}

В обеих формах `headers`, возвращаемые `$done`, можно писать объектом или массивом записей.

### <span class="concord-new-field">trailers</span> {#full-header-mode-trailers}

`trailers` ответа принимают ту же форму. Они появляются, когда полное тело было прочитано и они существуют.

## <span class="concord-new-field">max-size</span> {#max-size}

Верхний предел тела, которое может прочитать скрипт, в байтах, значение по умолчанию — `limits.max-body-size`. Для типов HTTP, действует при `requires-body=true`.

#### <span class="concord-new-field">0</span> {#max-size-0}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

Не записано или записано `0`: предел — `limits.max-body-size`.

#### <span class="concord-new-field">max-size=1048576</span> {#max-size-positive}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

Записано положительное число: пределом служит это значение, но не больше `limits.body-buffer`.

#### <span class="concord-new-field">-1</span> {#max-size-minus-1}

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

Записано `-1`: берётся весь `limits.body-buffer`.
