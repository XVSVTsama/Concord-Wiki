# <span class="concord-new-title">Разделы и голые строки</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#sections}

### <span class="concord-new-title">Заголовок раздела</span> {#section-header}

```text
[rewrite_local]
```

Заголовок раздела — отдельная строка `[имя]`. Имена разделов не зависят от регистра, пробелы вокруг имени не учитываются.

### <span class="concord-new-title">Пустые строки и строки комментариев</span> {#empty-and-comment}

Пустые строки не действуют. Строки комментариев не действуют.

### <span class="concord-new-title">Четыре формы</span> {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

Четыре формы — ключи MITM, правила фильтрации, перезаписи и задачи.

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

## <span class="concord-new-title">`[rewrite_local]`</span> {#rewrite-local}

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

`rewrite` в имени раздела не ограничивает формы.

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

## <span class="concord-new-title">`[filter_local]`</span> {#filter-local}

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Чтение по форме</span> {#filter-local-forms}

Каждая строка раздела читается по своей форме как правило фильтрации, перезапись или задача.

### <span class="concord-new-title">Если опущено</span> {#filter-local-omitted}

Строки правил фильтрации могут также стоять голыми строками или в любом из двух других разделов `_local`. Действие то же.

### <span class="concord-new-title">Строки правил фильтрации</span> {#filter-local-filter}

Строки правил фильтрации попадают в таблицу правил перед правилами профиля, сохраняя порядок фрагмента; см. [Правила фильтрации](filter.md).

### <span class="concord-new-title">Строки перезаписей и задач</span> {#filter-local-other}

Строки перезаписей в разделе попадают в списки перезаписей. Строки задач попадают в `mitm.script`.

### <span class="concord-new-title">Строки ключей MITM</span> {#filter-local-mitm-key}

Строки ключей MITM читаются голыми строками или в разделе `[mitm]`.

## <span class="concord-new-title">`[task_local]`</span> {#task-local}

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

## <span class="concord-new-title">`[mitm]`</span> {#mitm}

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### <span class="concord-new-title">Форма строки</span> {#mitm-form}

Каждая строка раздела — ключ MITM в форме `ключ = значение`. Имена ключей не зависят от регистра.

### <span class="concord-new-title">Если опущено</span> {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert` и `skip_src_ip` могут также стоять голыми строками. Остальные ключи стоят в этом разделе.

### <span class="concord-new-title">Как `[MITM]` Surge</span> {#mitm-surge}

`[mitm]` действует так же, как `[MITM]` Surge.

### <span class="concord-new-title">Куда попадают ключи</span> {#mitm-targets}

Его ключи попадают в:

- `mitm.hostname`
- `mitm.hostname-disabled`
- `mitm.h2`
- `mitm.skip-server-cert-verify-hostname`
- `mitm.client-source-address`

Значения и умолчания ключей — в [Ключах MITM](mitm.md).

### <span class="concord-new-title">Остальные разделы</span> {#other-sections}

Остальные разделы действуют так же, как в [модулях Surge](../surge/index.md).
