---
description: "Перезапись Quantumult X в MITM Concord: типы reject, reject-200, reject-img, reject-dict и reject-array."
---

# Действия reject

Типы серии `reject` на стадии перезаписи URL завершают запрос локально сгенерированным ответом; запрос не отправляется наверх; параметры, коды статуса и тело каждого типа — ниже.

## `reject` {#reject}

```text
^https://ads\.example\.com/ url reject
```

### Параметры {#reject-params}

После имени типа параметры не принимаются; лишний текст делает строку нечитаемой; имя типа обязательно. `reject-200`, `reject-img`, `reject-dict` и `reject-array` тоже не принимают параметров.

### `mitm.url-rewrite` {#reject-target}

Попадает в `mitm.url-rewrite`.

### Ответ {#reject-response}

При совпадении отвечает напрямую кодом статуса 404 и пустым телом; наверх запрос не отправляется.

### Поздние стадии {#reject-later}

Map Local и последующие стадии запроса больше не выполняются.

### Первое совпадение {#reject-first}

Строка сопоставляется с другими перезаписями URL по порядку, и выполняется только первое совпавшее правило; если предыдущая перезапись URL уже совпала, эта строка не срабатывает.

## `reject-200` {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### Параметры {#reject-200-params}

Параметры не принимаются; лишний текст делает строку нечитаемой.

### `mitm.url-rewrite` {#reject-200-target}

Попадает в `mitm.url-rewrite`.

### Ответ {#reject-200-response}

При совпадении возвращает 200 с пустым телом и не обращается наверх; в остальном — как `reject`.

## `reject-img` {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### Параметры {#reject-img-params}

Параметры не принимаются; лишний текст делает строку нечитаемой.

### `mitm.url-rewrite` {#reject-img-target}

Попадает в `mitm.url-rewrite`.

### Ответ {#reject-img-response}

При совпадении возвращает 200 с GIF 1×1 и `Content-Type` `image/gif`, не обращается наверх; в остальном — как `reject`.

## `reject-dict` {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### Параметры {#reject-dict-params}

Параметры не принимаются; лишний текст делает строку нечитаемой.

### `mitm.url-rewrite` {#reject-dict-target}

Попадает в `mitm.url-rewrite`.

### Ответ {#reject-dict-response}

При совпадении возвращает 200 с телом `{}` и `Content-Type` `application/json`, не обращается наверх; в остальном — как `reject`.

## `reject-array` {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### Параметры {#reject-array-params}

Параметры не принимаются; лишний текст делает строку нечитаемой.

### `mitm.url-rewrite` {#reject-array-target}

Попадает в `mitm.url-rewrite`.

### Ответ {#reject-array-response}

При совпадении возвращает 200 с телом `[]` и `Content-Type` `application/json`, не обращается наверх; в остальном — как `reject`.
