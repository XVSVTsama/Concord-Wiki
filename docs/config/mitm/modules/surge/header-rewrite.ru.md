# <span class="concord-new-title">Перезапись заголовков</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#header-rewrite-page}

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

Пропущенный префикс направления означает `http-request`; строки попадают в `mitm.header-rewrite` конфигурации после её собственных строк (модули по порядку модулей, строки по порядку строк, при пропуске раздела список не меняется), все совпавшие строки выполняются по порядку, поздние видя заголовки, изменённые ранними, перезапись заголовков запроса идёт перед перезаписью URL, а заголовков ответа — перед перезаписью тела ответа.
