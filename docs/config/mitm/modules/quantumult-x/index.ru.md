---
description: "Фрагменты Quantumult X MITM в Concord: разделы и голые строки, ключи MITM, правила фильтрации, формы строк перезаписи и задач."
---

# <span class="concord-new-title">Фрагменты Quantumult X</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#quantumult-x}

### <span class="concord-new-title">Ключ MITM</span> {#form-mitm-key}

```text
hostname = *.example.com
```

### <span class="concord-new-title">Перезапись</span> {#form-rewrite}

```text
^https://ads\.example\.com/ url reject-dict
```

Она заменяет ответ рекламного интерфейса пустым объектом JSON.

### <span class="concord-new-title">Правило фильтрации</span> {#form-filter}

```text
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">Задача</span> {#form-task}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">Форма строки и имя раздела</span> {#form-and-section}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

Действие формы строки не меняется от раздела, в котором она стоит.

## <span class="concord-new-title">Разделы и голые строки</span> {#sections}

```text
[rewrite_local]
[filter_local]
[task_local]
[mitm]
```

В каждом разделе и среди голых строк перед первым разделом каждая строка действует по своей форме.

[Разделы и голые строки](sections.md)

## <span class="concord-new-title">`[rewrite_local]`</span> {#rewrite-local}

[`[rewrite_local]`](rewrite-local.md)

## <span class="concord-new-title">`[filter_local]`</span> {#filter-local}

[`[filter_local]`](filter-local.md)

## <span class="concord-new-title">`[task_local]`</span> {#task-local}

[`[task_local]`](task-local.md)

## <span class="concord-new-title">Раздел MitM</span> {#mitm-section}

[Раздел MitM](mitm-section.md)

## <span class="concord-new-title">Ключи MitM</span> {#mitm-keys}

Ключи MITM голых строк и внутри раздела `[mitm]`:

- `hostname`
- `skip_validating_cert`
- `skip_src_ip`
- `hostname-disabled`
- `h2`
- `skip-server-cert-verify`
- `client-source-address`

[Ключи MitM](mitm.md)

## <span class="concord-new-title">Правила filter</span> {#filter}

Форма строки и типы правил фильтрации, определяющих политику соединения по домену, IP и подобным условиям.

[Правила filter](filter.md)

## <span class="concord-new-title">Перезаписи rewrite</span> {#rewrite}

Перезаписи запросов и ответов с совпавшим URL: формы строк, типы и скриптовые перезаписи.

[Перезаписи rewrite](rewrite.md)

## <span class="concord-new-title">Задачи task</span> {#task}

Формы строк и параметры задач по расписанию, при изменении сети и вручную.

[Задачи task](task.md)
