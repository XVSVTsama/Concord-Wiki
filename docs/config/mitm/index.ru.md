---
description: "MITM в Concord: перехват и расшифровка HTTPS, строки перезаписи, Map Local, скрипты и форматы модулей Surge/Loon/Stash/Quantumult X."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

MITM просматривает и изменяет HTTP-запросы и ответы.

Пример раздела `mitm`:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

## <span class="concord-new-field">Область расшифровки</span> {#scope}

### <span class="concord-new-field">HTTPS в hostname</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

HTTPS-хосты, записанные в `hostname`, расшифровываются. Когда CA доверяют, в примере расшифровывается только `api.example.com`.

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

Когда запрос уходит от клиента, он по порядку проходит:

**перезапись заголовков запроса → перезапись URL и Map Local → подмена тела запроса → перезапись тела запроса → скрипты запроса**

Перед возвратом клиенту ответ по порядку проходит:

**перезапись заголовков ответа → перезапись тела ответа → скрипты ответа**

Поэтому последующие этапы видят то, что уже изменили предыдущие. Виды
строк см. в разделах [Строки перезаписи](rewrite.md) и [Скрипты](script.md).

## enable {#enable}

Переключатель включения MITM. Логическое значение, допустимы `true/false`, по умолчанию `false`.

## <span class="concord-new-field">hostname</span> {#hostname}

Список хостов для расшифровки, по умолчанию пуст. HTTPS-хосты, не записанные
сюда, не расшифровываются.

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

Пример выше расшифровывает поддомены `example.com`, но исключает `ads.example.com`.

### <span class="concord-new-field">Синтаксис hostname</span> {#hostname-语法}

Каждая запись может содержать несколько записей хостов через запятую. Записи
поддерживают шаблоны с подстановочными знаками (`*`, `?`); записи,
различающиеся только регистром, эквивалентны:

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

#### <span class="concord-new-field">-</span> {#hostname-exclude}

префикс `-` означает исключение, например `-ads.example.com`;

```yaml
- "-ads.example.com"
```

#### <span class="concord-new-field">:8443</span> {#hostname-port}

суффикс `:порт` ограничивает запись этим портом, например `api.example.com:8443`; IPv6-адреса записываются в квадратных скобках;

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

`<ip-address>` означает серверы, к которым подключаются напрямую по IP-адресу, без имени SNI.

```yaml
- "<ip-address>"
- "-<ip-address>"
```

Записи-токены не несут порта. Префикс `-` означает исключение.

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

`<ipv4-address>` означает серверы, к которым подключаются напрямую по IPv4-адресу, без имени SNI.

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

Записи-токены не несут порта. Префикс `-` означает исключение.

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

`<ipv6-address>` означает серверы, к которым подключаются напрямую по IPv6-адресу, без имени SNI.

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

Записи-токены не несут порта. Префикс `-` означает исключение.

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

`<simple-hostname>` означает имя без точки.

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

Записи-токены не несут порта. Префикс `-` означает исключение.

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

завершающая `.` эквивалентна её отсутствию: `api.example.com.` — то же, что `api.example.com`;

```yaml
- "api.example.com."
- "api.example.com"
```

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

голый IPv6-адрес (несколько `:`) не ограничивает порт; порт ограничивают квадратные скобки, например `[fd7a::1]:8443`.

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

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

Логическое значение, допустимы `true/false`, по умолчанию `false`. Когда включено,
сертификаты вышестоящих серверов не проверяются.

```yaml
skip-server-cert-verify: true
```

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

