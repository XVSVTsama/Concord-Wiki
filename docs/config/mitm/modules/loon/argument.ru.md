# <span class="concord-new-title">Аргументы</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#argument}

Одна строка объявляет один аргумент; значения аргументов можно менять в
настройках модуля:

```text
имя = элемент[,значения…][,type=string|number|boolean][,tag=<метка>][,desc=<описание>]
```

Имя аргумента стоит слева от `=`; первый пункт справа — элемент
управления, за ним значения и именованные пункты, разделённые
запятыми. Значение в двойных кавычках может содержать запятые;
кавычки не входят в значение.

## <span class="concord-new-field">Элементы управления</span>

### <span class="concord-new-title">input</span> {#input}

```text
host = input,api.example.com,tag=Хост API
```

`input` — элемент ввода текста.

#### <span class="concord-new-title">По умолчанию</span>

```text
host = input
```

Значение — любой текст, первое значение является значением по умолчанию.
Без значения значение по умолчанию пусто, и у аргумента нет значения,
пока оно не заполнено.

#### <span class="concord-new-title">Тип</span>

```text
price = input,9.99,type=number
```

Без `type` значение аргумента — строка, с `type=number` — число.

#### <span class="concord-new-title">Позиция</span>

```text
host = input,"a,b"
```

Значения стоят между элементом и именованными пунктами, значение в
двойных кавычках может содержать запятые.

### <span class="concord-new-title">select</span> {#select}

```text
level = select,1,2,3,type=number,tag=Уровень
```

`select` — элемент выбора одного варианта. Каждое значение после
элемента — вариант, хотя бы один.

#### <span class="concord-new-title">По умолчанию</span>

```text
level = select,1,2,3,type=number,tag=Уровень
```

Первый вариант — значение по умолчанию, значение аргумента — выбранный
вариант.

#### <span class="concord-new-title">Тип</span>

```text
level = select,1,2,3,type=number,tag=Уровень
```

Без `type` варианты — строки. С `type=number` каждый вариант — число,
как и значение аргумента.

### <span class="concord-new-title">switch</span> {#switch}

```text
enabled = switch,true,tag=Включить
```

`switch` — элемент-переключатель, значения — только `true` и `false`.

#### <span class="concord-new-title">По умолчанию</span>

```text
enabled = switch
```

Первое значение — значение по умолчанию. Без значения значение по
умолчанию — `false`.

#### <span class="concord-new-title">Тип</span>

```text
enabled = switch,true,type=boolean
```

Значение аргумента булево, сочетается с `type=boolean` и булево также
без `type`.

## <span class="concord-new-field">Именованные пункты</span>

Именованные пункты идут после значений.

### <span class="concord-new-title">type</span> {#type}

```text
price = input,9.99,type=number
```

`type` объявляет тип значения аргумента; имя и значение без учёта
регистра:

- `string`
- `number`
- `boolean`

#### <span class="concord-new-title">Сочетания</span>

```text
host = input,api.example.com,type=string
level = select,1,2,3,type=number
enabled = switch,true,type=boolean
```

`string` и `number` сочетаются с `input` и `select`, `boolean` — со
`switch`.

#### <span class="concord-new-title">По умолчанию</span>

```text
host = input,api.example.com
level = select,1,2,3
enabled = switch,true
```

Без `type` тип следует элементу: `string` для `input` и `select`,
`boolean` для `switch`.

#### <span class="concord-new-title">type=number</span>

```text
price = input,9.99,type=number
```

С `type=number` объявленные значения — числа, и значение аргумента
входит в строки нового стиля и объекты аргументов скриптов как число. В
месте текстовой подстановки это текст значения.

### <span class="concord-new-title">tag</span> {#tag}

```text
host = input,api.example.com,tag=Хост API
```

`tag` — метка в интерфейсе настроек. Значение — текст, без `tag` метки
нет.

#### <span class="concord-new-title">Запятые в значении</span>

```text
host = input,api.example.com,tag=Хост,API
```

Значение `tag` может содержать запятые: сегменты через запятую после
него без имени именованного пункта принадлежат тексту `tag`, до
следующего именованного пункта. Поэтому значения аргумента стоят перед
`tag`.

