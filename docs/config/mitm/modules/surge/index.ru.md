---
description: "Модули Surge MITM в Concord (.sgmodule): разделы, ключи и синтаксис правил."
---

# <span class="concord-new-title">Модули Surge</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#surge}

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

`{{{host}}}` — значение параметра `host` (по умолчанию `api.example.com`, см. [`#!arguments`](arguments.md#arguments)); список `[General]` через `%APPEND%` идёт после соответствующего списка конфигурации, правила `[Rule]` стоят перед собственными правилами конфигурации, `[MITM]` требует расшифровки `api.example.com`, а файл скрипта загружается по URL в фоне.

## <span class="concord-new-title">Разделы</span>

- `[General]`
- `[Host]`
- `[Rule]`
- `[IP Rewrite]`
- `[URL Rewrite]`
- `[Header Rewrite]`
- `[Body Rewrite]`
- `[Map Local]`
- `[MITM]`
- `[Script]`
- `[Ruleset <имя>]`

Ключи-псевдонимы других форматов в том же разделе действуют как ключи этого раздела.

Разделы Loon `[Rewrite]`, `[Argument]`, `[Remote Rule]`, `[Plugin]` и Quantumult X `[rewrite_local]` и подобные также действуют (см. [Плагины Loon](../loon/index.md), [Фрагменты Quantumult X](../quantumult-x/index.md)).

Ключи отображения, выражения требований и итоговый порядок позиций разделов — в [Модулях](../index.md).

## <span class="concord-new-title">Объявление параметров</span> {#arguments}

См. [Объявление параметров](arguments.md#arguments).

## <span class="concord-new-title">Общие настройки</span> {#general}

`[General]` содержит ключи сетевых настроек: DNS-серверы, обход прокси, маршруты TUN и т. п., см. [Общие настройки](general.md#general).

## <span class="concord-new-title">Локальное сопоставление DNS</span> {#host}

Цели `[Host]` — IP, домен-псевдоним, DNS-сервер или скрипт `dns` для домена, см. [Локальное сопоставление DNS](host.md#host).

## <span class="concord-new-title">Правила</span> {#rule}

См. [Правила](rule.md#rule).

## <span class="concord-new-title">Наборы правил</span> {#ruleset}

`[Ruleset <имя>]` — встроенный набор правил без политики, см. [Наборы правил](ruleset.md#ruleset).

## <span class="concord-new-title">IP Rewrite</span> {#ip-rewrite}

`[IP Rewrite]` содержит действия `reject` и `drop` для адресов или префиксов, см. [IP Rewrite](ip-rewrite.md#ip-rewrite).

## <span class="concord-new-title">Перезапись URL</span> {#url-rewrite}

`[URL Rewrite]` содержит строки перезаписи URL, перенаправления и отклонения, см. [Перезапись URL](url-rewrite.md#url-rewrite).

## <span class="concord-new-title">Перезапись заголовков</span> {#header-rewrite}

`[Header Rewrite]` содержит строки перезаписи заголовков запроса и ответа, см. [Перезапись заголовков](header-rewrite.md#header-rewrite).

## <span class="concord-new-title">Перезапись тела</span> {#body-rewrite}

`[Body Rewrite]` содержит строки перезаписи тела запроса и ответа, см. [Перезапись тела](body-rewrite.md#body-rewrite).

## <span class="concord-new-title">Map Local</span> {#map-local}

`[Map Local]` содержит строки, возвращающие фиксированные данные при совпадении URL, см. [Map Local](map-local.md#map-local).

## <span class="concord-new-title">Расшифровка HTTPS</span> {#mitm}

Ключи: `hostname`, `hostname-disabled`, `h2`, `skip-server-cert-verify`, `client-source-address`, см. [Расшифровка HTTPS](mitm.md#mitm).

## <span class="concord-new-title">Скрипты</span> {#script}

Типы: `http-request`, `http-response`, `cron`, `event`, `generic`, `rule`, `dns`, см. [Скрипты](script.md#script).
