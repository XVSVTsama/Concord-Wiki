---
description: "Concord MITM: comment lines and the #!name, #!desc, #!author, #!icon, #!homepage, #!category, #!system, and #!tag keys."
---

# Comments and #! Keys

## Comment lines {#meta-comments}

```text
# …

; …
// …
```

### #! declaration lines {#meta-declarations}

### #!name=example {#meta-name}

Sets the module's display name.

### #!desc=example {#meta-desc}

Sets a short description for the module.

### #!author=example {#meta-author}

Records the module author.

### #!icon=https://example.com/icon.png {#meta-icon}

Specifies the URL of the module icon.

### #!homepage=https://example.com/ {#meta-homepage}

Specifies the module's homepage address.

### #!category=example {#meta-category}

Specifies the category the module belongs to.

### #!arguments-desc=example {#meta-arguments-desc}

Describes the purpose of the parameters declared by the module.

### #!system=iOS {#meta-system}

This key is only for displaying the system the module targets; it does not enable or disable the module. Whether the module is in effect is determined by `#!requirement`.

### #!tag=example {#meta-tag}

Category information used by Loon; when the module does not provide `#!category`, `#!tag` is used as the category.

### Key values {#meta-values}

Each key takes its first non-empty value, and later duplicate declarations are ignored; `\n` in a value is converted into a line break.
