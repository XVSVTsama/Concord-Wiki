---
description: "Concord MITM modules: comment lines and the #!name, #!desc, #!author, #!icon, #!homepage, #!category, #!system, and #!tag keys."
---

# <span class="concord-new-title">`#!name` / `#!desc` / `#!author` / `#!icon` / `#!homepage` / `#!category` / `#!arguments-desc` / `#!system` / `#!tag`</span> <span class="concord-new-badge">✦ New in Concord</span>

## <span class="concord-new-field">Comment lines</span> {#meta-comments}

```text
# …

; …
// …
```

### <span class="concord-new-field">#! declaration lines</span> {#meta-declarations}

### <span class="concord-new-field">#!name=example</span> {#meta-name}

Module name.

### <span class="concord-new-field">#!desc=example</span> {#meta-desc}

Description.

### <span class="concord-new-field">#!author=example</span> {#meta-author}

Author.

### <span class="concord-new-field">#!icon=https://example.com/icon.png</span> {#meta-icon}

Icon.

### <span class="concord-new-field">#!homepage=https://example.com/</span> {#meta-homepage}

Homepage.

### <span class="concord-new-field">#!category=example</span> {#meta-category}

Category.

### <span class="concord-new-field">#!arguments-desc=example</span> {#meta-arguments-desc}

Argument description.

### <span class="concord-new-field">#!system=iOS</span> {#meta-system}

Target systems

### <span class="concord-new-field">#!tag=example</span> {#meta-tag}

Loon's category; the category when `#!category` is not given

### <span class="concord-new-field">Key values</span> {#meta-values}

For these keys, the first non-empty value is the value. `\n` in a value is a line break.