Список, по умолчанию пуст. Когда `skip-server-cert-verify` выключен, здесь
отдельно перечисляются хосты, освобождённые от проверки. Синтаксис тот же,
что у [`hostname`](#hostname).

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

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

После заполнения расшифровка выполняется только для клиентов с этих адресов источника или CIDR. Каждый элемент также может содержать несколько адресов или CIDR через запятую, а префикс `-` означает исключение.

### <span class="concord-new-field">Источник в TUN</span> {#client-source-address-tun}

В TUN источником локальных приложений является адрес TUN. Если перечислены только другие клиенты, локальный трафик не расшифровывается.

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

Логическое значение, по умолчанию `true`.

```yaml
auto-quic-block: true
```

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

Когда TLS можно расшифровать и источник удовлетворяет `client-source-address`, все новые потоки UDP к хостам и портам, совпавшим с `hostname`, отбрасываются. Независимо от того, является ли полезная нагрузка QUIC, клиенты затем используют расшифровываемый TCP/TLS.

### <span class="concord-new-field">Записи hostname без порта</span> {#auto-quic-block-no-port}

```yaml
hostname:
  - "api.example.com"
```

Записи `hostname` без порта покрывают только порты 80 и 443.

## <span class="concord-new-field">h2</span> {#h2}

Логическое значение, допустимы `true/false`, по умолчанию `false`. Когда включено,
клиентам предлагается HTTP/2; серверам он предлагается всегда.

```yaml
h2: true
```

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

Список, по умолчанию пуст; каждая запись — одна строка правила. Перезапись
URL, перенаправление и отклонение запросов. Синтаксис см. в разделе
[Строки перезаписи](rewrite.md#url-rewrite).

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

Список, по умолчанию пуст; каждая запись — одна строка правила. Добавление,
удаление и изменение заголовков запроса или ответа. Синтаксис см. в разделе
[Строки перезаписи](rewrite.md#header-rewrite).

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

Список, по умолчанию пуст; каждая запись — одна строка правила. Перезапись
тела запроса или ответа регулярным выражением или jq. Синтаксис см. в
разделе [Строки перезаписи](rewrite.md#body-rewrite).

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

## <span class="concord-new-field">map-local</span> {#map-local}

Список, по умолчанию пуст; каждая запись — одна строка правила. Ответ на
запрос напрямую локальными данными, без обращения наверх. Синтаксис см. в
разделе [Строки перезаписи](rewrite.md#map-local).

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

Список, по умолчанию пуст; каждая запись — одна строка правила. Тело запроса
заменяется локальными данными и затем отправляется наверх. Параметры те же,
что у `map-local`, но без `status-code`. Синтаксис см. в разделе
[Строки перезаписи](rewrite.md#request-body-mock).

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

## <span class="concord-new-field">script</span> {#script}

Список, по умолчанию пуст; каждая запись — одна строка правила. Строки
скриптов QuickJS. Синтаксис и API времени выполнения см. в разделе
[Скрипты](script.md).

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

## <span class="concord-new-field">modules</span> {#modules}

Список, по умолчанию пуст: модули, которые нужно включить.

```yaml
modules:
  - name: example
    path: example.sgmodule
```

Объявление модулей, параметры и сопоставление политик см. в [обзоре модулей](modules/index.md).

- Surge
- Loon
- Quantumult X
- Stash

Поддерживаются четыре формата модулей выше.

## <span class="concord-new-field">module-policy</span> {#module-policy}

Словарь, по умолчанию пуст. Сопоставляет имена политик, записанные в модулях,
именам исходящих подключений в конфигурации. Пример см. в разделе
[Обзор модулей](modules/index.md).

```yaml
module-policy:
  Proxy: ИмяГруппыУзлов
```

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

Логическое значение, по умолчанию не задано. Когда выключено, HTTPS
перенаправляется как есть, а обрабатывается только открытый HTTP.
Хост-приложение записывает это поле по состоянию доверия к CA.

```yaml
decrypt-tls: true
```

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

Строка, по умолчанию пуста. Записывает отпечаток CA, проверенного хостом; TLS
расшифровывается только этим CA. Это поле записывает хост-приложение.

```yaml
ca-fingerprint: "<fingerprint>"
```

## <span class="concord-new-field">module-language</span> {#module-language}

Строка, по умолчанию пуста. Требования модулей оцениваются на этом языке, например `zh-Hans`.

```yaml
module-language: zh-Hans
```

## <span class="concord-new-field">Пример</span> {#example}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "*.example.com"
    - "-ads.example.com"
  skip-server-cert-verify: false
  h2: false
  url-rewrite:
    - '^https://ads\.example\.com/ _ reject'
  header-rewrite:
    - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
  body-rewrite:
    - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
  map-local:
    - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

## <span class="concord-new-field">limits</span> {#limits}

Сопоставление, по умолчанию пусто; его поля — пределы ресурсов MITM. Значения по умолчанию одинаковы на всех платформах.

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

### <span class="concord-new-field">Положительные значения</span> {#limits-positive}

```yaml
script-concurrency: 4
```

Положительные поля перекрывают значения по умолчанию.

### <span class="concord-new-field">Ноль или отрицательные значения</span> {#limits-non-positive}

```yaml
max-sessions: 0
```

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

Верхний предел одновременно выполняющихся скриптов, суммарно для HTTP-скриптов, скриптов задач и хуков. По умолчанию `4`.

```yaml
script-concurrency: 4
```

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

Предел обработки тела (байты). По умолчанию `10 MiB`.

```yaml
max-body-size: 10485760
```

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

Суммарный предел буферизации тел запроса и ответа. По умолчанию `80 MiB`.

```yaml
body-buffer: 83886080
```

#### <span class="concord-new-field">body-buffer не задан</span> {#body-buffer-unset}

Предел равен `2 × script-concurrency × max-body-size`. Он также не меньше `max-body-size`.

### <span class="concord-new-field">script-memory</span> {#script-memory}

Общий предел памяти скриптов. По умолчанию `480 MiB`.

```yaml
script-memory: 503316480
```

#### <span class="concord-new-field">На один параллельный скрипт</span> {#script-memory-per-script}

Предел каждого параллельного скрипта равен общему, делённому на `script-concurrency`.

#### <span class="concord-new-field">script-memory не задан</span> {#script-memory-unset}

Предел равен `12 × script-concurrency × max-body-size`.

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

Верхний предел сохраняемых записей захвата HTTP. По умолчанию `2000`.

```yaml
capture-entries: 2000
```

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

Верхний предел байтов захваченных тел. По умолчанию `64 MiB`.

```yaml
capture-bytes: 67108864
```

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

Верхний предел количества кэшированных листовых сертификатов. По умолчанию `1024`.

```yaml
certificate-cache: 1024
```

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

Верхний предел параллельных расшифрованных сессий TLS. По умолчанию `0` (без ограничений).

```yaml
max-sessions: 0
```

