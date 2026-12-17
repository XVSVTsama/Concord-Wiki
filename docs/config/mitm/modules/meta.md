---
description: "Concord MITM 模块：注释行与 #!name、#!desc、#!author、#!icon、#!homepage、#!category、#!system、#!tag 键。"
---

# <span class="concord-new-title">`#!name` / `#!desc` / `#!author` / `#!icon` / `#!homepage` / `#!category` / `#!arguments-desc` / `#!system` / `#!tag`</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-field">注释行</span> {#meta-comments}

```text
# …

; …
// …
```

### <span class="concord-new-field">#! 声明行</span> {#meta-declarations}

### <span class="concord-new-field">#!name=example</span> {#meta-name}

模块名。

### <span class="concord-new-field">#!desc=example</span> {#meta-desc}

说明。

### <span class="concord-new-field">#!author=example</span> {#meta-author}

作者。

### <span class="concord-new-field">#!icon=https://example.com/icon.png</span> {#meta-icon}

图标。

### <span class="concord-new-field">#!homepage=https://example.com/</span> {#meta-homepage}

主页。

### <span class="concord-new-field">#!category=example</span> {#meta-category}

分类。

### <span class="concord-new-field">#!arguments-desc=example</span> {#meta-arguments-desc}

参数说明。

### <span class="concord-new-field">#!system=iOS</span> {#meta-system}

仅展示当前环境值；不负责启用或停用模块。模块是否保留由 `#!requirement` 控制。

### <span class="concord-new-field">#!tag=example</span> {#meta-tag}

Loon 的分类，`#!category` 未给时作分类

### <span class="concord-new-field">键的值</span> {#meta-values}

这些键以首个非空值为其值。值中的 `\n` 为换行。
