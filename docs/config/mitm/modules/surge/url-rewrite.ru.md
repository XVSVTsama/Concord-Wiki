# <span class="concord-new-title">Перезапись URL</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#url-rewrite-page}

Строки каждого раздела следуют за собственными строками конфигурации в соответствующем списке, в порядке модулей, затем в порядке строк.

Пропуск раздела оставляет соответствующий список конфигурации неизменным.

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

### <span class="concord-new-title">Действие пропущено</span>

```text
[URL Rewrite]
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

Пропущенное действие — `header`.

### <span class="concord-new-title">Действия отклонения</span>

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

Действие отклонения занимает место URL замены символом `_`.

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.url-rewrite` конфигурации после её собственных строк.

Выполняется только первая совпавшая строка.

### <span class="concord-new-title">После перезаписи `header`</span>

После перезаписи `header` `[Map Local]` оценивает новый URL.

Отклонение или перенаправление отвечает напрямую.

