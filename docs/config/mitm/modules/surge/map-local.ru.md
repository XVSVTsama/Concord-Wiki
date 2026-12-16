# <span class="concord-new-title">Map Local</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#map-local-page}

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

Параметры: `data-type`, `data`, `status-code`, `header`.

Пропущенный `data-type` означает `file`, пропущенный `status-code` — 200.

Для файловых данных `data` в виде URL берёт содержимое по этому URL с фоновой загрузкой; `data` в виде относительного пути — соответствующий файл в `attachments`.

Строки попадают в `mitm.map-local` конфигурации после её собственных строк.

Модули по порядку модулей, строки по порядку строк; при пропуске раздела список не меняется.

Выполняется только первая совпавшая строка, запрос выше по цепочке не отправляется.
