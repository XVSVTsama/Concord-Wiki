---
description: "Строка перезаписи body-rewrite MITM в Concord: замена по регулярным выражениям и jq в телах запроса и ответа."
---

# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#body-rewrite}

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

## <span class="concord-new-field">Префикс направления</span> {#body-rewrite-direction}

Префикс направления обязателен.

## <span class="concord-new-field">Порядок выполнения</span> {#body-rewrite-order}

Все совпавшие строки выполняются в порядке списка. Последующие строки видят тело таким, каким его изменили предыдущие.

## <span class="concord-new-field">Сжатые тела</span> {#body-rewrite-compressed}

Сжатые тела участвуют в проверке совпадения и перезаписи как декодированный текст. Переписанное тело — текст UTF-8 без `Content-Encoding`.

## <span class="concord-new-field">Форма с регулярными выражениями</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-field">Пары</span> {#body-regex-pairs}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
```

Шаблоны тела и замены идут парами, пар может быть несколько. Пары выполняются по порядку, и последующая пара видит результат предыдущей.

### <span class="concord-new-field">^ и $</span> {#body-regex-line-anchors}

`^` и `$` совпадают с началом и концом каждой строки.

### <span class="concord-new-field">. и (?s)</span> {#body-regex-dot}

`.` не пересекает строки. `(?s)` заставляет её пересекать строки.

### <span class="concord-new-field">Все совпадения</span> {#body-regex-all-matches}

Все совпадения в теле заменяются. Замены могут ссылаться на группы захвата.

### <span class="concord-new-field">Шаблоны и замены с пробелами</span> {#body-regex-quoting}

```text
http-response ^https://api\.example\.com/ "vip": false "vip": true
```

## <span class="concord-new-field">Форма jq</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

### <span class="concord-new-field">Выражение берёт остаток строки</span> {#body-jq-expression}

Выражение jq берёт весь оставшийся текст до конца строки и может содержать пробелы и кавычки. Когда оно целиком заключено в пару кавычек, кавычки снимаются.

### <span class="concord-new-field">Одно значение JSON</span> {#body-jq-single-value}

Тело — одно значение JSON. Первое значение, которое даёт выражение, становится новым телом.

### <span class="concord-new-field">empty</span> {#body-jq-empty}

```text
http-response-jq ^https://api\.example\.com/ empty
```

Когда выражение не даёт вывода, как `empty`, тело остаётся прежним.

### <span class="concord-new-field">Глубина вложенности и предел времени</span> {#body-jq-limits}

Вложенность JSON тела ограничена 128 уровнями. Весь этап имеет предел времени 5 секунд.
