---
description: "Структура, аргументы, правила, перезапись и синтаксис скриптов модулей плагинов Loon в Concord MITM."
---

# Плагины Loon {#loon}

```text
#!name=Example
[Argument]
enabled = switch,true,tag=启用
host = input,api.example.com,tag=接口域名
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

Плагин Loon размещает правила, перезапись, скрипты и объявления аргументов в нескольких секциях и подключается к Concord как модуль. В плагине можно одновременно записывать секции `[General]`, `[Rule]`, `[Remote Rule]`, `[Rewrite]`, `[Host]`, `[Script]`, `[MITM]` и другие; каждая строка читается по синтаксису Loon и затем добавляется в соответствующий список конфигурации.

Если у правила не указана политика, используется `DIRECT`; при записи `DIRECT` или встроенного семейства `REJECT` применяется эта политика напрямую, остальные имена передаются на сопоставление через `module-policy`, а при отсутствии сопоставления ищется одноимённое исходящее подключение.

## Аргументы {#argument}

Правила объявления и ссылок в секции `[Argument]` см. в разделе [Аргументы](argument.md).

## Общая конфигурация: псевдонимы и отличия {#general-aliases}

Соответствие ключей `[General]` полям конфигурации см. в разделе [Общая конфигурация: псевдонимы и отличия](general.md).

## Правила {#rule-remote-rule}

Правила сопоставления строк `[Rule]`, поведение при пропуске политики и описание параметров см. в разделе [Правила](rule.md).

## Удалённые наборы правил {#remote-rule}

Какие параметры принимает секция `[Remote Rule]` и как включается строка, см. в разделе [Удалённые наборы правил](remote-rule.md).

## Перезапись (устаревший синтаксис) {#rewrite-legacy}

Старые действия `[Rewrite]`, такие как `reject`, `header-add`, `mock-response-body`, см. в разделе [Перезапись (устаревший синтаксис)](rewrite-legacy.md).

## Перезапись (новый синтаксис) {#rewrite-new}

Строки `[Rewrite]` в форме `request if … then …` и `response if … then …` см. в разделе [Перезапись (новый синтаксис)](rewrite-new.md).

## Скрипты (новый синтаксис) {#script-new}

Запись строк скриптов `request`, `response`, `cron`, `generic`, `network-changed` и других см. в разделе [Скрипты (новый синтаксис)](script.md).
