---
description: "MITM в Concord: перехват и расшифровка HTTPS, строки перезаписи, Map Local, скрипты и форматы модулей Surge/Loon/Stash/Quantumult X."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#mitm}

MITM просматривает и изменяет HTTP-запросы и ответы. HTTPS-хосты,
записанные в `hostname`, расшифровываются, открытый HTTP тоже
обрабатывается; остальные подключения перенаправляются как есть, без
расшифровки.

Пример раздела `mitm`:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

Когда CA доверяют, в примере расшифровывается только `api.example.com`.
Когда CA не доверяют, HTTPS перенаправляется как есть, а обрабатывается
только открытый HTTP (см. [`decrypt-tls`](#decrypt-tls)).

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

`<ip-address>`, `<ipv4-address>` и `<ipv6-address>` означают серверы, к которым подключаются напрямую по IP-адресу, без имени SNI; перечисленные выше записи-токены не несут порта и также могут исключаться через `-`;

```yaml
- "<ip-address>"
- "-<ip-address>"
```

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

`<ip-address>`, `<ipv4-address>` и `<ipv6-address>` означают серверы, к которым подключаются напрямую по IP-адресу, без имени SNI; перечисленные выше записи-токены не несут порта и также могут исключаться через `-`;

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

`<ip-address>`, `<ipv4-address>` и `<ipv6-address>` означают серверы, к которым подключаются напрямую по IP-адресу, без имени SNI; перечисленные выше записи-токены не несут порта и также могут исключаться через `-`;

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

`<simple-hostname>` означает имя без точек; перечисленные выше записи-токены не несут порта и также могут исключаться через `-`;

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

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

Список, по умолчанию пуст. Записи, полностью совпадающие с записью в
`hostname`, включая маркер исключения и порт, перестают действовать;
записи `hostname`, отличающиеся по написанию и лишь покрываемые записью
отсюда, продолжают действовать.

```yaml
hostname-disabled:
  - "*.example.com"
```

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

Список, по умолчанию пуст, что означает всех клиентов. Если заполнить, расшифровка
выполняется только для клиентов с этих адресов источника или CIDR; каждая запись
также может содержать несколько адресов или CIDR через запятую, а префикс `-`
означает исключение.

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

Под TUN источником локальных приложений является адрес TUN. Когда перечислены
только другие клиенты, локальный трафик расшифровываться не будет.

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

Логическое значение, по умолчанию `true`. Когда TLS можно расшифровать и источник
удовлетворяет `client-source-address`, все новые UDP-потоки к хостам и портам,
совпадающим с `hostname`, отбрасываются, независимо от того, является ли
нагрузка QUIC; клиенты затем используют расшифровываемый TCP/TLS. Записи `hostname`
без порта покрывают только порты 80 и 443.

```yaml
auto-quic-block: true
```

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

Список, по умолчанию пуст: модули для включения. Объявление модулей,
параметры и сопоставление политик см. в разделе
[Обзор модулей](modules/index.md); поддерживаются форматы Surge, Loon,
Quantumult X и Stash.

```yaml
modules:
  - name: example
    path: example.sgmodule
```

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

Пример с полями `enable`, `hostname`, `skip-server-cert-verify`, `h2`,
`url-rewrite`, `header-rewrite`, `body-rewrite`, `map-local` и `script`:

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

Словарь, по умолчанию пуст; его поля — лимиты ресурсов MITM.
Положительные поля в нём перекрывают значения по умолчанию; ноль или отрицательные
значения сохраняют значения по умолчанию. Значения по умолчанию одинаковы на всех платформах.

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

У скриптов также есть следующие фиксированные пределы: `$persistentStore` в сумме 8 MiB,
одно значение — не более 4 MiB; `console.log` сохраняет для ручных запусков не более
200 строк; `$httpClient` следует не более чем за 20 перенаправлениями, а `timeout`
по умолчанию равен 5 секундам, ниже 300 считается в секундах, при 300 и выше — в миллисекундах.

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

Суммарный предел буфера тел запроса и ответа. По умолчанию `80 MiB`.Если `body-buffer` не записан, его предел равен `2 × script-concurrency × max-body-size` и не меньше `max-body-size`.

```yaml
body-buffer: 83886080
```

### <span class="concord-new-field">script-memory</span> {#script-memory}

Верхний предел суммарной памяти скриптов; предел на каждый параллельный скрипт — это значение, делённое на `script-concurrency`. По умолчанию `480 MiB`.Если `script-memory` не записан, его предел равен `12 × script-concurrency × max-body-size`.

```yaml
script-memory: 503316480
```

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

