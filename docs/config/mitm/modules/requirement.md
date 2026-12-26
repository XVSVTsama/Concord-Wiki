---
description: "Concord MITM 模块：#!requirement 表达式。"
---

# `#!requirement` {#requirement}

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### 条件成立 {#requirement-true}

整个模块的 `#!requirement` 条件为真时，模块正常生效。

### 条件不成立 {#requirement-false}

条件为假时，整个模块会被跳过，内容不会合并；表达式无法解析时同样不生效。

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

模式中的 `*` 匹配任意长度字符，`?` 匹配单个字符，匹配覆盖整个字符串。

### MATCHES {#requirement-op-21}

```text
LANGUAGE MATCHES 'zh.*'
```

右侧按正则表达式解释，且要求从开头到结尾完整匹配。

### SYSTEM {#system}

```text
SYSTEM == 'iOS'
```

在 macOS、iOS、tvOS 平台上取对应的系统名称；其他平台上该变量为空字符串，因此与这三个名称的相等比较都不成立。

### LANGUAGE {#language}

```text
LANGUAGE == 'zh-Hans'
```

取 `module-language` 配置项的值，未配置时为空字符串。

### CORE_VERSION {#core-version}

```text
CORE_VERSION >= 20
```

提供可参与数值比较的版本号，当前固定为 `6010000`（对应 Surge Mac 6.10.0 的版本编码），比较结果决定模块或单行是否保留。

### SYSTEM_VERSION {#system-version}

```text
SYSTEM_VERSION == '17'
```

当前始终为空字符串，因此与任何非空字符串作相等比较都不成立。

### DEVICE_MODEL {#device-model}

```text
DEVICE_MODEL == 'example'
```

当前值固定为空字符串，所以与任何非空字符串比较都不相等。

### DEVICE_NAME {#device-name}

```text
DEVICE_NAME == 'example'
```

同样固定为空字符串，与任何非空字符串的相等比较都不成立。

### 单行需求 {#line-requirement}

写在行首或行尾的需求只控制这一行：条件成立则保留，不成立就跳过该行。

#### #!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com {#line-requirement-0}

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS' {#line-requirement-1}

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

行尾形式也支持把标记写成 `//!REQUIREMENT ...`。

#### hostname = %APPEND% *.example.com #!IOS-ONLY {#line-requirement-2}

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

带 `#!IOS-ONLY` 的行只在 iOS 保留；`#!MACOS-ONLY` 与 `#!TVOS-ONLY` 分别只在 macOS、tvOS 保留。这些系统标记同样可以写成 `//!` 前缀。
