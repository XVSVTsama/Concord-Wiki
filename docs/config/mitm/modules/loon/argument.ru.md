# <span class="concord-new-title">Аргументы</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#argument}

Значения аргументов можно менять в настройках модуля:

```text
имя = элемент[,значения…][,type=string|number|boolean][,tag=<метка>][,desc=<описание>]
```

## <span class="concord-new-field">Элементы управления</span>

### <span class="concord-new-title">input</span> {#input}

```text
host = input,api.example.com,tag=Хост API
host = input
price = input,9.99,type=number
host = input,"a,b"
```

Значение — произвольный текст, первое значение — значение по умолчанию; без значения значение по умолчанию пусто и у аргумента нет значения, пока оно не заполнено. Без объявленного `type` значение аргумента — строка, а с `type=number` — число.

### <span class="concord-new-title">select</span> {#select}

```text
level = select,1,2,3,type=number,tag=Уровень
```

Как минимум один вариант; первый вариант — значение по умолчанию, а значение аргумента — выбранный вариант. Без объявленного `type` варианты — строки, а с `type=number` каждый вариант — число и значение аргумента — число.

### <span class="concord-new-title">switch</span> {#switch}

```text
enabled = switch,true,tag=Включить
enabled = switch
enabled = switch,true,type=boolean
```

Значение — только `true` или `false`, первое значение — значение по умолчанию, а без значения по умолчанию — `false`; значение аргумента — булево, в паре с `type=boolean`, и также булево без объявленного `type`.

## <span class="concord-new-field">Именованные пункты</span>

### <span class="concord-new-title">type</span> {#type}

```text
host = input,api.example.com,type=string
level = select,1,2,3,type=number
enabled = switch,true,type=boolean
```

Имя и значение не зависят от регистра и принимают `string`, `number` или `boolean`; `string` и `number` сочетаются с `input` и `select`, `boolean` сочетается с `switch`, а при пропуске тип следует элементу управления — `string` для `input` и `select` и `boolean` для `switch`. С `type=number` объявленные значения — все числа, а значение аргумента входит в новые строки и объект аргументов скрипта как число, тогда как текстовая подстановка по-прежнему использует его текст.

### <span class="concord-new-title">tag</span> {#tag}

```text
host = input,api.example.com,tag=Хост API
host = input,api.example.com,tag=Хост,API
```

`tag` — метка, показываемая в интерфейсе настроек, её значение — текст, а при пропуске метки нет.

### <span class="concord-new-title">desc</span> {#desc}

```text
enabled = switch,true,tag=Включить,desc=Пример описания
enabled = switch,true,desc=Пример описания,tag=Включить
enabled = switch,true,desc=Пример,описание
```

`desc` — описание, показываемое в интерфейсе настроек, его значение — текст, при пропуске описания нет, а порядок относительно `tag` не ограничен.

## <span class="concord-new-field">Использование значений аргументов</span>

### <span class="concord-new-title">{host}</span> {#brace-name}

```text
^https://api\.example\.com/ header-add X-Host {host}
```

В устаревших строках и строках разделов Surge `{имя}` обозначает текстовое значение аргумента, числовые и булевы аргументы — также в текстовой форме; подстановка завершается до того, как вся строка читается по своему синтаксису.

### <span class="concord-new-title">${host}</span> {#dollar-brace-name}

```text
^https://api\.example\.com/ header-add X-Host ${host}
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

В устаревших строках и строках разделов Surge `${имя}` — текстовое значение аргумента, а подстановка завершается до того, как вся строка читается по своему синтаксису; в новой строке `${имя}` в условии — значение объявленного типа (булево для `switch`, число для `type=number`, в остальных случаях строка), `${имя}` в строке в двойных кавычках — текст этого значения, а в строке в обратных кавычках подстановки нет.

### <span class="concord-new-title">{{{host}}}</span> {#triple-brace-name}

```text
^https://api\.example\.com/ header-add X-Host {{{host}}}
```

`{{{имя}}}` — как в Surge, используется в устаревших строках и строках разделов Surge и обозначает текстовое значение аргумента.

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument-object}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

Ключи — имена аргументов, а значения сохраняют объявленный тип, см. [скрипты нового стиля](script.md#script-new); у `input`/`select` без значения по умолчанию и без заполненного значения значения нет, и в объекте аргументов скрипта он записан как `null`, а действующее значение аргумента без значения в параметрах `enable` и `timeout` — в соответствующих параметрах [скриптов нового стиля](script.md#script-new).

### <span class="concord-new-title">argument=[{host},{enabled}]</span> {#argument-list}

```text
argument=[{host},{enabled}]
```

Аргументы соответствуют по имени и сохраняют тип.

### <span class="concord-new-title">argument={host,enabled}</span> {#argument-set}

```text
argument={host,enabled}
```

Аргументы соответствуют по имени и сохраняют тип.
