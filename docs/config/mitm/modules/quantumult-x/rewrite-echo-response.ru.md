---
description: "Перезапись Quantumult X в MITM Concord: тип echo-response."
---

# <span class="concord-new-title">`echo-response`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#echo-response}

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### <span class="concord-new-title">Первый сегмент заголовков</span> {#echo-response-first}

Первый сегмент заголовков — Content-Type.

### <span class="concord-new-title">Следующие сегменты заголовков</span> {#echo-response-rest}

Каждый следующий сегмент, отделённый буквальным `\r\n`, — `<имя>: <значение>`; имя может встречаться в нескольких сегментах, все сохраняются в ответе.

### <span class="concord-new-title">Файл</span> {#echo-response-file}

Файл — относительный путь (вложение модуля) или URL.

### <span class="concord-new-title">Если опущено</span> {#echo-response-omitted}

Сегмент Content-Type и файл обязательны; остальные заголовки ответа могут отсутствовать.

### <span class="concord-new-title">`mitm.map-local`</span> {#echo-response-target}

Попадает в `mitm.map-local`.

### <span class="concord-new-title">Ответ</span> {#echo-response-response}

При совпадении отвечает напрямую этим файлом как телом, статус 200; запрос не идёт вверх по цепочке.

### <span class="concord-new-title">`Content-Type`</span> {#echo-response-content-type}

### <span class="concord-new-title">Первое совпадение</span> {#echo-response-first-match}
