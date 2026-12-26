---
description: "Concord MITM: the #!requirement expression."
---

# `#!requirement` {#requirement}

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### Condition holds {#requirement-true}

When the `#!requirement` condition of the whole module is true, the module takes effect normally.

### Condition does not hold {#requirement-false}

When the condition is false, the whole module is skipped and its content is not merged; when the expression cannot be parsed, it likewise does not take effect.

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

In the pattern, `*` matches any number of characters and `?` matches a single character; the match covers the whole string.

### MATCHES {#requirement-op-21}

```text
LANGUAGE MATCHES 'zh.*'
```

The right-hand side is interpreted as a regular expression, and must match the entire string from beginning to end.

### SYSTEM {#system}

```text
SYSTEM == 'iOS'
```

On macOS, iOS, and tvOS, this is the corresponding system name; on other platforms the variable is an empty string, so equality comparisons with any of the three names never hold.

### LANGUAGE {#language}

```text
LANGUAGE == 'zh-Hans'
```

Reads the value of the `module-language` configuration option; an empty string when not configured.

### CORE_VERSION {#core-version}

```text
CORE_VERSION >= 20
```

Provides a version number usable in numeric comparisons; it is currently fixed at `6010000` (corresponding to the version encoding of Surge Mac 6.10.0), and the comparison result determines whether the module or a single line is kept.

### SYSTEM_VERSION {#system-version}

```text
SYSTEM_VERSION == '17'
```

Currently always an empty string, so equality comparisons with any non-empty string never hold.

### DEVICE_MODEL {#device-model}

```text
DEVICE_MODEL == 'example'
```

The current value is fixed at an empty string, so it is never equal to any non-empty string.

### DEVICE_NAME {#device-name}

```text
DEVICE_NAME == 'example'
```

Likewise fixed at an empty string, so equality comparisons with any non-empty string never hold.

### Line requirements {#line-requirement}

A requirement written at the start or end of a line controls only that line: the line is kept if the condition holds and skipped if it does not.

#### #!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com {#line-requirement-0}

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS' {#line-requirement-1}

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

The end-of-line form also supports writing the marker as `//!REQUIREMENT ...`.

#### hostname = %APPEND% *.example.com #!IOS-ONLY {#line-requirement-2}

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

Lines with `#!IOS-ONLY` are kept only on iOS; `#!MACOS-ONLY` and `#!TVOS-ONLY` are kept only on macOS and tvOS respectively. These system markers can likewise be written with a `//!` prefix.
