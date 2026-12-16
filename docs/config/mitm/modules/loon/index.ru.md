---
description: "Плагины Loon MITM в Concord: объявления [Argument],
устаревшие и новые строки [Rewrite], новые строки скриптов."
---

# <span class="concord-new-title">Плагины Loon</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#loon}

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

Их значения можно менять в настройках модуля.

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

`{host}` заменяется значением аргумента `host`.

### <span class="concord-new-title">[Rewrite]: новая строка</span>

```text
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
```

### <span class="concord-new-title">[Script]</span>

```text
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

### <span class="concord-new-title">[MITM]</span>

```text
hostname = api.example.com, ads.example.com
```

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

См. [Аргументы](argument.md).

## <span class="concord-new-title">Общая конфигурация: псевдонимы и отличия</span> {#general-aliases}

См. [Общая конфигурация: псевдонимы и отличия](general.md).

## <span class="concord-new-title">Правила</span> {#rule-remote-rule}

См. [Правила](rule.md).

## <span class="concord-new-title">Удалённые наборы правил</span> {#remote-rule}

См. [Удалённые наборы правил](remote-rule.md).

## <span class="concord-new-title">Перезапись (устаревший синтаксис)</span> {#rewrite-legacy}

См. [Перезапись (устаревший синтаксис)](rewrite-legacy.md).

## <span class="concord-new-title">Перезапись (новый синтаксис)</span> {#rewrite-new}

См. [Перезапись (новый синтаксис)](rewrite-new.md).

## <span class="concord-new-title">Скрипты (новый синтаксис)</span> {#script-new}

См. [Скрипты (новый синтаксис)](script.md).
