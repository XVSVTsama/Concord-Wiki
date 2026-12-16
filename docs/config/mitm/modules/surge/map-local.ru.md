# <span class="concord-new-title">Map Local</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#map-local-page}

Строки каждого раздела следуют за собственными строками конфигурации в соответствующем списке, в порядке модулей, затем в порядке строк.

Пропуск раздела оставляет соответствующий список конфигурации неизменным.

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

- `data-type`
- `data`
- `status-code`
- `header`

### <span class="concord-new-title">Параметры пропущены</span>

Пропущенный `data-type` — `file`.

Пропущенный `status-code` — 200.

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.map-local` конфигурации после её собственных строк.

Выполняется только первая совпавшая строка; запрос не идёт выше.

### <span class="concord-new-title">Источник файловых данных</span>

```text
[Map Local]
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
^https://cdn\.example\.com/app\.js data=app.js
```

Когда данные — файл, `data`, записанный как URL, берёт содержимое из этого URL, загружаемое в фоне.

`data`, записанный как относительный путь, берёт соответствующий файл в `attachments`.
