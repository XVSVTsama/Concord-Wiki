# <span class="concord-new-title">Перезапись URL</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#url-rewrite-page}

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

Пропущенное действие означает `header`, а действия `reject` и подобные ставят `_` вместо URL замены; строки попадают в `mitm.url-rewrite` конфигурации после её собственных строк (модули по порядку модулей, строки по порядку строк, при пропуске раздела список не меняется), выполняется только первая совпавшая строка, новый URL после перезаписи `header` затем сопоставляется с `[Map Local]`, а отклонения и перенаправления отвечают напрямую.
