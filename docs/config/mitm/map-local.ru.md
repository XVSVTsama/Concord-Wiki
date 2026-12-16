---
description: "Строка перезаписи map-local MITM в Concord: ответ фиксированными данными на совпадающий URL без отправки запроса наверх."
---

# <span class="concord-new-title">map-local</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#map-local}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Выполняется только первая совпавшая строка, запрос наверх не отправляется.

```text
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

## <span class="concord-new-field">Форма параметра</span> {#map-local-parameter-form}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

Параметры могут идти в любом порядке, имена параметров нечувствительны к регистру.

## <span class="concord-new-field">Один параметр несколько раз</span> {#map-local-duplicate-parameter}

Если один и тот же параметр появляется несколько раз, действует последний из них.

## <span class="concord-new-field">data-type</span> {#data-type}

`text`, `json`, `base64`, `tiny-gif`, `file`, признаётся только нижний регистр; по умолчанию `file`

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">text</span> {#data-type-text}

Текстовое тело отвечает как написано. `Content-Type` по умолчанию: `text/plain; charset=utf-8`.

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

### <span class="concord-new-field">json</span> {#data-type-json}

Текстовое тело отвечает как написано. `Content-Type` по умолчанию: `application/json`.

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">base64</span> {#data-type-base64}

Тело в кодировке base64, перед ответом декодируется. `Content-Type` по умолчанию: `application/octet-stream`.

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

### <span class="concord-new-field">tiny-gif</span> {#data-type-tiny-gif}

`data` не влияет на ответ, всегда отвечает GIF 1×1. `Content-Type` по умолчанию: `image/gif`.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

### <span class="concord-new-field">file</span> {#data-type-file}

Имя файла в каталоге ресурсов (`mitm/resources/` под домашним каталогом). `Content-Type` по умолчанию: Зависит от расширения, при других расширениях — `application/octet-stream`.

```text
^https://cdn\.example\.com/app\.js data=app.js
```

`Content-Type` по умолчанию, определяемый по расширению для `file`, покрывает эти расширения:

- `avif`
- `css`
- `gif`
- `htm`, `html`
- `jpeg`, `jpg`
- `js`, `mjs`
- `json`
- `pdf`
- `png`
- `svg`
- `wasm`
- `webp`
- `xml`
- `txt`

## <span class="concord-new-field">data</span> {#data}

Данные тела, смысл зависит от `data-type`. При `tiny-gif` этот параметр не влияет на ответ и может опускаться; в остальных случаях по умолчанию пусто

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

## <span class="concord-new-field">status-code</span> {#status-code}

Целое число от 200 до 999, по умолчанию 200

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

## <span class="concord-new-field">header</span> {#map-local-header}

Заголовки ответа. Если `Content-Type` не задан, используется значение по умолчанию для `data-type`

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
```

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="Name: value|Name2: value2"
```

Когда значение содержит `:`, каждая часть, разделённая `|`, становится одним заголовком ответа.

```text
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

Когда значение не содержит `:`, каждая строка результата декодирования base64 становится одним заголовком ответа.

Одно имя заголовка может появляться несколько раз, и все они сохраняются
в ответе.

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```
