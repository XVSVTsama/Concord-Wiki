---
description: "Плагины Loon MITM в Concord: объявления [Argument], устаревшие и новые строки [Rewrite], новые строки скриптов."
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

Плагин Loon — это набор конфигурации правил, перезаписей и скриптов. Он может содержать `[General]`, `[Rule]`, `[Rewrite]`, `[Host]`, `[Script]` и `[MITM]`. Для строки плагина без политики по умолчанию используется `DIRECT`; правила плагина могут использовать `DIRECT`, семейство `REJECT` и `PROXY`, где `PROXY` означает выбранную пользователем группу политик.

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
