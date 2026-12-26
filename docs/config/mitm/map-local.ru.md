---
description: "Строка перезаписи map-local MITM в Concord: ответ фиксированными данными на совпадающий URL без отправки запроса на вышестоящий сервер."
---

# map-local {#map-local}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

Ответ определяет первое совпавшее правило, а запрос не отправляется на вышестоящий сервер.

Параметры `key=value` могут следовать в любом порядке, а имена параметров сравниваются без учёта регистра.

## Один параметр несколько раз {#map-local-duplicate-parameter}

Если один и тот же параметр указан несколько раз, последующие значения перекрывают предыдущие, и в итоге используется последнее.

## data-type {#data-type}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

Поддерживаемые значения — `text`, `json`, `base64`, `tiny-gif`, `file`; все они должны быть записаны строчными буквами. Если параметр не указан, по умолчанию используется `file`.

### text {#data-type-text}

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

Текст из `data` возвращается непосредственно как тело; если тип не указан в `header`, `Content-Type` по умолчанию равен `text/plain; charset=utf-8`.

### json {#data-type-json}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

Тело также непосредственно берётся из текста `data`, без дополнительного разбора или форматирования; `Content-Type` по умолчанию — `application/json`.

### base64 {#data-type-base64}

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

`data` декодируется из Base64 и возвращается как двоичное тело; `Content-Type` по умолчанию — `application/octet-stream`.

### tiny-gif {#data-type-tiny-gif}

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

Всегда возвращает GIF 1×1; указание `data` не меняет результат; `Content-Type` по умолчанию — `image/gif`.

### file {#data-type-file}

```text
^https://cdn\.example\.com/app\.js data=app.js
```

`data` — имя файла в каталоге ресурсов (`mitm/resources/` внутри домашнего каталога); этот файл читается и используется как тело ответа.

`Content-Type` по умолчанию определяется по расширению файла; для нераспознанных расширений используется `application/octet-stream`.

Расширения, для которых тип определяется автоматически: `avif`, `css`, `gif`, `htm`, `html`, `jpeg`, `jpg`, `js`, `mjs`, `json`, `pdf`, `png`, `svg`, `wasm`, `webp`, `xml`, `txt`.

## data {#data}

Данные тела ответа; их конкретное значение зависит от `data-type`. При `tiny-gif` этот параметр не участвует в ответе и может быть опущен; для остальных типов по умолчанию используется пустая строка.

## status-code {#status-code}

Код состояния ответа; допускается целое число от 200 до 999, по умолчанию 200.

## header {#map-local-header}

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

Задаёт дополнительные заголовки ответа. Если здесь не указан `Content-Type`, используется значение по умолчанию для `data-type`. Если значение параметра содержит `:`, оно делится по `|`, и каждый сегмент задаёт один заголовок `Name: value`; если `:` отсутствует, всё значение рассматривается как Base64, декодируется и разбивается по переводам строк на несколько заголовков. Одноимённые заголовки могут повторяться, и все их значения сохраняются в ответе.
