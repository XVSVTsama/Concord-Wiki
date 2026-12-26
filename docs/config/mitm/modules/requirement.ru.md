---
description: "MITM в Concord: выражение #!requirement."
---

# `#!requirement` {#requirement}

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### Условие выполняется {#requirement-true}

Когда условие `#!requirement` всего модуля истинно, модуль нормально вступает в силу.

### Условие не выполняется {#requirement-false}

Когда условие ложно, весь модуль пропускается и его содержимое не объединяется; если выражение не удаётся разобрать, модуль также не вступает в силу.

### && {#requirement-op-0}

```text
SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### AND {#requirement-op-1}

```text
SYSTEM == 'iOS' AND CORE_VERSION >= 20
```

### || {#requirement-op-2}

```text
SYSTEM == 'iOS' || SYSTEM == 'macOS'
```

### OR {#requirement-op-3}

```text
SYSTEM == 'iOS' OR SYSTEM == 'macOS'
```

### ! {#requirement-op-4}

```text
!(SYSTEM == 'iOS')
```

### NOT {#requirement-op-5}

```text
NOT (SYSTEM == 'iOS')
```

### () {#requirement-op-6}

```text
(SYSTEM == 'iOS')
```

### = {#requirement-op-7}

```text
SYSTEM = 'iOS'
```

### == {#requirement-op-8}

```text
SYSTEM == 'iOS'
```

### != {#requirement-op-9}

```text
SYSTEM != 'iOS'
```

### &lt;&gt; {#requirement-op-10}

```text
SYSTEM <> 'iOS'
```

### &gt; {#requirement-op-11}

```text
CORE_VERSION > 20
```

### &lt; {#requirement-op-12}

```text
CORE_VERSION < 20
```

### &gt;= {#requirement-op-13}

```text
CORE_VERSION >= 20
```

### =&gt; {#requirement-op-14}

```text
CORE_VERSION => 20
```

### &lt;= {#requirement-op-15}

```text
CORE_VERSION <= 20
```

### =&lt; {#requirement-op-16}

```text
CORE_VERSION =< 20
```

### BEGINSWITH {#requirement-op-17}

```text
LANGUAGE BEGINSWITH 'zh'
```

### CONTAINS {#requirement-op-18}

```text
LANGUAGE CONTAINS 'Hans'
```

### ENDSWITH {#requirement-op-19}

```text
LANGUAGE ENDSWITH 'Hans'
```

### LIKE {#requirement-op-20}

```text
LANGUAGE LIKE 'zh*'
```

`*` в шаблоне соответствует любому числу символов, `?` — одному символу; совпадение проверяется по всей строке.

### MATCHES {#requirement-op-21}

```text
LANGUAGE MATCHES 'zh.*'
```

Правая часть интерпретируется как регулярное выражение и должна полностью совпадать со строкой от начала до конца.

### SYSTEM {#system}

```text
SYSTEM == 'iOS'
```

На платформах macOS, iOS и tvOS принимает соответствующее имя системы; на остальных платформах эта переменная равна пустой строке, поэтому равенство ни с одним из этих трёх имён не выполняется.

### LANGUAGE {#language}

```text
LANGUAGE == 'zh-Hans'
```

Читает значение параметра конфигурации `module-language`; если он не задан — пустую строку.

### CORE_VERSION {#core-version}

```text
CORE_VERSION >= 20
```

Предоставляет номер версии, участвующий в числовых сравнениях; сейчас он фиксирован и равен `6010000` (соответствует кодировке версии Surge Mac 6.10.0). Результат сравнения определяет, сохранить ли модуль или отдельную строку.

### SYSTEM_VERSION {#system-version}

```text
SYSTEM_VERSION == '17'
```

Сейчас всегда равна пустой строке, поэтому сравнение на равенство с любой непустой строкой не выполняется.

### DEVICE_MODEL {#device-model}

```text
DEVICE_MODEL == 'example'
```

Текущее значение также фиксировано и равно пустой строке, поэтому оно не равно ни одной непустой строке.

### DEVICE_NAME {#device-name}

```text
DEVICE_NAME == 'example'
```

Аналогично фиксировано как пустая строка, и сравнение на равенство с любой непустой строкой не выполняется.

### Требования к отдельной строке {#line-requirement}

Требование, записанное в начале или в конце строки, управляет только этой строкой: при истинном условии строка сохраняется, при ложном — пропускается.

#### #!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com {#line-requirement-0}

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS' {#line-requirement-1}

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

В форме в конце строки маркер также можно записать как `//!REQUIREMENT ...`.

#### hostname = %APPEND% *.example.com #!IOS-ONLY {#line-requirement-2}

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

Строки с `#!IOS-ONLY` сохраняются только в iOS; `#!MACOS-ONLY` и `#!TVOS-ONLY` — соответственно только в macOS и tvOS. Эти системные маркеры также можно записывать с префиксом `//!`.
