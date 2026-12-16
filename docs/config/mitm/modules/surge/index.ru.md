---
description: "Модули Surge MITM в Concord (.sgmodule): разделы, ключи и синтаксис правил."
---

# <span class="concord-new-title">Модули Surge (.sgmodule)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#surge}

Модуль Surge — текстовый файл с разделами, содержащий правила,
перезаписи и скрипты. Строки `#!` объявляют имя, аргументы и подобное;
содержимое записывается построчно под каждым `[разделом]`. Пример:

```text
#!name=Example
#!arguments=host:api.example.com,on:true
[General]
always-real-ip = %APPEND% *.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

- Итоговое содержимое `{{{host}}}` — значение аргумента `host`
  (по умолчанию `api.example.com`) ([`#!arguments`](arguments.md#arguments)).
- Список `[General]` с `%APPEND%` встаёт после соответствующего списка
  конфигурации.
- Правила `[Rule]` встают перед собственными правилами конфигурации.
- `[MITM]` просит расшифровывать `api.example.com`; файл скрипта
  загружается по URL в фоне.

Разделы включают `[General]`, `[Host]`, `[Rule]`, `[IP Rewrite]`,
`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`,
`[MITM]`, `[Script]` и `[Ruleset <имя>]`.
Ключи-псевдонимы других форматов в том же разделе действуют так же,
как собственные ключи раздела
([Плагины Loon](../loon/index.md), [Фрагменты Quantumult X](../quantumult-x/index.md)).
`[Rewrite]`, `[Argument]`, `[Remote Rule]` и `[Plugin]` — разделы Loon,
а `[rewrite_local]` и подобные — разделы Quantumult X; содержимое этих
разделов также действует.
Ключи отображения, выражения требования и итоговый порядок позиций
разделов: [Модули](../index.md).

| Раздел | Содержание | Ссылка |
|---|---|---|
| `#!arguments` | Объявления аргументов и ссылки `{{{имя}}}` | [#!arguments](arguments.md#arguments) |
| `[General]` | Ключи сетевых настроек, такие как DNS-серверы, обход прокси и маршруты TUN | [General](general.md#general) |
| `[Host]` | Цели для доменов: IP, домены-псевдонимы, DNS-серверы или скрипты `dns` | [Host](host.md#host) |
| `[Rule]` | Строки правил из типа, нагрузки, политики и параметров | [Rule](rule.md#rule) |
| `[Ruleset <имя>]` | Встроенные наборы правил без политики | [Ruleset](rule.md#ruleset) |
| `[IP Rewrite]` | Действия `reject` и `drop` для адресов или префиксов | [IP Rewrite](rule.md#ip-rewrite) |
| `[URL Rewrite]` | Строки перезаписи URL, перенаправления и отклонения | [URL Rewrite](rewrite.md#url-rewrite) |
| `[Header Rewrite]` | Строки перезаписи заголовков запросов и ответов | [Header Rewrite](rewrite.md#header-rewrite) |
| `[Body Rewrite]` | Строки перезаписи тела запросов и ответов | [Body Rewrite](rewrite.md#body-rewrite) |
| `[Map Local]` | Строки, возвращающие фиксированные данные при совпадении URL | [Map Local](rewrite.md#map-local) |
| `[MITM]` | Ключи `hostname`, `hostname-disabled`, `h2`, `skip-server-cert-verify` и `client-source-address` | [MITM](mitm.md#mitm) |
| `[Script]` | Строки скриптов типов `http-request`, `http-response`, `cron`, `event`, `generic`, `rule` и `dns` | [Script](script.md#script) |
