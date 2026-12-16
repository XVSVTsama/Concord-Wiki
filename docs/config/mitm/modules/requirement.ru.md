---
description: "Модули MITM в Concord: выражение #!requirement."
---

# <span class="concord-new-field">`#!requirement`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#requirement}

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">Условие выполняется</span> {#requirement-true}

Когда условие выполняется, модуль сохраняется.

### <span class="concord-new-field">Условие не выполняется</span> {#requirement-false}

Когда условие не выполняется, весь модуль пропускается.

### <span class="concord-new-field">&&</span> {#requirement-op-0}

```text
SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">AND</span> {#requirement-op-1}

```text
SYSTEM == 'iOS' AND CORE_VERSION >= 20
```

### <span class="concord-new-field">||</span> {#requirement-op-2}

```text
SYSTEM == 'iOS' || SYSTEM == 'macOS'
```

### <span class="concord-new-field">OR</span> {#requirement-op-3}

```text
SYSTEM == 'iOS' OR SYSTEM == 'macOS'
```

### <span class="concord-new-field">!</span> {#requirement-op-4}

```text
!(SYSTEM == 'iOS')
```

### <span class="concord-new-field">NOT</span> {#requirement-op-5}

```text
NOT (SYSTEM == 'iOS')
```

### <span class="concord-new-field">()</span> {#requirement-op-6}

```text
(SYSTEM == 'iOS')
```

### <span class="concord-new-field">=</span> {#requirement-op-7}

```text
SYSTEM = 'iOS'
```

### <span class="concord-new-field">==</span> {#requirement-op-8}

```text
SYSTEM == 'iOS'
```

### <span class="concord-new-field">!=</span> {#requirement-op-9}

```text
SYSTEM != 'iOS'
```

### <span class="concord-new-field">&lt;&gt;</span> {#requirement-op-10}

```text
SYSTEM <> 'iOS'
```

### <span class="concord-new-field">&gt;</span> {#requirement-op-11}

```text
CORE_VERSION > 20
```

### <span class="concord-new-field">&lt;</span> {#requirement-op-12}

```text
CORE_VERSION < 20
```

### <span class="concord-new-field">&gt;=</span> {#requirement-op-13}

```text
CORE_VERSION >= 20
```

### <span class="concord-new-field">=&gt;</span> {#requirement-op-14}

```text
CORE_VERSION => 20
```

### <span class="concord-new-field">&lt;=</span> {#requirement-op-15}

```text
CORE_VERSION <= 20
```

### <span class="concord-new-field">=&lt;</span> {#requirement-op-16}

```text
CORE_VERSION =< 20
```

### <span class="concord-new-field">BEGINSWITH</span> {#requirement-op-17}

```text
LANGUAGE BEGINSWITH 'zh'
```

### <span class="concord-new-field">CONTAINS</span> {#requirement-op-18}

```text
LANGUAGE CONTAINS 'Hans'
```

### <span class="concord-new-field">ENDSWITH</span> {#requirement-op-19}

```text
LANGUAGE ENDSWITH 'Hans'
```

### <span class="concord-new-field">LIKE</span> {#requirement-op-20}

```text
LANGUAGE LIKE 'zh*'
```

`*` и `?` — подстановочные знаки.

### <span class="concord-new-field">MATCHES</span> {#requirement-op-21}

```text
LANGUAGE MATCHES 'zh.*'
```

Регулярное выражение, совпадение всей строки.

### <span class="concord-new-field">SYSTEM</span> {#system}

```text
SYSTEM == 'iOS'
```

В этих системах это соответствующее имя системы: macOS, iOS, tvOS В других системах сравнения на равенство с этими тремя именами систем никогда не выполняются.

### <span class="concord-new-field">LANGUAGE</span> {#language}

```text
LANGUAGE == 'zh-Hans'
```

Значение `module-language`

### <span class="concord-new-field">CORE_VERSION</span> {#core-version}

```text
CORE_VERSION >= 20
```

Участвует в числовых сравнениях; результат сравнения участвует в решении, сохраняется ли модуль или строка

### <span class="concord-new-field">SYSTEM_VERSION</span> {#system-version}

```text
SYSTEM_VERSION == '17'
```

Сравнения на равенство с непустыми строками не выполняются

### <span class="concord-new-field">DEVICE_MODEL</span> {#device-model}

```text
DEVICE_MODEL == 'example'
```

### <span class="concord-new-field">DEVICE_NAME</span> {#device-name}

```text
DEVICE_NAME == 'example'
```

### <span class="concord-new-field">Требования строки</span> {#line-requirement}

Требование строки решает, сохраняется ли эта строка: сохраняется, когда условие выполняется, и пропускается, когда не выполняется.

#### <span class="concord-new-field">#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com</span> {#line-requirement-0}

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'</span> {#line-requirement-1}

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

` //!REQUIREMENT SYSTEM == 'iOS'` — также форма

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!IOS-ONLY</span> {#line-requirement-2}

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

Сохраняется только на iOS; `#!MACOS-ONLY` и `#!TVOS-ONLY` аналогично, а системные маркеры могут также начинаться с `//!`
