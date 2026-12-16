# <span class="concord-new-title">Объявление параметров</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#arguments}

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Параметры, объявленные несколькими строками `#!arguments`, действуют вместе, строка ссылки может стоять перед объявлением, а значение из `arguments` конфигурации имеет приоритет над значением по умолчанию (см. [Модули](../index.md#arguments)).

## <span class="concord-new-title">`#!arguments=host`</span> {#name}

```text
#!arguments=host
[MITM]
hostname = %APPEND% {{{host}}}
```

Элемент объявления только с именем — текстовый параметр с пустым значением по умолчанию (пробелы вокруг имени в него не входят); если `arguments` конфигурации его не задаёт, итоговое содержимое `{{{host}}}` — пустая строка, если задаёт — заданное значение.

## <span class="concord-new-title">`#!arguments=host:api.example.com`</span> {#name-default}

```text
#!arguments=host:api.example.com,path:/v1
#!arguments=url:https://api.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Текстовый параметр, значение по умолчанию — часть после первого двоеточия (дальнейшие двоеточия входят в него, пробелы вокруг — нет); если `arguments` конфигурации его не задаёт, в месте ссылки стоит значение по умолчанию, если задаёт — заданное значение без изменения текстового типа.

## <span class="concord-new-title">`#!arguments=on:true`, `#!arguments=on:false`</span> {#name-true-false}

```text
#!arguments=on:true
[MITM]
hostname = %APPEND% {{{on}}}
```

Если значение по умолчанию — ровно `true` или `false`, это параметр-переключатель и значение по умолчанию равно ему, а значение из `arguments` конфигурации также подставляется в ссылку как текст; любое другое значение по умолчанию делает параметр текстовым (см. [`#!arguments=host:api.example.com`](#name-default)).

## <span class="concord-new-title">`#!arguments=note:"a, b"`</span> {#name-quoted-default}

```text
#!arguments=note:"a, b",host:api.example.com
#!arguments=label:'a b'
#!arguments=on:"true"
```

В значении по умолчанию в двойных кавычках запятая не разделяет элементы объявления, в одинарных кавычках разделяет, и в обоих случаях итоговое содержимое не включает внешние кавычки; значение в кавычках ровно `true` или `false` делает параметр переключателем.

## <span class="concord-new-title">`{{{host}}}`</span> {#argument-reference}

```text
#!arguments=host:api.example.com
[General]
always-real-ip = %APPEND% {{{host}}}
[MITM]
hostname = %APPEND% {{{host}}}
```

В строках всех разделов `{{{имя}}}` заменяется итоговым содержимым параметра (значением из `arguments` конфигурации, а если не задано — объявленным значением по умолчанию) до чтения строки по синтаксису её раздела; имена соответствуют буквально с учётом регистра, необъявленный заполнитель остаётся как есть, при повторном объявлении того же имени берётся значение по умолчанию первого объявления, а все ссылки на один параметр имеют одинаковое итоговое содержимое.
