# <span class="concord-new-title">Правила</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#rule}

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

Строки стоят перед собственными правилами конфигурации, модули по порядку модулей, строки по порядку строк, пропуск раздела оставляет собственные правила конфигурации без изменений; комментарии начинаются с `//`, `#` или `;`, нагрузка в двойных кавычках может содержать запятые, типы и опции без учёта регистра, пропущенная политика означает `DIRECT` (опция может идти сразу после нагрузки), а строка, начинающаяся с URL, также является правилом набора правил.

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT // комментарий
URL-REGEX,"^https://ads\.example\.com/a,b",REJECT
domain-suffix,example.com,Proxy,EXTENDED-MATCHING
IP-CIDR,10.0.0.0/8,no-resolve
https://cdn.test/rules.list,REJECT
```

Нагрузка порта может быть отдельным портом, диапазоном (`80-90`), несколькими значениями (`80/443`) или сравнением (`>=8000`, `>8000`, `<=8000`, `<8000`, где `=>` и `=<` означают `>=` и `<=`); имена встроенных политик без учёта регистра, другие имена соответствуют `module-policy` и исходящим конфигурации буквально, а итоговое исходящее — исходящее конфигурации, сопоставленное в `module-policy`, или исходящее с тем же именем при отсутствии сопоставления.

## <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com,DIRECT
```

Прямое соединение.

## <span class="concord-new-title">REJECT</span> {#reject}

```text
DOMAIN-SUFFIX,example.com,REJECT
```

Отклонить.

## <span class="concord-new-title">REJECT-NO-DROP</span> {#reject-no-drop}

```text
DOMAIN-SUFFIX,example.com,REJECT-NO-DROP
```

Отклонить.

## <span class="concord-new-title">REJECT-DROP</span> {#reject-drop}

```text
DOMAIN-SUFFIX,example.com,REJECT-DROP
```

Отклонить, молча отбрасывая.

## <span class="concord-new-title">REJECT-TINYGIF</span> {#reject-tinygif}

```text
DOMAIN-SUFFIX,example.com,REJECT-TINYGIF
```

Отклонить; на HTTP-запрос MITM отвечает крошечный GIF.

## <span class="concord-new-title">REJECT-IMG</span> {#reject-img}

```text
DOMAIN-SUFFIX,example.com,REJECT-IMG
```

Отклонить; на HTTP-запрос MITM отвечает крошечный GIF.

## <span class="concord-new-title">REJECT-DICT</span> {#reject-dict}

```text
DOMAIN-SUFFIX,example.com,REJECT-DICT
```

Отклонить; на HTTP-запрос MITM отвечает `{}`.

## <span class="concord-new-title">REJECT-ARRAY</span> {#reject-array}

```text
DOMAIN-SUFFIX,example.com,REJECT-ARRAY
```

Отклонить; на HTTP-запрос MITM отвечает `[]`.

## <span class="concord-new-title">REJECT-200</span> {#reject-200}

```text
DOMAIN-SUFFIX,example.com,REJECT-200
```

Отклонить; на HTTP-запрос MITM отвечает пустой ответ 200.

## <span class="concord-new-title">REJECT-VIDEO</span> {#reject-video}

```text
DOMAIN-SUFFIX,example.com,REJECT-VIDEO
```

Отклонить; на HTTP-запрос MITM отвечает пустой ответ 200.

## <span class="concord-new-title">DOMAIN</span> {#domain}

```text
DOMAIN,api.example.com,Proxy
```

Нагрузка — полный домен, совпадает сам этот домен.

## <span class="concord-new-title">DOMAIN-SUFFIX</span> {#domain-suffix}

```text
DOMAIN-SUFFIX,example.com,Proxy
```

Нагрузка — суффикс домена, совпадают этот домен и его поддомены.

## <span class="concord-new-title">DOMAIN-KEYWORD</span> {#domain-keyword}

```text
DOMAIN-KEYWORD,example,Proxy
```

Нагрузка — ключевое слово, совпадение, когда домен содержит эту подстроку.

## <span class="concord-new-title">DOMAIN-WILDCARD</span> {#domain-wildcard}

