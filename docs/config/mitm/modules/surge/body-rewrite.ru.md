# <span class="concord-new-title">Перезапись тела</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#body-rewrite-page}

Строки каждого раздела следуют за собственными строками конфигурации в соответствующем списке, в порядке модулей, затем в порядке строк.

Пропуск раздела оставляет соответствующий список конфигурации неизменным.

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

Префикс направления обязателен.

### <span class="concord-new-title">Форма регулярного выражения</span>

```text
[Body Rewrite]
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-title">Форма jq</span>

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

### <span class="concord-new-title">Позиция и выполнение</span>

Строки входят в `mitm.body-rewrite` конфигурации после её собственных строк.

Все совпавшие строки выполняются по порядку, поздние строки видят тело, изменённое ранними строками.

