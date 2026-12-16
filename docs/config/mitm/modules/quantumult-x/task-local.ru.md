# <span class="concord-new-title">`[task_local]`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#task-local}

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

### <span class="concord-new-title">Чтение по форме</span> {#task-local-forms}

Каждая строка раздела читается по своей форме как правило фильтрации, перезапись или задача.

### <span class="concord-new-title">Если опущено</span> {#task-local-omitted}

Строки задач могут также стоять голыми строками или в любом из двух других разделов `_local`. Действие то же.

### <span class="concord-new-title">Строки задач</span> {#task-local-task}

Строки задач попадают в `mitm.script`. Они выполняются по выражению cron, при изменении сети или вручную; см. [Задачи](task.md).

### <span class="concord-new-title">Строки правил фильтрации и перезаписей</span> {#task-local-other}

Строки правил фильтрации в разделе попадают в таблицу правил. Строки перезаписей попадают в списки перезаписей.

### <span class="concord-new-title">Строки ключей MITM</span> {#task-local-mitm-key}

Строки ключей MITM читаются голыми строками или в разделе `[mitm]`.
