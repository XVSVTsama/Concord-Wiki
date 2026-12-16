---
description: "Перезапись Quantumult X в MITM Concord: типы 302 и 307."
---

# <span class="concord-new-title">`302` / `307`</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-title">`302`</span> {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### <span class="concord-new-title">Цель</span> {#302-target-value}

Значение — одна цель без пробелов; цель обязательна; цели по умолчанию нет.

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#302-target}

Попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Ответ</span> {#302-response}

При совпадении отвечает 302 с пустым телом.

### <span class="concord-new-title">`Location`</span> {#302-location}

`Location` — результат замены целью той части URL, с которой совпало выражение; несовпавшие части до и после сохраняются.

### <span class="concord-new-title">Группы захвата</span> {#302-capture}

Цель может ссылаться на группы захвата, как `$1` выше.

### <span class="concord-new-title">Поздние стадии</span> {#302-later}

Запрос не идёт вверх по цепочке; Map Local и поздние стадии не выполняются.

## <span class="concord-new-title">`307`</span> {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### <span class="concord-new-title">Цель</span> {#307-target-value}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#307-target}

### <span class="concord-new-title">Ответ</span> {#307-response}

При совпадении отвечает 307; в остальном — как `302`.
