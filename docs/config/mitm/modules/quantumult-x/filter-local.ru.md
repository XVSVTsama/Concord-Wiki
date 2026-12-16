# <span class="concord-new-title">`[filter_local]`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#filter-local}

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Чтение по форме</span> {#filter-local-forms}

### <span class="concord-new-title">Если опущено</span> {#filter-local-omitted}

Строки правил фильтрации могут также стоять голыми строками или в любом из двух других разделов `_local`; действие то же.

### <span class="concord-new-title">Строки правил фильтрации</span> {#filter-local-filter}

Строки правил фильтрации попадают в таблицу правил перед правилами профиля, сохраняя порядок фрагмента; см. [Правила фильтрации](filter.md).

### <span class="concord-new-title">Строки перезаписей и задач</span> {#filter-local-other}

Строки перезаписей в разделе попадают в списки перезаписей; строки задач попадают в `mitm.script`.

### <span class="concord-new-title">Строки ключей MITM</span> {#filter-local-mitm-key}
