# Правила и удалённые наборы правил (<span class="concord-new-title">[Rule]</span> / <span class="concord-new-title">[Remote Rule]</span>) <span class="concord-new-badge">✦ Новое в Concord</span> {#rule-remote-rule}

Базовая форма `[Rule]` — как в Surge, её строки находятся перед
собственными правилами конфигурации. Две дополнительные формы Loon
таковы:

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- В строке, где третий сегмент — параметр или пуст, политика —
  `DIRECT`. Параметры следуют за нагрузкой, в формах Surge, например
  `no-resolve`.
- Вся строка в виде `<URL набора правил>,<политика>[,параметры…]`
  ссылается на удалённый набор правил; политика по умолчанию —
  `DIRECT`, параметры следуют за политикой.

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
```

`update-interval` — параметр строки URL-набора правил в `[Rule]`;
значение — интервал обновления в секундах, записывается после
политики. Отрицательное значение означает отсутствие обновлений; без
него интервал обновления — значение хоста по умолчанию.
`no-resolve` в той же строке означает, что совпадение не запускает
разрешение DNS.

В `[Remote Rule]` один удалённый набор правил на строку:

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

| Часть | Значения | По умолчанию |
|---|---|---|
| URL | Адрес набора правил, обязателен, в начале строки | — |
| Политика | Имя политики, позиционно или `policy=<политика>` | `DIRECT` |
| `tag` | Текст, имя | Нет |
| `enabled` | `false` | Включено |

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
```

`policy` — политика удалённого набора правил; значение — имя
политики. Политика может также быть позиционным сегментом после URL,
как в `https://cdn.test/rules.txt,Proxy`. Без неё политика —
`DIRECT`. Позиционная форма действует только в первом сегменте после
URL; `policy=` можно записывать в любом сегменте после URL, и
записанный после позиционной формы, он преобладает. Совпадающие
правила набора используют эту политику.

### <span class="concord-new-title">tag</span> {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

`tag` — имя удалённого набора правил; значение — текст,
записывается в сегменте через запятую после URL, без него имени нет.
`tag` определяет только имя и не меняет адрес набора правил или
политику; порядок относительно `policy` и `enabled` свободен.

### <span class="concord-new-title">enabled</span> {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
```

`enabled` определяет, включена ли строка. Строка с
`enabled=false` не включается, и набор правил не входит в правила;
без него строка включена. Имя и `false` без учёта регистра.
