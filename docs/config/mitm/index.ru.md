---
description: "MITM в Concord: перехват и расшифровка HTTPS, строки перезаписи, Map Local, скрипты и форматы модулей Surge/Loon/Stash/Quantumult X."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

MITM просматривает и изменяет HTTP-запросы и ответы.

## <span class="concord-new-field">`hostname`</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

HTTPS-хосты, записанные в `hostname`, расшифровываются.

## <span class="concord-new-field">`http://api.example.com/`</span> {#scope-http}

```text
http://api.example.com/
```

Открытый HTTP тоже обрабатывается. Когда CA не доверяют, HTTPS перенаправляется как есть, а обрабатывается только открытый HTTP (см. [`decrypt-tls`](module-keys.md#decrypt-tls)).

## <span class="concord-new-field">`https://other.example.com/`</span> {#scope-other}

```text
https://other.example.com/
```

Остальные подключения перенаправляются как есть, без расшифровки.

**перезапись заголовков запроса → перезапись URL и Map Local → подмена тела запроса → перезапись тела запроса → скрипты запроса**

**перезапись заголовков ответа → перезапись тела ответа → скрипты ответа**

Последующие этапы видят то, что уже изменили предыдущие. Виды строк см. в разделах [Строки перезаписи](rewrite.md) и [Скрипты](script.md).

## enable {#enable}

Переключатель включения MITM. Логическое значение, допустимы `true/false`, по умолчанию `false`.

- [hostname / hostname-disabled / skip-server-cert-verify / skip-server-cert-verify-hostname / client-source-address / auto-quic-block / h2](hostname.md)
- [modules / module-policy / decrypt-tls / ca-fingerprint / module-language](module-keys.md)
- [limits](limits.md)

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

Список, по умолчанию пуст. Перезапись URL, перенаправление и отклонение запросов. Синтаксис см. в разделе [Строки перезаписи](url-rewrite.md#url-rewrite).

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

Список, по умолчанию пуст. Добавление, удаление и изменение заголовков запроса или ответа. Синтаксис см. в разделе [Строки перезаписи](header-rewrite.md#header-rewrite).

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

Список, по умолчанию пуст. Перезапись тела запроса или ответа регулярным выражением или jq. Синтаксис см. в разделе [Строки перезаписи](body-rewrite.md#body-rewrite).

## <span class="concord-new-field">map-local</span> {#map-local}

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

Список, по умолчанию пуст. Ответ на запрос напрямую локальными данными, без обращения наверх. Синтаксис см. в разделе [Строки перезаписи](map-local.md#map-local).

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

Список, по умолчанию пуст. Тело запроса заменяется локальными данными и затем отправляется наверх. Параметры те же, что у `map-local`, но без `status-code`. Синтаксис см. в разделе [Строки перезаписи](request-body-mock.md#request-body-mock).

## <span class="concord-new-field">script</span> {#script}

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

Список, по умолчанию пуст. Строки скриптов QuickJS. Синтаксис и API времени выполнения см. в разделе [Скрипты](script.md).

## <span class="concord-new-field">Пример</span> {#example}

Примеры полей — выше.
