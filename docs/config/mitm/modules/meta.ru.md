---
description: "Модули MITM в Concord: строки комментариев и ключи #!name, #!desc, #!author, #!icon, #!homepage, #!category, #!system и #!tag."
---

# <span class="concord-new-title">`#!name` / `#!desc` / `#!author` / `#!icon` / `#!homepage` / `#!category` / `#!arguments-desc` / `#!system` / `#!tag`</span> <span class="concord-new-badge">✦ Новое в Concord</span>

## <span class="concord-new-field">Строки комментариев</span> {#meta-comments}

```text
# …

; …
// …
```

### <span class="concord-new-field">Строки объявлений #!</span> {#meta-declarations}

### <span class="concord-new-field">#!name=example</span> {#meta-name}

Имя модуля.

### <span class="concord-new-field">#!desc=example</span> {#meta-desc}

Описание.

### <span class="concord-new-field">#!author=example</span> {#meta-author}

Автор.

### <span class="concord-new-field">#!icon=https://example.com/icon.png</span> {#meta-icon}

Значок.

### <span class="concord-new-field">#!homepage=https://example.com/</span> {#meta-homepage}

Домашняя страница.

### <span class="concord-new-field">#!category=example</span> {#meta-category}

Категория.

### <span class="concord-new-field">#!arguments-desc=example</span> {#meta-arguments-desc}

Описание аргументов.

### <span class="concord-new-field">#!system=iOS</span> {#meta-system}

Целевые системы

### <span class="concord-new-field">#!tag=example</span> {#meta-tag}

Категория Loon; категория, когда `#!category` не дан

### <span class="concord-new-field">Значения ключей</span> {#meta-values}

Для этих ключей первое непустое значение является значением. `\n` в значении — перевод строки.
