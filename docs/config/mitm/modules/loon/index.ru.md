---
description: "Плагины Loon MITM в Concord: объявления [Argument],
устаревшие и новые строки [Rewrite], новые строки скриптов."
---

# <span class="concord-new-title">Плагины Loon</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#loon}

Часть разделов у плагинов Loon общая с модулями Surge, а сверх того
есть:

- `[Argument]` настраиваемые аргументы
- `[Remote Rule]` удалённые наборы правил
- `[Rewrite]` устаревшие и новые строки
- `[Script]` новые строки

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

### <span class="concord-new-title">[Argument]</span>

```text
enabled = switch,true
host = input,api.example.com
```

`[Argument]` объявляет переключатель `enabled` и текст `host`. Их
значения можно менять в настройках модуля.

### <span class="concord-new-title">[Rule]</span>

```text
DOMAIN-SUFFIX,example.com
```

В строке `[Rule]` политика не указана. Политика — `DIRECT`.

### <span class="concord-new-title">[Rewrite]: устаревшие строки</span>

```text
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
```

Первые две строки `[Rewrite]` — устаревшие: отклонить запрос и добавить
заголовок запроса, при этом `{host}` заменяется значением аргумента
`host`.

### <span class="concord-new-title">[Rewrite]: новая строка</span>

```text
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
```

Третья — строка нового стиля: когда переключатель истинен и URL
совпадает, `data.ads` удаляется из JSON ответа.

### <span class="concord-new-title">[Script]</span>

```text
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

`[Script]` — строка скрипта нового стиля со временем запуска в 9 часов
каждый день.

### <span class="concord-new-title">[MITM]</span>

```text
hostname = api.example.com, ads.example.com
```

`hostname` в `[MITM]` перечисляет `api.example.com` и `ads.example.com`.

### <span class="concord-new-title">Общие разделы</span>

```text
[General]
[Rule]
[Script]
```

Ключи Surge в `[General]`, базовая форма `[Rule]` и устаревшие строки
`[Script]` находятся в разделе [Модули Surge](../surge/index.md).

### <span class="concord-new-title">#!tag</span>

```text
#!tag=<категория>
```

В метаданных `#!tag` — текст отображения категории, когда нет
`#!category`.

## <span class="concord-new-title">Аргументы</span> {#argument}

Объявления аргументов в `[Argument]` и использование их значений — в
разделе [Аргументы](argument.md).

## <span class="concord-new-title">Общая конфигурация: псевдонимы и отличия</span> {#general-aliases}

Псевдонимы ключей Surge в `[General]` и отличия от Surge — в разделе
[Общая конфигурация: псевдонимы и отличия](general.md).

## <span class="concord-new-title">Правила и удалённые наборы правил</span> {#rule-remote-rule}

Форма строк правил в `[Rule]` и удалённых наборов правил в
`[Remote Rule]` — в разделе
[Правила и удалённые наборы правил](rule.md).

## <span class="concord-new-title">Перезапись (устаревший синтаксис)</span> {#rewrite-legacy}

Устаревшие строки `[Rewrite]` включают:

- действия отказа
- перезапись URL
- действия с заголовками
- действия с телом
- подмену тела

См. [Перезапись (устаревший синтаксис)](rewrite-legacy.md).

## <span class="concord-new-title">Перезапись (новый синтаксис)</span> {#rewrite-new}

Строки нового стиля в `[Rewrite]` — условия, захваты, действия и
строки — в разделе [Перезапись (новый синтаксис)](rewrite-new.md).

## <span class="concord-new-title">Скрипты (новый синтаксис)</span> {#script-new}

Строки скриптов нового стиля в `[Script]` — триггеры, аргументы и
параметры `with` — в разделе [Скрипты (новый синтаксис)](script.md).