#### <span class="concord-new-title">Отображаемый текст</span>

```text
host = input,api.example.com,tag=Хост API
```

`tag` определяет только отображаемый текст и не меняет значение
аргумента.

### <span class="concord-new-title">desc</span> {#desc}

```text
enabled = switch,true,tag=Включить,desc=Пример описания
```

`desc` — описание в интерфейсе настроек. Значение — текст, без `desc`
описания нет.

#### <span class="concord-new-title">Запятые в значении</span>

```text
enabled = switch,true,desc=Пример,описание
```

Как и у `tag`, значение `desc` может содержать запятые, и сегменты через
запятую после него без имени именованного пункта принадлежат тексту
`desc`.

#### <span class="concord-new-title">Отображение и порядок</span>

```text
enabled = switch,true,tag=Включить,desc=Пример описания
enabled = switch,true,desc=Пример описания,tag=Включить
```

`desc` определяет только отображаемый текст и не меняет значение
аргумента. Порядок относительно `tag` свободен, каждый начинается со
своего имени именованного пункта.

## <span class="concord-new-field">Использование значений аргументов</span>

### <span class="concord-new-title">{host}</span> {#brace-name}

```text
^https://api\.example\.com/ header-add X-Host {host}
```

В устаревших строках и строках разделов Surge `{имя}` обозначает
текстовое значение аргумента. Числовые и булевы аргументы также
записываются текстом.

#### <span class="concord-new-title">Момент подстановки</span>

```text
^https://api\.example\.com/ header-add X-Host {host}
```

Подстановка выполняется до того, как строка читается по её синтаксису.
Результат является частью текста строки.

### <span class="concord-new-title">${host}</span> {#dollar-brace-name}

```text
^https://api\.example\.com/ header-add X-Host ${host}
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

#### <span class="concord-new-title">Устаревшие строки и разделы Surge</span>

```text
^https://api\.example\.com/ header-add X-Host ${host}
```

В устаревших строках и строках разделов Surge `${имя}` — текстовое
значение аргумента, подстановка происходит до чтения строки в её
собственном синтаксисе.

#### <span class="concord-new-title">Условие новой строки</span>

```text
response if ${enabled} == true then response.header.set("X-Host", "${host}")
```

В строках нового стиля `${имя}` в условии — значение объявленного типа:
`switch` — булево, `type=number` — число, остальные — строки. `${имя}` в
строке в двойных кавычках — текст этого значения. В строках в обратных
кавычках подстановки нет.

### <span class="concord-new-title">{{{host}}}</span> {#triple-brace-name}

```text
^https://api\.example\.com/ header-add X-Host {{{host}}}
```

`{{{имя}}}` — как в Surge, используется в устаревших строках и строках
разделов Surge и обозначает текстовое значение аргумента.

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument-object}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

Аргумент скрипта нового стиля, записанный `{${имя}, ${имя}}`, образует
объект аргументов.

#### <span class="concord-new-title">Ключи и значения</span>

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

Ключи — имена аргументов, значения сохраняют объявленные типы; см.
[скрипты нового стиля](script.md#script-new).

### <span class="concord-new-title">argument=[{host},{enabled}]</span> {#argument-list}

```text
argument=[{host},{enabled}]
```

`argument=[{имя},{имя}]` устаревшей строки скрипта образует объект
аргументов: аргументы соответствуют по именам, типы сохраняются.

### <span class="concord-new-title">argument={host,enabled}</span> {#argument-set}

```text
argument={host,enabled}
```

`argument={имя,имя}` устаревшей строки скрипта образует объект
аргументов: аргументы соответствуют по именам, типы сохраняются.

#### <span class="concord-new-title">Аргумент без значения</span>

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

Если у `input` /`select` нет значения по умолчанию и заполненного
значения, у аргумента нет значения. В объекте аргументов скрипта это
`null`.

#### <span class="concord-new-title">enable / timeout</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

Действующее значение аргумента без значения в параметрах `enable` и
`timeout` указано для соответствующего параметра в разделе
[скрипты нового стиля](script.md#script-new).
