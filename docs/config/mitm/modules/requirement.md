---
description: "Concord MITM 模块：#!requirement 表达式。"
---

# <span class="concord-new-field">`#!requirement`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#requirement}

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">条件成立</span> {#requirement-true}

条件成立时模块保留。

### <span class="concord-new-field">条件不成立</span> {#requirement-false}

条件不成立时，整个模块被跳过。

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

`*`、`?` 为通配。

### <span class="concord-new-field">MATCHES</span> {#requirement-op-21}

```text
LANGUAGE MATCHES 'zh.*'
```

正则，整串匹配。

### <span class="concord-new-field">SYSTEM</span> {#system}

```text
SYSTEM == 'iOS'
```

在以下系统上为相应系统名：macOS、iOS、tvOS其他系统上与这三个系统名的相等比较均不成立。

### <span class="concord-new-field">LANGUAGE</span> {#language}

```text
LANGUAGE == 'zh-Hans'
```

`module-language` 的值

### <span class="concord-new-field">CORE_VERSION</span> {#core-version}

```text
CORE_VERSION >= 20
```

参与数值比较，比较结果参与决定模块或行是否保留

### <span class="concord-new-field">SYSTEM_VERSION</span> {#system-version}

```text
SYSTEM_VERSION == '17'
```

与非空字符串的相等比较均不成立

### <span class="concord-new-field">DEVICE_MODEL</span> {#device-model}

```text
DEVICE_MODEL == 'example'
```

当前值为空，因此与非空字符串的比较不成立。

### <span class="concord-new-field">DEVICE_NAME</span> {#device-name}

```text
DEVICE_NAME == 'example'
```

当前值为空，因此与非空字符串的比较不成立。

### <span class="concord-new-field">单行需求</span> {#line-requirement}

单行需求决定该行是否保留：条件成立时保留，条件不成立时跳过。

#### <span class="concord-new-field">#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com</span> {#line-requirement-0}

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'</span> {#line-requirement-1}

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

也可写 ` //!REQUIREMENT SYSTEM == 'iOS'`

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!IOS-ONLY</span> {#line-requirement-2}

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

只在 iOS 保留；`#!MACOS-ONLY`、`#!TVOS-ONLY` 同理，系统标记也可写 `//!` 开头
