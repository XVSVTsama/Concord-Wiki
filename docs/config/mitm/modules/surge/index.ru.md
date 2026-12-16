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

### <span class="concord-new-title">`{{{host}}}`</span>

Итоговое содержимое `{{{host}}}` — значение аргумента `host`, по умолчанию `api.example.com`.

См. [`#!arguments`](arguments.md#arguments).

### <span class="concord-new-title">Позиция `[General]`</span>

```text
[General]
always-real-ip = %APPEND% *.example.com
```

Список `[General]` с `%APPEND%` встаёт после соответствующего списка конфигурации.

### <span class="concord-new-title">Позиция `[Rule]`</span>

```text
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

Правила `[Rule]` встают перед собственными правилами конфигурации.

### <span class="concord-new-title">`[MITM]` и `[Script]`</span>

```text
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

`[MITM]` просит расшифровывать `api.example.com`.

Файл скрипта загружается по URL в фоне.

## <span class="concord-new-title">Разделы</span>

Разделы включают:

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

### <span class="concord-new-title">Ключи-псевдонимы в том же разделе</span>

Ключи-псевдонимы других форматов в том же разделе действуют так же, как собственные ключи раздела.

См. [Плагины Loon](../loon/index.md) и [Фрагменты Quantumult X](../quantumult-x/index.md).

### <span class="concord-new-title">Разделы других форматов</span>

- `[Rewrite]`
- `[Argument]`
- `[Remote Rule]`
- `[Plugin]`
- `[rewrite_local]`

`[Rewrite]`, `[Argument]`, `[Remote Rule]` и `[Plugin]` — разделы Loon.

`[rewrite_local]` и подобные — разделы Quantumult X.

Содержимое этих разделов также действует.

### <span class="concord-new-title">Ключи отображения, выражения требования и порядок позиций</span>

Ключи отображения, выражения требования и итоговый порядок позиций разделов: [Модули](../index.md).

## <span class="concord-new-title">Объявление параметров</span> {#arguments}

См. [Объявление параметров](arguments.md#arguments).

## <span class="concord-new-title">Общие настройки</span> {#general}

```text
[General]
dns-server = 223.5.5.5, system
skip-proxy = %INSERT% localhost, *.local
tun-excluded-routes = %APPEND% 192.168.0.0/16
```

`[General]` содержит ключи сетевых настроек, такие как DNS-серверы, обход прокси и маршруты TUN.

См. [Общие настройки](general.md#general).

## <span class="concord-new-title">Локальное сопоставление DNS</span> {#host}

```text
[Host]
api.example.com = 1.2.3.4
api.example.com = alias.example.com
api.example.com = server:223.5.5.5
api.example.com = script:resolve
```

Цели `[Host]` для доменов — IP, домены-псевдонимы, DNS-серверы или скрипты `dns`.

См. [Локальное сопоставление DNS](host.md#host).

## <span class="concord-new-title">Правила</span> {#rule}

См. [Правила](rule.md#rule).

## <span class="concord-new-title">Наборы правил</span> {#ruleset}

`[Ruleset <имя>]` — встроенный набор правил без политики; см. [Наборы правил](ruleset.md#ruleset).

## <span class="concord-new-title">IP Rewrite</span> {#ip-rewrite}

`[IP Rewrite]` содержит действия `reject` и `drop` для адресов или префиксов; см. [IP Rewrite](ip-rewrite.md#ip-rewrite).

## <span class="concord-new-title">Перезапись URL</span> {#url-rewrite}

Строки `[URL Rewrite]` перезаписывают URL, перенаправляют или отклоняют; см. [Перезапись URL](url-rewrite.md#url-rewrite).

## <span class="concord-new-title">Перезапись заголовков</span> {#header-rewrite}

Строки `[Header Rewrite]` перезаписывают заголовки запросов и ответов; см. [Перезапись заголовков](header-rewrite.md#header-rewrite).

## <span class="concord-new-title">Перезапись тела</span> {#body-rewrite}

Строки `[Body Rewrite]` перезаписывают тело запросов и ответов; см. [Перезапись тела](body-rewrite.md#body-rewrite).

## <span class="concord-new-title">Map Local</span> {#map-local}

Строки `[Map Local]` возвращают фиксированные данные при совпадении URL; см. [Map Local](map-local.md#map-local).

## <span class="concord-new-title">Расшифровка HTTPS</span> {#mitm}

- `hostname`
- `hostname-disabled`
- `h2`
- `skip-server-cert-verify`
- `client-source-address`

См. [Расшифровка HTTPS](mitm.md#mitm).

## <span class="concord-new-title">Скрипты</span> {#script}

- `http-request`
- `http-response`
- `cron`
- `event`
- `generic`
- `rule`
- `dns`

См. [Скрипты](script.md#script).
