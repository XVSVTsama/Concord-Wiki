# <span class="concord-new-title">Объявление параметров</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#arguments}

`#!arguments` объявляет аргументы; строки ссылаются на аргумент
как `{{{имя}}}`.

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Форма: `#!arguments=host:api.example.com,on:true`, через
запятую.

Аргументы из нескольких строк `#!arguments` действуют вместе,
а ссылающаяся строка может предшествовать своему объявлению.
Значение из `arguments` конфигурации имеет приоритет над
значением по умолчанию; см. [Модули](../index.md#arguments).

```text
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
#!arguments=host:api.example.com
#!arguments=on:true
```

## <span class="concord-new-title">`#!arguments=host`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

Пункт объявления — только имя аргумента; аргумент текстовый,
а его содержимое по умолчанию — пустая строка. Когда
`arguments` конфигурации не даёт `host`, итоговое содержимое
`{{{host}}}` — пустая строка, и строка `hostname` выше
оканчивается как `hostname = %APPEND%`; когда даёт,
содержимое — данное значение. Пробелы вокруг имени не входят
в имя.

## <span class="concord-new-title">`#!arguments=host:api.example.com`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Пункт объявления — текстовый аргумент. Содержимое по
умолчанию — то, что следует за первым двоеточием; последующие
двоеточия принадлежат значению по умолчанию, так что значение
по умолчанию у `url:https://api.example.com` — весь URL.
Пробелы вокруг значения по умолчанию не входят в него. Когда
`arguments` конфигурации не даёт аргумент, ссылка содержит
содержимое по умолчанию; когда даёт — данное значение, которое
не меняет текстовый тип аргумента.

## <span class="concord-new-title">`#!arguments=on:true`, `#!arguments=on:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

Когда содержимое по умолчанию — ровно `true` или `false`,
аргумент является аргументом-переключателем, а это значение —
его содержимое по умолчанию. Значение из `arguments`
конфигурации также подставляется в ссылки как текст. При
любом другом содержимом по умолчанию аргумент текстовый; см.
[`#!arguments=host:api.example.com`](#name-default).

## <span class="concord-new-title">`#!arguments=note:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
#!arguments=label:'a b'
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Когда содержимое по умолчанию в двойных кавычках, запятые
внутри него не разделяют пункты объявления, а в итоговом
содержимом внешних кавычек нет: значение по умолчанию у
`note` выше — `a, b`. Значение по умолчанию в одинарных
кавычках также теряет внешние кавычки, но запятые внутри него
по-прежнему разделяют пункты объявления. Значение по
умолчанию в кавычках, равное ровно `true` или `false`, делает
аргумент аргументом-переключателем.

## <span class="concord-new-title">`{{{host}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

В строке любого раздела `{{{имя}}}` заменяется итоговым
содержимым аргумента до того, как строка читается по
синтаксису своего раздела: значением из `arguments`
конфигурации, а когда значение не дано — объявленным
содержимым по умолчанию. Имена соответствуют как записаны;
другой регистр — другое имя. Необъявленный заполнитель
остаётся дословно `{{{имя}}}`. Когда аргумент объявлен
несколько раз, ссылки берут содержимое по умолчанию первого
объявления. Один аргумент может использоваться во многих
строках и разделах, с одинаковым итоговым содержимым везде.
