---
description: "Модули MITM в Concord: распознавание форматов Surge, Loon, Quantumult X и Stash."
---

# <span class="concord-new-field">`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#recognition}

### <span class="concord-new-field">Stash</span> {#recognition-stash}

Нет строки вида `[…]`, читается как YAML, а верхний уровень содержит один из этих ключей: `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts`

### <span class="concord-new-field">Loon</span> {#recognition-loon}

Присутствует один из этих разделов: `[Rewrite]`, `[Argument]`, `[Remote Rule]`, `[Plugin]`

### <span class="concord-new-field">Quantumult X</span> {#recognition-quantumult-x}

Присутствует один из этих разделов: `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]`, `[server_remote]`. Или распознаваемая голая строка Quantumult X перед первым разделом.

### <span class="concord-new-field">Surge</span> {#recognition-surge}

Значение по умолчанию для остального текста с разделами.

### <span class="concord-new-field">Разделы между форматами</span> {#recognition-cross-format}

Разделы Surge также действуют в плагинах Loon. `[MITM]` также действует во фрагментах Quantumult X.
