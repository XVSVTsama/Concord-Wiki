---
description: "Фрагменты Quantumult X MITM в Concord: секции и строки без секции, ключи MITM, правила фильтрации, формы строк перезаписи и задач."
---

# Фрагменты Quantumult X {#quantumult-x}

Фрагменты Quantumult X описывают ключи MITM, правила фильтрации, перезаписи и задачи в строчном формате QX. Заголовки секций можно опустить или указать только одну из них; при чтении назначение каждой строки определяется её формой, а затем строки объединяются по их позиции во фрагменте. Ниже сначала приведены примеры четырёх видов строк и распространённых заголовков секций; подробности по каждой теме — на последующих страницах.

### Ключ MITM {#form-mitm-key}

```text
hostname = *.example.com
```

Строка настройки вида `ключ = значение` может встречаться как строка без секции или в секции `[mitm]`.

### Перезапись {#form-rewrite}

```text
^https://ads\.example\.com/ url reject-dict
```

После регулярного выражения URL указываются `url` и конкретный тип; форма `url-and-header` одновременно сопоставляет заголовки запроса.

### Правило фильтрации {#form-filter}

```text
host-suffix, ads.example.com, reject
```

Строка правила через запятую: по порядку указываются тип, нагрузка и политика, после чего могут следовать аргументы.

### Задача {#form-task}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

После выражения cron или слов запуска `event-network`, `event-interaction` указывается путь к скрипту и необязательные аргументы.

### Форма строки и имя секции {#form-and-section}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

Заголовок секции записывается как `[имя секции]`; имя секции само по себе не ограничивает форму строки, строки внутри секции всё равно классифицируются по форме.

## Секции и строки без секции {#sections}

```text
[rewrite_local]
[filter_local]
[task_local]
[mitm]
```

Заголовки секций, строки без секции и порядок объединения — см. [Секции и строки без секции](sections.md).

## `[rewrite_local]` {#rewrite-local}

[`[rewrite_local]`](rewrite-local.md)

## `[filter_local]` {#filter-local}

[`[filter_local]`](filter-local.md)

## `[task_local]` {#task-local}

[`[task_local]`](task-local.md)

## Секция MitM {#mitm-section}

[Секция MitM](mitm-section.md)

## Ключи расшифровки MitM {#mitm-keys}

Строки без секции и секция `[mitm]` допускают `hostname`, `skip_validating_cert`, `skip_src_ip`; `hostname-disabled`, `h2`, `skip-server-cert-verify`, `client-source-address` могут встречаться только в секции `[mitm]`. Значения и значения по умолчанию для каждого ключа — на странице ниже.

[Ключи расшифровки MitM](mitm.md)

## Правила filter {#filter}

[Правила filter](filter.md)

## Перезаписи rewrite {#rewrite}

[Перезаписи rewrite](rewrite.md)

## Задачи task {#task}

[Задачи task](task.md)
