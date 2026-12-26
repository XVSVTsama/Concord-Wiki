---
description: "Concord MITM 模块：注释行与 #!name、#!desc、#!author、#!icon、#!homepage、#!category、#!system、#!tag 键。"
---

# 注释与 #! 键

## 注释行 {#meta-comments}

```text
# …

; …
// …
```

### #! 声明行 {#meta-declarations}

### #!name=example {#meta-name}

设置模块显示名称。

### #!desc=example {#meta-desc}

设置模块的简短说明文字。

### #!author=example {#meta-author}

记录模块作者。

### #!icon=https://example.com/icon.png {#meta-icon}

指定模块图标的 URL。

### #!homepage=https://example.com/ {#meta-homepage}

指定模块主页地址。

### #!category=example {#meta-category}

指定模块所属分类。

### #!arguments-desc=example {#meta-arguments-desc}

描述模块声明参数的用途。

### #!system=iOS {#meta-system}

该键只用于展示模块面向的系统；它不会启用或停用模块，模块是否生效由 `#!requirement` 决定。

### #!tag=example {#meta-tag}

用于 Loon 的分类信息；当模块没有提供 `#!category` 时，`#!tag` 会作为分类使用。

### 键的值 {#meta-values}

每个键取第一次出现的非空值，后续重复声明会被忽略；值里出现的 `\n` 会转换成换行符。
