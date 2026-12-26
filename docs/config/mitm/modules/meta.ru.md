---
description: "MITM в Concord: строки комментариев и ключи #!name, #!desc, #!author, #!icon, #!homepage, #!category, #!system и #!tag."
---

# Комментарии и ключи #!

## Строки комментариев {#meta-comments}

```text
# …

; …
// …
```

### Строки объявлений #! {#meta-declarations}

### #!name=example {#meta-name}

Задаёт отображаемое имя модуля.

### #!desc=example {#meta-desc}

Задаёт краткое описание модуля.

### #!author=example {#meta-author}

Указывает автора модуля.

### #!icon=https://example.com/icon.png {#meta-icon}

Задаёт URL значка модуля.

### #!homepage=https://example.com/ {#meta-homepage}

Задаёт адрес домашней страницы модуля.

### #!category=example {#meta-category}

Задаёт категорию, к которой относится модуль.

### #!arguments-desc=example {#meta-arguments-desc}

Описывает назначение параметров, объявленных модулем.

### #!system=iOS {#meta-system}

Этот ключ служит только для отображения системы, на которую рассчитан модуль; он не включает и не отключает модуль. Вступает ли модуль в силу, определяется `#!requirement`.

### #!tag=example {#meta-tag}

Категория для Loon; если модуль не задаёт `#!category`, в качестве категории используется `#!tag`.

### Значения ключей {#meta-values}

Для каждого ключа берётся первое непустое значение, последующие повторные объявления игнорируются; `\n` в значении преобразуется в перевод строки.
