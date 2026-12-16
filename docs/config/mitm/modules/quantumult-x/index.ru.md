---
description: "Фрагменты Quantumult X MITM в Concord: разделы и голые строки, ключи MITM, правила фильтрации, формы строк перезаписи и задач."
---

# <span class="concord-new-title">Фрагменты Quantumult X</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#quantumult-x}

Фрагмент Quantumult X содержит четыре формы строк: хосты для
расшифровки, правила фильтрации, перезаписи и задачи по расписанию:

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

- Первая строка — **ключ MITM**: хост для расшифровки.
- Вторая строка — **перезапись**: она заменяет ответ рекламного
  интерфейса пустым объектом JSON.
- Третья строка — **правило фильтрации**: оно отклоняет этот
  суффикс домена.
- Четвёртая строка — **задача**: она запускает скрипт каждый день
  в 9 часов.

Действие каждой из четырёх форм строк не меняется от раздела, в
котором она стоит: строка правила фильтрации внутри
`[rewrite_local]` по-прежнему фильтрует.

## <span class="concord-new-title">Разделы и голые строки</span> {#sections}

Действие каждой формы строки в `[rewrite_local]`,
`[filter_local]`, `[task_local]`, `[mitm]` и среди голых строк
перед первым разделом.

[Разделы и голые строки](sections.md)

## <span class="concord-new-title">Ключи MitM</span> {#mitm-keys}

Ключи MITM голых строк и внутри раздела `[mitm]`: `hostname`,
`skip_validating_cert`, `skip_src_ip`, `hostname-disabled`, `h2`,
`skip-server-cert-verify`, `client-source-address`.

[Ключи MitM](mitm.md)

## <span class="concord-new-title">Правила filter</span> {#filter}

Форма строки и типы правил фильтрации, определяющих политику
соединения по домену, IP и подобным условиям.

[Правила filter](filter.md)

## <span class="concord-new-title">Перезаписи rewrite</span> {#rewrite}

Перезаписи запросов и ответов с совпавшим URL: формы строк, типы
и скриптовые перезаписи.

[Перезаписи rewrite](rewrite.md)

## <span class="concord-new-title">Задачи task</span> {#task}

Формы строк и параметры задач по расписанию, при изменении сети
и вручную.

[Задачи task](task.md)
