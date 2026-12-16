---
description: "Плагины Loon MITM в Concord: объявления [Argument], устаревшие и новые строки [Rewrite], новые строки скриптов."
---

# <span class="concord-new-title">Плагины Loon</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#loon}

Часть разделов у плагинов Loon общая с модулями Surge, а сверх того есть
настраиваемые аргументы, удалённые наборы правил, устаревшие и новые строки
`[Rewrite]`, а также новые строки `[Script]`.

```text
#!name=Example
[Argument]
enabled = switch,true,tag=Включить
host = input,api.example.com,tag=Хост API
[Rule]
DOMAIN-SUFFIX,example.com
[Rewrite]
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
[MITM]
hostname = api.example.com, ads.example.com
```

- `[Argument]` объявляет переключатель `enabled` и текст `host`; их
  значения можно менять в настройках модуля.
- В строке `[Rule]` политика не указана; политика — `DIRECT`.
- Первые две строки `[Rewrite]` — устаревшие: отклонить запрос и добавить
  заголовок запроса, при этом `{host}` заменяется значением аргумента
  `host`. Третья — строка нового стиля: когда переключатель истинен и URL
  совпадает, `data.ads` удаляется из JSON ответа.
- `[Script]` — строка скрипта нового стиля со временем запуска в 9 часов
  каждый день.
- `hostname` в `[MITM]` перечисляет `api.example.com` и
  `ads.example.com`.

Ключи Surge в `[General]`, базовая форма `[Rule]` и устаревшие строки
`[Script]` находятся в разделе [Модули Surge](../surge/index.md). В метаданных
`#!tag` — текст отображения категории, когда нет `#!category`.

| Раздел | Содержимое | Подстраница |
|---|---|---|
| `[Argument]` | Объявления аргументов и использование их значений | [argument.md](argument.md) |
| `[General]` | Псевдонимы ключей Surge и отличия от Surge | [general.md](general.md) |
| `[Rule]`, `[Remote Rule]` | Строки правил и удалённые наборы правил | [rule.md](rule.md) |
| `[Rewrite]` | Устаревшие строки: действия отказа, перезапись URL, действия с заголовками, действия с телом и подмена тела | [rewrite-legacy.md](rewrite-legacy.md) |
| `[Rewrite]` | Строки нового стиля: условия, захваты, действия и строки | [rewrite-new.md](rewrite-new.md) |
| `[Script]` | Строки скриптов нового стиля: триггеры, аргументы и параметры `with` | [script.md](script.md) |