```text
DOMAIN-WILDCARD,*.example.com,Proxy
```

Нагрузка — шаблон с подстановочным `*`, домены совпадают по шаблону.

## <span class="concord-new-title">DOMAIN-REGEX</span> {#domain-regex}

```text
DOMAIN-REGEX,^api\d+\.example\.com$,Proxy
```

Нагрузка — регулярное выражение, совпадение, когда домен ему соответствует.

## <span class="concord-new-title">IP-CIDR</span> {#ip-cidr}

```text
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
```

Нагрузка — адрес назначения или CIDR (длина префикса необязательна, отдельный адрес считается хост-маршрутом), `no-resolve` применима к этому типу.

## <span class="concord-new-title">IP-CIDR6</span> {#ip-cidr6}

```text
IP-CIDR6,fd7a::/16,DIRECT,no-resolve
```

Нагрузка — IPv6-адрес назначения или CIDR (длина префикса необязательна, отдельный адрес считается хост-маршрутом), `no-resolve` применима к этому типу.

## <span class="concord-new-title">SRC-IP</span> {#src-ip}

```text
SRC-IP,192.168.1.10,DIRECT
```

Нагрузка — адрес источника или CIDR (длина префикса необязательна, отдельный адрес считается хост-маршрутом), тип итогового правила — `SRC-IP-CIDR`.

## <span class="concord-new-title">SRC-IP-CIDR</span> {#src-ip-cidr}

```text
SRC-IP-CIDR,192.168.1.0/24,DIRECT
```

Нагрузка — адрес источника или CIDR (длина префикса необязательна, отдельный адрес считается хост-маршрутом), тип итогового правила — `SRC-IP-CIDR`, как у `SRC-IP`.

## <span class="concord-new-title">DEST-PORT</span> {#dest-port}

```text
DEST-PORT,>=8000,Proxy
```

Нагрузка — порт назначения, тип итогового правила — `DST-PORT`.

## <span class="concord-new-title">DST-PORT</span> {#dst-port}

```text
DST-PORT,443,Proxy
```

Нагрузка — порт назначения, тип итогового правила — `DST-PORT`, как у `DEST-PORT`.

## <span class="concord-new-title">SRC-PORT</span> {#src-port}

```text
SRC-PORT,1024-65535,DIRECT
```

Нагрузка — порт источника.

## <span class="concord-new-title">IN-PORT</span> {#in-port}

```text
IN-PORT,7890,DIRECT
```

Нагрузка — входящий порт.

## <span class="concord-new-title">PROCESS-NAME</span> {#process-name}

```text
PROCESS-NAME,example-app,DIRECT
```

Нагрузка — имя процесса, совпадение по имени процесса.

## <span class="concord-new-title">PROCESS-PATH</span> {#process-path}

```text
PROCESS-PATH,/usr/bin/example-app,DIRECT
```

Нагрузка — путь процесса, совпадение по пути процесса.

## <span class="concord-new-title">GEOIP</span> {#geoip}

```text
GEOIP,CN,DIRECT,no-resolve
```

Нагрузка — код страны, совпадение по результату GeoIP для адреса назначения, `no-resolve` применима к этому типу.

## <span class="concord-new-title">IP-ASN</span> {#ip-asn}

```text
IP-ASN,13335,DIRECT,no-resolve
```

Нагрузка — номер ASN, совпадение по ASN адреса назначения, `no-resolve` применима к этому типу.

## <span class="concord-new-title">GEOSITE</span> {#geosite}

```text
GEOSITE,cn,DIRECT
```

Нагрузка — имя geosite, домены совпадают по этому набору geosite.

## <span class="concord-new-title">NETWORK</span> {#network}

```text
NETWORK,UDP,DIRECT
NETWORK,TCP,DIRECT
```

Нагрузка — `TCP` или `UDP`, совпадение по сетевому типу соединения.

## <span class="concord-new-title">PROTOCOL</span> {#protocol}

```text
PROTOCOL,UDP,DIRECT
PROTOCOL,TCP,DIRECT
AND,((PROTOCOL,QUIC),(DEST-PORT,443)),Proxy
```

