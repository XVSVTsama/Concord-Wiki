# <span class="concord-new-title">Удалённые наборы правил</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#remote-rule}

Правила официальных плагинов Loon ограничены `DIRECT`, семейством `REJECT` и `PROXY`; при пропуске политика по умолчанию — `DIRECT`, а `PROXY` означает выбранную пользователем группу политик. Параметры URL набора правил ниже — формат ввода, принимаемый модулем Concord.

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

URL — адрес набора правил, обязателен.

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

`policy` — политика удалённого набора правил, её значение — имя политики, и совпадение внутри набора использует эту политику; позиционная форма действует только в первом сегменте после URL, `policy=` можно записывать в любом сегменте после URL и при записи после позиционной формы действует значение `policy=`, а при пропуске политика — `DIRECT`.

### <span class="concord-new-title">tag</span> {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=Пример
```

`tag` — имя удалённого набора правил, при пропуске имени нет, а порядок относительно `policy` и `enabled` не ограничен.

### <span class="concord-new-title">enabled</span> {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

`enabled` определяет, включена ли строка; строка с `enabled=false` не включена и набор правил не входит в правила, а при пропуске строка включена. Имя и `false` не зависят от регистра.
