# <span class="concord-new-title">Правила и удалённые наборы правил</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rule-remote-rule}

Базовая форма `[Rule]` — как в Surge, её строки находятся перед
собственными правилами конфигурации. Две дополнительные формы Loon
таковы:

```text
DOMAIN-SUFFIX,example.com
DOMAIN-SUFFIX,example.com,no-resolve
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

### <span class="concord-new-title">DOMAIN-SUFFIX,example.com,no-resolve</span> {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

В строке, где третий сегмент — параметр или пуст, политика — `DIRECT`.
Параметры следуют за нагрузкой, в формах Surge, например `no-resolve`.

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

Вся строка в виде `<URL набора правил>,<политика>[,параметры…]`
ссылается на удалённый набор правил; политика по умолчанию — `DIRECT`,
параметры следуют за политикой.

### <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

Без политики политика — `DIRECT`.

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
```

`update-interval` — параметр строки URL-набора правил в `[Rule]`.
Значение — интервал обновления в секундах, записывается после политики.

#### <span class="concord-new-title">Отрицательное значение и пропуск</span>

```text
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy
```

Отрицательное значение означает отсутствие обновлений. Без него интервал
обновления — значение хоста по умолчанию.

#### <span class="concord-new-title">no-resolve</span>

```text
https://cdn.test/rules.txt,Proxy,no-resolve
```

`no-resolve` в той же строке означает, что совпадение не запускает
разрешение DNS.

В `[Remote Rule]` один удалённый набор правил на строку:

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

URL — адрес набора правил, обязателен, в начале строки; за ним
следуют политика и параметры.

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
```

`policy` — политика удалённого набора правил. Значение — имя политики.

#### <span class="concord-new-title">Позиционная форма</span>

```text
https://cdn.test/rules.txt,Proxy
```

Политика может также быть позиционным сегментом после URL, как в
`https://cdn.test/rules.txt,Proxy`.

#### <span class="concord-new-title">По умолчанию</span>

```text
https://cdn.test/rules.txt
```

Без неё политика — `DIRECT`.

#### <span class="concord-new-title">policy=</span>

```text
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

Позиционная форма действует только в первом сегменте после URL.
`policy=` можно записывать в любом сегменте после URL, и записанный
после позиционной формы, он преобладает.

#### <span class="concord-new-title">При совпадении</span>

```text
https://cdn.test/rules.txt,policy=Proxy
```

Совпадающие правила набора используют эту политику.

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

`enabled` определяет, включена ли строка. Строка с `enabled=false` не
включается, и набор правил не входит в правила. Без него строка
включена.

#### <span class="concord-new-title">Регистр</span>

```text
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

Имя и `false` без учёта регистра.
