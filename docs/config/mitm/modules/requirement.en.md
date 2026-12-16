---
description: "Concord MITM modules: the #!requirement expression."
---

# <span class="concord-new-field">`#!requirement`</span> <span class="concord-new-badge">✦ New in Concord</span> {#requirement}

```text
#!requirement=SYSTEM == 'iOS' && CORE_VERSION >= 20
```

### <span class="concord-new-field">Condition holds</span> {#requirement-true}

When the condition holds, the module is kept.

### <span class="concord-new-field">Condition does not hold</span> {#requirement-false}

When the condition does not hold, the whole module is skipped.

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

`*` and `?` are wildcards.

### <span class="concord-new-field">MATCHES</span> {#requirement-op-21}

```text
LANGUAGE MATCHES 'zh.*'
```

A regular expression, matching the whole string.

### <span class="concord-new-field">SYSTEM</span> {#system}

```text
SYSTEM == 'iOS'
```

On these systems it is the corresponding system name: macOS, iOS, tvOS On other systems, equality comparisons against these three system names never hold.

### <span class="concord-new-field">LANGUAGE</span> {#language}

```text
LANGUAGE == 'zh-Hans'
```

The value of `module-language`

### <span class="concord-new-field">CORE_VERSION</span> {#core-version}

```text
CORE_VERSION >= 20
```

Takes part in numeric comparisons; the comparison result takes part in deciding whether the module or line is kept

### <span class="concord-new-field">SYSTEM_VERSION</span> {#system-version}

```text
SYSTEM_VERSION == '17'
```

Equality comparisons against non-empty strings do not hold

### <span class="concord-new-field">DEVICE_MODEL</span> {#device-model}

```text
DEVICE_MODEL == 'example'
```

### <span class="concord-new-field">DEVICE_NAME</span> {#device-name}

```text
DEVICE_NAME == 'example'
```

### <span class="concord-new-field">Line requirements</span> {#line-requirement}

A line requirement decides whether that line is kept: kept when the condition holds, skipped when it does not.

#### <span class="concord-new-field">#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com</span> {#line-requirement-0}

```text
#!REQUIREMENT SYSTEM == 'iOS' hostname = %APPEND% *.example.com
```

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'</span> {#line-requirement-1}

```text
hostname = %APPEND% *.example.com #!REQUIREMENT SYSTEM == 'iOS'
```

` //!REQUIREMENT SYSTEM == 'iOS'` is also a form

#### <span class="concord-new-field">hostname = %APPEND% *.example.com #!IOS-ONLY</span> {#line-requirement-2}

```text
hostname = %APPEND% *.example.com #!IOS-ONLY
hostname = %APPEND% *.example.com #!MACOS-ONLY
hostname = %APPEND% *.example.com #!TVOS-ONLY
```

Kept on iOS only; `#!MACOS-ONLY` and `#!TVOS-ONLY` likewise, and system markers can also start with `//!`
