---
description: "Перезапись Quantumult X в MITM Concord: типы reject, reject-200, reject-img, reject-dict и reject-array."
---

# <span class="concord-new-title">`reject` / `reject-200` / `reject-img` / `reject-dict` / `reject-array`</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-title">`reject`</span> {#reject}

```text
^https://ads\.example\.com/ url reject
```

### <span class="concord-new-title">Параметры</span> {#reject-params}

Без параметров, тип обязателен; то же для `reject-200`, `reject-img`, `reject-dict` и `reject-array`.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#reject-response}

При совпадении отвечает напрямую пустым ответом 404; не идёт вверх по цепочке.

### <span class="concord-new-title">Поздние стадии</span> {#reject-later}

Map Local и поздние стадии не выполняются.

### <span class="concord-new-title">Первое совпадение</span> {#reject-first}

## <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### <span class="concord-new-title">Параметры</span> {#reject-200-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-200-target}

### <span class="concord-new-title">Ответ</span> {#reject-200-response}

При совпадении отвечает напрямую пустым ответом 200 и не идёт вверх по цепочке; в остальном — как `reject`.

## <span class="concord-new-title">`reject-img`</span> {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### <span class="concord-new-title">Параметры</span> {#reject-img-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-img-target}

### <span class="concord-new-title">Ответ</span> {#reject-img-response}

При совпадении отвечает 200 с GIF 1×1, `Content-Type: image/gif`; не идёт вверх по цепочке; в остальном — как `reject`.

## <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Параметры</span> {#reject-dict-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-dict-target}

### <span class="concord-new-title">Ответ</span> {#reject-dict-response}

При совпадении отвечает 200 с `{}`, `Content-Type: application/json`; не идёт вверх по цепочке; в остальном — как `reject`.

## <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### <span class="concord-new-title">Параметры</span> {#reject-array-params}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-array-target}

### <span class="concord-new-title">Ответ</span> {#reject-array-response}

При совпадении отвечает 200 с `[]`, `Content-Type: application/json`; не идёт вверх по цепочке; в остальном — как `reject`.
