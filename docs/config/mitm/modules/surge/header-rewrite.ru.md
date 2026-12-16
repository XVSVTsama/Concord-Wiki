# <span class="concord-new-title">Перезапись заголовков</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#header-rewrite-page}

Строки каждого раздела следуют за собственными строками конфигурации в соответствующем списке, в порядке модулей, затем в порядке строк.

Пропуск раздела оставляет соответствующий список конфигурации неизменным.

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

### <span class="concord-new-title">Префикс направления пропущен</span>

```text
[Header Rewrite]
^https://api\.example\.com/ header-add X-Client concord
```

Пропущенный префикс направления — `http-request`.

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.header-rewrite` конфигурации после её собственных строк.

Все совпавшие строки выполняются по порядку, поздние строки видят заголовки, изменённые ранними строками.

### <span class="concord-new-title">Порядок с перезаписью URL и тела</span>

Перезапись заголовков запроса идёт перед перезаписью URL.

Перезапись заголовков ответа идёт перед перезаписью тела ответа.

