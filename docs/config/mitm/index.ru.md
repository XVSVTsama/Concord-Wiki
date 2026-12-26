---
description: "MITM в Concord: перехват и расшифровка HTTPS, строки перезаписи, Map Local, скрипты и форматы модулей Surge/Loon/Stash/Quantumult X."
---

# MITM {#mitm}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

MITM позволяет Concord просматривать и изменять HTTP/HTTPS-трафик, проходящий через прокси, охватывая запросы и ответы.

## `hostname` {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

Для HTTPS-подключений, перечисленных в `hostname`, завершается TLS и они участвуют в последующих перезаписях.

## `http://api.example.com/` {#scope-http}

```text
http://api.example.com/
```

Открытый HTTP также читается и перезаписывается. Если устройство не доверяет CA или расшифровка TLS отключена, HTTPS-подключения передаются как есть, и обрабатываются только открытые запросы (см. [`decrypt-tls`](module-keys.md#decrypt-tls)).

## `https://other.example.com/` {#scope-other}

```text
https://other.example.com/
```

Подключения, не попавшие в список, не расшифровываются по TLS и сразу пересылаются.

**Перезапись заголовков запроса → перезапись URL и Map Local → подмена тела запроса → перезапись тела запроса → скрипты запроса**

**Перезапись заголовков ответа → перезапись тела ответа → скрипты ответа**

На одном этапе каждый следующий шаг продолжает работу с результатом, изменённым предыдущим шагом. О видах строк правил см. [Строки перезаписи](rewrite.md) и [Скрипты](script.md).

## enable {#enable}

Включает MITM. Логическое значение, по умолчанию `false`; перечисленные в этом разделе возможности загружаются и выполняются только при значении `true`.

В хосте Packet Tunnel для iOS ядро не выполняет MITM: раздел `mitm` профиля применяется как отключённый, а его скрипты не запускаются.

- [hostname](hostname.md)
- [modules](module-keys.md)
- [limits](limits.md)

## url-rewrite {#url-rewrite}

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

Список строк перезаписи, по умолчанию пуст; используется для замены URL запроса, возврата перенаправления или непосредственного формирования ответа об отклонении. Синтаксис полей см. в разделе [Строки перезаписи](url-rewrite.md#url-rewrite).

## header-rewrite {#header-rewrite}

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

Список строк перезаписи, по умолчанию пуст; используется для добавления, удаления или замены заголовков запроса и ответа. Синтаксис полей см. в разделе [Строки перезаписи](header-rewrite.md#header-rewrite).

## body-rewrite {#body-rewrite}

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

Список строк перезаписи, по умолчанию пуст; изменяет тела запросов и ответов с помощью замены по регулярным выражениям или выражений jq. Синтаксис полей см. в разделе [Строки перезаписи](body-rewrite.md#body-rewrite).

## map-local {#map-local}

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

Список строк перезаписи, по умолчанию пуст; совпавший запрос получает ответ непосредственно из локальных данных и не отправляется на вышестоящий сервер. Синтаксис полей см. в разделе [Строки перезаписи](map-local.md#map-local).

## request-body-mock {#request-body-mock}

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

Список строк перезаписи, по умолчанию пуст; заменяет тело запроса локальными данными, после чего отправляет запрос на вышестоящий сервер. Параметры те же, что у `map-local`, но без `status-code`. Синтаксис полей см. в разделе [Строки перезаписи](request-body-mock.md#request-body-mock).

## script {#script}

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

Список строк скриптов, по умолчанию пуст; каждая строка объявляет скрипт, выполняемый QuickJS. Синтаксис строк скриптов и интерфейс времени выполнения см. в разделе [Скрипты](script.md).
