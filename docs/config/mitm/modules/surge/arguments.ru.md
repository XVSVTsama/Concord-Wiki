# <span class="concord-new-title">Объявление параметров</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#arguments}

`#!arguments` объявляет аргументы; строки ссылаются на аргумент как `{{{имя}}}`.

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Форма — `#!arguments=host:api.example.com,on:true`, через запятую.

### <span class="concord-new-title">Объявления в нескольких строках</span>

```text
#!arguments=host:api.example.com
#!arguments=on:true
```

Аргументы, объявленные в нескольких строках `#!arguments`, действуют вместе.

### <span class="concord-new-title">Позиция ссылающейся строки</span>

```text
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
#!arguments=host:api.example.com
```

Ссылающаяся строка может стоять перед объявлением.

### <span class="concord-new-title">Значения в `arguments` конфигурации</span>

Значение, заданное в `arguments` конфигурации, имеет приоритет над значением по умолчанию.

См. [Модули](../index.md#arguments).

## <span class="concord-new-title">`#!arguments=host`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

### <span class="concord-new-title">Текст с пустым значением по умолчанию</span>

Элемент объявления — только имя аргумента; аргумент текстовый, его содержимое по умолчанию — пустая строка.

### <span class="concord-new-title">`host` не задан</span>

```text
hostname = %APPEND%
```

Когда `arguments` конфигурации не задаёт `host`, итоговое содержимое `{{{host}}}` — пустая строка.

Строка `hostname` выше в итоге — `hostname = %APPEND%`.

### <span class="concord-new-title">`host` задан</span>

Когда `arguments` конфигурации задаёт `host`, итоговое содержимое — заданное значение.

### <span class="concord-new-title">Пробелы вокруг имени</span>

Пробелы вокруг имени не входят в имя.

## <span class="concord-new-title">`#!arguments=host:api.example.com`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Элемент объявления — текстовый аргумент.

### <span class="concord-new-title">Содержимое по умолчанию</span>

```text
#!arguments=url:https://api.example.com
```

Содержимое по умолчанию — часть после первого двоеточия; последующие двоеточия входят в него.

Значение по умолчанию выше — весь URL.

### <span class="concord-new-title">Пробелы вокруг значения по умолчанию</span>

Пробелы вокруг значения по умолчанию не входят в него.

### <span class="concord-new-title">Не задан и задан</span>

Когда `arguments` конфигурации не задаёт аргумент, ссылка содержит содержимое по умолчанию.

Когда задаёт, ссылка содержит заданное значение, которое не меняет текстовый тип аргумента.

## <span class="concord-new-title">`#!arguments=on:true`, `#!arguments=on:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

### <span class="concord-new-title">Аргумент-переключатель</span>

```text
#!arguments=on:true
#!arguments=on:false
```

Когда содержимое по умолчанию — ровно `true` или `false`, аргумент является переключателем, а это значение — его содержимое по умолчанию.

### <span class="concord-new-title">Значения в `arguments` конфигурации</span>

Значение, заданное в `arguments` конфигурации, также подставляется в ссылки как текст.

### <span class="concord-new-title">Другое содержимое по умолчанию</span>

При любом другом содержимом по умолчанию аргумент текстовый.

См. [`#!arguments=host:api.example.com`](#name-default).

## <span class="concord-new-title">`#!arguments=note:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
#!arguments=label:'a b'
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

### <span class="concord-new-title">Двойные кавычки</span>

```text
#!arguments=note:"a, b"
```

Когда содержимое по умолчанию в двойных кавычках, запятые внутри него не разделяют элементы объявления.

Итоговое содержимое без внешних кавычек: значение `note` по умолчанию выше — `a, b`.

### <span class="concord-new-title">Одинарные кавычки</span>

```text
#!arguments=label:'a b'
```

Значение по умолчанию в одинарных кавычках также теряет внешние кавычки.

Запятые внутри него по-прежнему разделяют элементы объявления.

### <span class="concord-new-title">`true` и `false` в кавычках</span>

```text
#!arguments=on:"true"
```

Значение по умолчанию в кавычках, равное ровно `true` или `false`, делает аргумент переключателем.

## <span class="concord-new-title">`{{{host}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

### <span class="concord-new-title">Момент замены</span>

В строке любого раздела `{{{имя}}}` заменяется итоговым содержимым аргумента до того, как строка читается в синтаксисе своего раздела.

### <span class="concord-new-title">Итоговое содержимое</span>

Итоговое содержимое — значение, заданное в `arguments` конфигурации.

Когда значение не задано, итоговое содержимое — объявленное содержимое по умолчанию.

### <span class="concord-new-title">Соответствие имён</span>

Имена соответствуют как написаны; другой регистр — другое имя.

### <span class="concord-new-title">Необъявленный заполнитель</span>

```text
{{{имя}}}
```

Необъявленный заполнитель остаётся `{{{имя}}}` дословно.

### <span class="concord-new-title">Повторное объявление</span>

Когда аргумент объявлен более одного раза, ссылки берут содержимое по умолчанию первого объявления.

### <span class="concord-new-title">Ссылки во многих местах</span>

Один аргумент может упоминаться во многих строках и разделах, с одинаковым итоговым содержимым везде.
