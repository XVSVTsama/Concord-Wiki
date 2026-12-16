# <span class="concord-new-title">Удалённые наборы правил</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#remote-rule}

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

URL — адрес набора правил, обязателен.

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
```

`policy` — политика удалённого набора правил. Значение — имя политики.

#### <span class="concord-new-title">Позиционная форма</span>

```text
https://cdn.test/rules.txt,Proxy
```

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

`tag` — имя удалённого набора правил, без него имени нет. Порядок относительно `policy` и `enabled` свободен.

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
