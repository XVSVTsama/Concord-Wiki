---
description: "MITM в Concord: распознавание форматов Surge, Loon, Quantumult X и Stash."
---

# Распознавание формата {#recognition}

### Stash {#recognition-stash}

В тексте нет ни одного заголовка раздела вида `[…]`, он разбирается как YAML, а на верхнем уровне содержится хотя бы один из ключей `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts`.

### Loon {#recognition-loon}

В тексте встречается любой из разделов `[Rewrite]`, `[Argument]`, `[Remote Rule]`, `[Plugin]` (имена разделов нечувствительны к регистру).

### Quantumult X {#recognition-quantumult-x}

Текст содержит один из разделов `[rewrite_local]`, `[filter_local]`, `[task_local]`, `[rewrite_remote]`, `[filter_remote]`, `[server_remote]`; либо до появления первого раздела в нём есть голая строка, распознаваемая как Quantumult X.

### Surge {#recognition-surge}

Текст с разделами, не удовлетворяющий перечисленным выше условиям, по умолчанию обрабатывается как формат Surge.

### Разделы в разных форматах {#recognition-cross-format}

Распознавание формата не мешает универсальным разделам действовать: разделы в стиле Surge читаются и в плагинах Loon, а раздел `[MITM]` действует и во фрагментах Quantumult X.
