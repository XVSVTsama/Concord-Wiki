# <span class="concord-new-title">Разделы и голые строки</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#sections}

### <span class="concord-new-title">Заголовок раздела</span> {#section-header}

```text
[rewrite_local]
```

Имена разделов не зависят от регистра, пробелы вокруг имени не учитываются.

### <span class="concord-new-title">Пустые строки и строки комментариев</span> {#empty-and-comment}

Пустые строки не действуют. Строки комментариев не действуют.

### <span class="concord-new-title">Четыре формы</span> {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">Форма определяет список</span> {#form-decides-list}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
[filter_local]
^https://ads\.example\.com/ url reject-dict
```

Форма строки определяет, в какой список профиля она попадает. Раздел, в котором она стоит, этого не меняет: строка правила фильтрации в `[rewrite_local]` по-прежнему попадает в таблицу правил, а строка перезаписи в `[filter_local]` — в соответствующий список перезаписей.

### <span class="concord-new-title">Порядок внутри списка</span> {#order-in-list}

Внутри каждого списка строки сохраняют порядок фрагмента.

## <span class="concord-new-title">Голые строки</span> {#bare-lines}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">Позиция</span> {#bare-position}

Каждая строка перед первым заголовком раздела — голая строка.

### <span class="concord-new-title">Чтение по форме</span> {#bare-forms}

Голые строки читаются как одна из четырёх форм: ключ MITM, правило фильтрации, перезапись, задача.

### <span class="concord-new-title">Если опущено</span> {#bare-omitted}

Во фрагменте без голых строк каждая строка читается по своему разделу. Действие то же.

### <span class="concord-new-title">Ключи MITM среди голых строк</span> {#bare-mitm-keys}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

Ключи MITM среди голых строк — `hostname`, `skip_validating_cert` и `skip_src_ip`; см. [Ключи MITM](mitm.md).

### <span class="concord-new-title">Остальные формы</span> {#bare-other-forms}

Строки правил фильтрации, перезаписей и задач — в [Правилах фильтрации](filter.md), [Перезаписях](rewrite.md) и [Задачах](task.md).

### <span class="concord-new-title">Объединённый порядок</span> {#bare-order}

Голые строки и строки разделов попадают в одни и те же списки. Порядок — по их позициям во фрагменте, а не группами по виду позиции.