Нагрузка — `TCP` или `UDP`, совпадение по сетевому типу соединения, тип итогового правила — `NETWORK`, а внутри логического правила `PROTOCOL,QUIC` совпадает с тем же трафиком, что и `PROTOCOL,UDP`.

## <span class="concord-new-title">URL-REGEX</span> {#url-regex}

```text
URL-REGEX,^https://ads\.example\.com/,REJECT
```

Нагрузка — регулярное выражение URL, совпадение по URL запроса, может содержать запятые.

## <span class="concord-new-title">USER-AGENT</span> {#user-agent}

```text
USER-AGENT,ExampleApp*,REJECT
```

Нагрузка — шаблон User-Agent, совпадение по User-Agent запроса, может содержать запятые.

## <span class="concord-new-title">SCRIPT</span> {#script}

```text
SCRIPT,pick,Proxy,requires-resolve
```

Нагрузка — имя скрипта `rule`, отвечающего, совпадает ли правило (см. [Скрипты](script.md#rule)), `requires-resolve` применима к этому типу.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```text
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,LAN,DIRECT
RULE-SET,SYSTEM,DIRECT
RULE-SET,Mine,REJECT
RULE-SET,rules.list,REJECT
```

Нагрузка — источник набора правил (URL — удалённый набор правил, `LAN` и `SYSTEM` — встроенные наборы, `Mine` — встроенный набор, объявленный `[Ruleset Mine]`, относительный путь — файл из `attachments`), строка совпадает, когда совпадает правило набора; `no-resolve` и для URL-источников `update-interval=<секунды>` применимы к этому типу, итоговое правило — провайдер правил конфигурации плюс одно правило `RULE-SET`.

## <span class="concord-new-title">DOMAIN-SET</span> {#domain-set}

```text
DOMAIN-SET,https://cdn.test/domains.list,REJECT
```

Нагрузка — источник набора доменов, пишется как в `RULE-SET`, файл содержит по одному домену в строке; `no-resolve` и для URL-источников `update-interval=<секунды>` применимы к этому типу, итоговое правило — провайдер правил конфигурации с поведением доменов плюс одно правило `RULE-SET`.

## <span class="concord-new-title">AND</span> {#and}

```text
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
```

Нагрузка — группа подправил, строка совпадает, когда совпадают все подправила, типы подправил — типы этой страницы, политики у них нет.

## <span class="concord-new-title">OR</span> {#or}

```text
OR,((DOMAIN-SUFFIX,example.com),(DOMAIN-SUFFIX,example.net)),Proxy
```

Нагрузка — группа подправил, строка совпадает, когда совпадает любое подправило, типы подправил — типы этой страницы, политики у них нет.

## <span class="concord-new-title">NOT</span> {#not}

```text
NOT,((DOMAIN-SUFFIX,example.com)),Proxy
```

Нагрузка — одно подправило, строка совпадает, когда это подправило не совпадает, типы подправил — типы этой страницы, политики у них нет.

## <span class="concord-new-title">no-resolve</span> {#no-resolve}

```text
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
GEOIP,CN,DIRECT,no-resolve
```

Применима к `IP-CIDR`, `IP-CIDR6`, `GEOIP`, `IP-ASN` и правилам наборов правил; с этой опцией проверка совпадения строки не запускает разрешение DNS, без неё может запускать.

## <span class="concord-new-title">extended-matching</span> {#extended-matching}

```text
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

С этой опцией домен сопоставляется и с SNI, и с заголовком Host, без неё — обычным сопоставлением доменов.

## <span class="concord-new-title">requires-resolve</span> {#requires-resolve}

```text
SCRIPT,pick,Proxy,requires-resolve
```

Применима к правилам [`SCRIPT`](#script); с этой опцией скрипт может читать разрешённый адрес, без неё не может.

## <span class="concord-new-title">update-interval</span> {#update-interval}

```text
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=-1
```

Применима к [`RULE-SET`](#rule-set) и [`DOMAIN-SET`](#domain-set) с URL-источником, значение — интервал обновления в секундах, отрицательное значение означает отсутствие обновлений, пропуск — значение хоста по умолчанию.
