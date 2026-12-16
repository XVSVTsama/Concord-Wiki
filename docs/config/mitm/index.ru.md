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

## <span class="concord-new-field">Область расшифровки</span> {#scope}

### <span class="concord-new-field">HTTPS в hostname</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

HTTPS-хосты, записанные в `hostname`, расшифровываются.

### <span class="concord-new-field">Открытый HTTP</span> {#scope-http}

```text
http://api.example.com/
```

Открытый HTTP тоже обрабатывается. Когда CA не доверяют, HTTPS перенаправляется как есть, а обрабатывается только открытый HTTP (см. [`decrypt-tls`](#decrypt-tls)).

### <span class="concord-new-field">Остальные подключения</span> {#scope-other}

```text
https://other.example.com/
```

Остальные подключения перенаправляются как есть, без расшифровки.

## <span class="concord-new-field">Порядок обработки</span> {#处理顺序}

**перезапись заголовков запроса → перезапись URL и Map Local → подмена тела запроса → перезапись тела запроса → скрипты запроса**; **перезапись заголовков ответа → перезапись тела ответа → скрипты ответа** Поэтому последующие этапы видят то, что уже изменили предыдущие. Виды строк см. в разделах [Строки перезаписи](rewrite.md) и [Скрипты](script.md).

## enable {#enable}

Переключатель включения MITM. Логическое значение, допустимы `true/false`, по умолчанию `false`.

## <span class="concord-new-field">hostname</span> {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

Список хостов для расшифровки, по умолчанию пуст. HTTPS-хосты, не записанные сюда, не расшифровываются.

### <span class="concord-new-field">Синтаксис hostname</span> {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

Записи, различающиеся только регистром, эквивалентны. Записи-токены не несут порта.

#### <span class="concord-new-field">-</span> {#hostname-exclude}

```yaml
- "-ads.example.com"
```

Исключение.

#### <span class="concord-new-field">:8443</span> {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

Ограничивает запись этим портом.

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` означает серверы, к которым подключаются напрямую по IP-адресу, без имени SNI.

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` означает серверы, к которым подключаются напрямую по IPv4-адресу, без имени SNI.

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` означает серверы, к которым подключаются напрямую по IPv6-адресу, без имени SNI.

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` означает имя без точки.

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

Завершающая `.` эквивалентна её отсутствию.

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

Не ограничивает порт.

## <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

Список, по умолчанию пуст.

### <span class="concord-new-field">Записи, одинаковые с hostname</span> {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

Записи, одинаковые с записью в `hostname`, больше не действуют. Одинаковость включает маркер исключения `-` и порт.

### <span class="concord-new-field">Записи с другой записью</span> {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

Записи `hostname`, записанные иначе и лишь покрываемые записью здесь, продолжают действовать.

## skip-server-cert-verify {#skip-server-cert-verify}

```yaml
skip-server-cert-verify: true
```

Логическое значение, допустимы `true/false`, по умолчанию `false`. Когда включено, сертификаты вышестоящих серверов не проверяются.

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

Список, по умолчанию пуст. Когда `skip-server-cert-verify` выключен, здесь отдельно перечисляются хосты, освобождённые от проверки.

## <span class="concord-new-field">client-source-address</span> {#client-source-address}

Список, по умолчанию пуст.

### <span class="concord-new-field">Пустой список</span> {#client-source-address-empty}

```yaml
client-source-address: []
```

Пустой список означает всех клиентов.

### <span class="concord-new-field">Адреса источника и CIDR</span> {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

После заполнения расшифровка выполняется только для клиентов с этих адресов источника или CIDR.

### <span class="concord-new-field">Источник в TUN</span> {#client-source-address-tun}

В TUN источником локальных приложений является адрес TUN. Если перечислены только другие клиенты, локальный трафик не расшифровывается.

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

```yaml
auto-quic-block: true
```

Логическое значение, по умолчанию `true`.

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

Когда TLS можно расшифровать и источник удовлетворяет `client-source-address`, все новые потоки UDP к хостам и портам, совпавшим с `hostname`, отбрасываются. Независимо от того, является ли полезная нагрузка QUIC, клиенты затем используют расшифровываемый TCP/TLS.

### <span class="concord-new-field">Записи hostname без порта</span> {#auto-quic-block-no-port}

Записи `hostname` без порта покрывают только порты 80 и 443.

## <span class="concord-new-field">h2</span> {#h2}

```yaml
h2: true
```

Логическое значение, допустимы `true/false`, по умолчанию `false`. Когда включено, клиентам предлагается HTTP/2; серверам он предлагается всегда.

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

## <span class="concord-new-field">modules</span> {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

Список, по умолчанию пуст. Объявление модулей, параметры и сопоставление политик см. в [обзоре модулей](modules/index.md). Surge, Loon, Quantumult X, Stash

## <span class="concord-new-field">module-policy</span> {#module-policy}

```yaml
module-policy:
  Proxy: ИмяГруппыУзлов
```

Словарь, по умолчанию пуст. Сопоставляет имена политик, записанные в модулях, именам исходящих подключений в конфигурации.

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

```yaml
decrypt-tls: true
```

Логическое значение, по умолчанию не задано. Когда выключено, HTTPS перенаправляется как есть, а обрабатывается только открытый HTTP. Хост-приложение записывает это поле по состоянию доверия к CA.

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

Строка, по умолчанию пуста. Записывает отпечаток CA, проверенного хостом; TLS расшифровывается только этим CA. Это поле записывает хост-приложение.

## <span class="concord-new-field">module-language</span> {#module-language}

```yaml
module-language: zh-Hans
```

Строка, по умолчанию пуста. Требования модулей оцениваются на этом языке, например `zh-Hans`.

## <span class="concord-new-field">Пример</span> {#example}

Примеры полей — выше.

## <span class="concord-new-field">limits</span> {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

Сопоставление, по умолчанию пусто; его поля — пределы ресурсов MITM. Значения по умолчанию одинаковы на всех платформах.

### <span class="concord-new-field">Положительные значения</span> {#limits-positive}

Положительные поля перекрывают значения по умолчанию.

### <span class="concord-new-field">Ноль или отрицательные значения</span> {#limits-non-positive}

Ноль или отрицательные значения сохраняют значения по умолчанию.

### <span class="concord-new-field">Фиксированные пределы скриптов</span> {#limits-script-fixed}

#### <span class="concord-new-field">$persistentStore</span> {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

Общий предел 8 MiB. Предел одного значения 4 MiB.

#### <span class="concord-new-field">console.log</span> {#limits-console-log}

```javascript
console.log(message)
```

Для ручных запусков сохраняется не более 200 строк.

#### <span class="concord-new-field">$httpClient</span> {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

Следует не более чем за 20 перенаправлениями. `timeout` по умолчанию 5 секунд; ниже 300 — в секундах, при 300 и выше — в миллисекундах.

### <span class="concord-new-field">script-concurrency</span> {#script-concurrency}

```yaml
script-concurrency: 4
```

Верхний предел одновременно выполняющихся скриптов, суммарно для HTTP-скриптов, скриптов задач и хуков. По умолчанию `4`.

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

```yaml
max-body-size: 10485760
```

Предел обработки тела (байты). По умолчанию `10 MiB`.

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

```yaml
body-buffer: 83886080
```

Суммарный предел буферизации тел запроса и ответа. По умолчанию `80 MiB`.

#### <span class="concord-new-field">body-buffer не задан</span> {#body-buffer-unset}

Предел равен `2 × script-concurrency × max-body-size`. Он также не меньше `max-body-size`.

### <span class="concord-new-field">script-memory</span> {#script-memory}

```yaml
script-memory: 503316480
```

Общий предел памяти скриптов. По умолчанию `480 MiB`.

#### <span class="concord-new-field">На один параллельный скрипт</span> {#script-memory-per-script}

Предел каждого параллельного скрипта равен общему, делённому на `script-concurrency`.

#### <span class="concord-new-field">script-memory не задан</span> {#script-memory-unset}

Предел равен `12 × script-concurrency × max-body-size`.

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

```yaml
capture-entries: 2000
```

Верхний предел сохраняемых записей захвата HTTP. По умолчанию `2000`.

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

```yaml
capture-bytes: 67108864
```

Верхний предел байтов захваченных тел. По умолчанию `64 MiB`.

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

```yaml
certificate-cache: 1024
```

Верхний предел количества кэшированных листовых сертификатов. По умолчанию `1024`.

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

```yaml
max-sessions: 0
```

Верхний предел параллельных расшифрованных сессий TLS. По умолчанию `0` (без ограничений).
