---
description: "Модули Surge MITM в Concord (.sgmodule): разделы, ключи и синтаксис правил."
---

# <span class="concord-new-title">Модули Surge</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#surge}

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

## <span class="concord-new-title">Объявление параметров</span> {#arguments}

`#!arguments` объявляет аргументы; строки ссылаются на аргумент как
`{{{имя}}}`. См. [Объявление параметров](arguments.md#arguments).

## <span class="concord-new-title">Общие настройки</span> {#general}

`[General]` содержит ключи сетевых настроек, такие как DNS-серверы,
обход прокси и маршруты TUN. См. [Общие настройки](general.md#general).

## <span class="concord-new-title">Локальное сопоставление DNS</span> {#host}

Цели `[Host]` для доменов — IP, домены-псевдонимы, DNS-серверы или
скрипты `dns`. См. [Локальное сопоставление DNS](host.md#host).

## <span class="concord-new-title">Правила, наборы правил и IP Rewrite</span> {#rule}

- Строки `[Rule]` состоят из типа, нагрузки, политики и параметров;
  см. [Правила](rule.md#rule).
- `[Ruleset <имя>]` — встроенный набор правил без политики;
  см. [Наборы правил](rule.md#ruleset).
- `[IP Rewrite]` содержит действия `reject` и `drop` для адресов или
  префиксов; см. [IP Rewrite](rule.md#ip-rewrite).

## <span class="concord-new-title">Перезапись URL, заголовков и тела и Map Local</span> {#rewrite}

- Строки `[URL Rewrite]` перезаписывают URL, перенаправляют или
  отклоняют; см. [Перезапись URL](rewrite.md#url-rewrite).
- Строки `[Header Rewrite]` перезаписывают заголовки запросов и
  ответов; см. [Перезапись заголовков](rewrite.md#header-rewrite).
- Строки `[Body Rewrite]` перезаписывают тело запросов и ответов;
  см. [Перезапись тела](rewrite.md#body-rewrite).
- Строки `[Map Local]` возвращают фиксированные данные при совпадении
  URL; см. [Map Local](rewrite.md#map-local).

## <span class="concord-new-title">Расшифровка HTTPS</span> {#mitm}

`[MITM]` содержит ключи `hostname`, `hostname-disabled`, `h2`,
`skip-server-cert-verify` и `client-source-address`.
См. [Расшифровка HTTPS](mitm.md#mitm).

## <span class="concord-new-title">Скрипты</span> {#script}

`[Script]` содержит строки скриптов типов `http-request`,
`http-response`, `cron`, `event`, `generic`, `rule` и `dns`.
См. [Скрипты](script.md#script).
