# <span class="concord-new-title">`[rewrite_local]`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rewrite-local}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">Чтение по форме</span> {#rewrite-local-forms}

Каждая строка раздела читается по своей форме как правило фильтрации, перезапись или задача.

### <span class="concord-new-title">Если опущено</span> {#rewrite-local-omitted}

Строки перезаписей могут также стоять голыми строками или в любом из двух других разделов `_local`. Действие то же.

### <span class="concord-new-title">Имя не ограничивает формы</span> {#rewrite-local-name}

### <span class="concord-new-title">Строки правил фильтрации</span> {#rewrite-local-filter}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

Строка правила фильтрации попадает в таблицу правил. Её место — перед правилами профиля.

### <span class="concord-new-title">Строки перезаписей</span> {#rewrite-local-rewrite}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
```

Строка перезаписи попадает в `mitm.url-rewrite`.

### <span class="concord-new-title">Строки ключей MITM</span> {#rewrite-local-mitm-key}

Строки ключей MITM читаются голыми строками или в разделе `[mitm]`.
