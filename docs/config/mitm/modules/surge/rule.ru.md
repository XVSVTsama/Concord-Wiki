# <span class="concord-new-title">Правила, наборы правил и IP Rewrite</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#rule}

Каждая строка — `тип,полезная нагрузка,политика[,опции…]`.

Строки встают перед собственными правилами конфигурации, по порядку модулей и затем строк.

Пропуск этого раздела оставляет собственные правила конфигурации неизменными.

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

### <span class="concord-new-title">Комментарии</span>

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT // комментарий
DOMAIN-SUFFIX,ads.example.com,REJECT # комментарий
DOMAIN-SUFFIX,ads.example.com,REJECT ; комментарий
```

`//`, `#` или `;` после пробела в конце строки начинает комментарий.

### <span class="concord-new-title">Нагрузка в двойных кавычках</span>

```text
[Rule]
URL-REGEX,"^https://ads\.example\.com/a,b",REJECT
```

Нагрузка в двойных кавычках может содержать запятые.

### <span class="concord-new-title">Регистр типов и опций</span>

```text
[Rule]
domain-suffix,example.com,Proxy,EXTENDED-MATCHING
```

Типы и опции не зависят от регистра.

### <span class="concord-new-title">Нагрузки портов</span>

```text
[Rule]
DEST-PORT,443,Proxy
DEST-PORT,80-90,Proxy
DEST-PORT,80/443,Proxy
DEST-PORT,>=8000,Proxy
DEST-PORT,>8000,Proxy
DEST-PORT,<=8000,Proxy
DEST-PORT,<8000,Proxy
DEST-PORT,=>8000,Proxy
DEST-PORT,=<8000,Proxy
```

Нагрузки портов имеют формы выше.

`=>` и `=<` — синонимы `>=` и `<=`.

### <span class="concord-new-title">Позиция политики и опций</span>

```text
[Rule]
DOMAIN-SUFFIX,example.com
IP-CIDR,10.0.0.0/8,no-resolve
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

Политика следует за нагрузкой; пропущенная, она — `DIRECT`.

При пропущенной политике опции могут идти сразу после нагрузки.

Опции следуют за политикой.

### <span class="concord-new-title">Соответствие имён политик</span>

```text
[Rule]
DOMAIN-SUFFIX,example.com,direct
DOMAIN-SUFFIX,example.net,Proxy
```

Имена встроенных политик не зависят от регистра.

Другие имена соответствуют `module-policy` и исходящим соединениям конфигурации как написаны.

Итоговое исходящее соединение — исходящее соединение конфигурации, сопоставленное в `module-policy`, или исходящее соединение того же имени при отсутствии сопоставления.

### <span class="concord-new-title">URL в начале строки</span>

```text
[Rule]
https://cdn.test/rules.list,REJECT
```

Строка, начинающаяся с URL, также является правилом набора правил, с политикой после URL.

## <span class="concord-new-title">DIRECT</span> {#direct}

```text
[Rule]
DOMAIN-SUFFIX,example.com,DIRECT
```

Напрямую.

## <span class="concord-new-title">REJECT</span> {#reject}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT
```

Отклонение.

## <span class="concord-new-title">REJECT-NO-DROP</span> {#reject-no-drop}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-NO-DROP
```

Отклонение.

## <span class="concord-new-title">REJECT-DROP</span> {#reject-drop}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-DROP
```

Отклонение, молча отбрасывается.

## <span class="concord-new-title">REJECT-TINYGIF</span> {#reject-tinygif}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-TINYGIF
```

Отклонение; HTTP-запросам MITM отвечают крошечным GIF.

## <span class="concord-new-title">REJECT-IMG</span> {#reject-img}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-IMG
```

Отклонение; HTTP-запросам MITM отвечают крошечным GIF.

## <span class="concord-new-title">REJECT-DICT</span> {#reject-dict}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-DICT
```

Отклонение; HTTP-запросам MITM отвечают `{}`.

## <span class="concord-new-title">REJECT-ARRAY</span> {#reject-array}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-ARRAY
```

Отклонение; HTTP-запросам MITM отвечают `[]`.

## <span class="concord-new-title">REJECT-200</span> {#reject-200}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-200
```

Отклонение; HTTP-запросам MITM отвечают пустым ответом 200.

## <span class="concord-new-title">REJECT-VIDEO</span> {#reject-video}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-VIDEO
```

Отклонение; HTTP-запросам MITM отвечают пустым ответом 200.

## <span class="concord-new-title">DOMAIN</span> {#domain}

```text
[Rule]
DOMAIN,api.example.com,Proxy
```

Полезная нагрузка — полное доменное имя; совпадение — сам этот домен.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">DOMAIN-SUFFIX</span> {#domain-suffix}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy
```

Полезная нагрузка — суффикс домена; совпадают сам домен и его поддомены.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">DOMAIN-KEYWORD</span> {#domain-keyword}

```text
[Rule]
DOMAIN-KEYWORD,example,Proxy
```

Полезная нагрузка — ключевое слово; совпадение, когда домен содержит эту подстроку.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">DOMAIN-WILDCARD</span> {#domain-wildcard}

```text
[Rule]
DOMAIN-WILDCARD,*.example.com,Proxy
```

Полезная нагрузка — шаблон с подстановочным знаком `*`; домены совпадают по этому шаблону.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">DOMAIN-REGEX</span> {#domain-regex}

```text
[Rule]
DOMAIN-REGEX,^api\d+\.example\.com$,Proxy
```

Полезная нагрузка — регулярное выражение, сопоставляемое с доменом.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">IP-CIDR</span> {#ip-cidr}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
```

Полезная нагрузка — адрес назначения или CIDR; длину префикса можно опустить, отдельный адрес считается хостовым маршрутом.

К этому типу применим `no-resolve`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">IP-CIDR6</span> {#ip-cidr6}

```text
[Rule]
IP-CIDR6,fd7a::/16,DIRECT,no-resolve
```

Полезная нагрузка — IPv6-адрес назначения или CIDR; длину префикса можно опустить, отдельный адрес считается хостовым маршрутом.

К этому типу применим `no-resolve`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">SRC-IP</span> {#src-ip}

```text
[Rule]
SRC-IP,192.168.1.10,DIRECT
```

Полезная нагрузка — адрес источника или CIDR; длину префикса можно опустить, отдельный адрес считается хостовым маршрутом.

Тип итогового правила — `SRC-IP-CIDR`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">SRC-IP-CIDR</span> {#src-ip-cidr}

```text
[Rule]
SRC-IP-CIDR,192.168.1.0/24,DIRECT
```

Полезная нагрузка — адрес источника или CIDR; длину префикса можно опустить, отдельный адрес считается хостовым маршрутом.

Тип итогового правила — `SRC-IP-CIDR`, как и у `SRC-IP`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">DEST-PORT</span> {#dest-port}

```text
[Rule]
DEST-PORT,>=8000,Proxy
```

Полезная нагрузка — порт назначения: одно значение, диапазон, несколько значений или сравнение; см. начало страницы.

Тип итогового правила — `DST-PORT`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">DST-PORT</span> {#dst-port}

```text
[Rule]
DST-PORT,443,Proxy
```

Полезная нагрузка — порт назначения: одно значение, диапазон, несколько значений или сравнение; см. начало страницы.

Тип итогового правила — `DST-PORT`, как и у `DEST-PORT`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">SRC-PORT</span> {#src-port}

```text
[Rule]
SRC-PORT,1024-65535,DIRECT
```

Полезная нагрузка — порт источника: одно значение, диапазон, несколько значений или сравнение; см. начало страницы.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">IN-PORT</span> {#in-port}

```text
[Rule]
IN-PORT,7890,DIRECT
```

Полезная нагрузка — входящий порт: одно значение, диапазон, несколько значений или сравнение; см. начало страницы.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">PROCESS-NAME</span> {#process-name}

```text
[Rule]
PROCESS-NAME,example-app,DIRECT
```

Полезная нагрузка — имя процесса; совпадение по имени процесса.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">PROCESS-PATH</span> {#process-path}

```text
[Rule]
PROCESS-PATH,/usr/bin/example-app,DIRECT
```

Полезная нагрузка — путь процесса; совпадение по пути процесса.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">GEOIP</span> {#geoip}

```text
[Rule]
GEOIP,CN,DIRECT,no-resolve
```

Полезная нагрузка — код страны; совпадение по результату GeoIP для адреса назначения.

К этому типу применим `no-resolve`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">IP-ASN</span> {#ip-asn}

```text
[Rule]
IP-ASN,13335,DIRECT,no-resolve
```

Полезная нагрузка — номер ASN; совпадение по ASN, к которому относится адрес назначения.

К этому типу применим `no-resolve`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">GEOSITE</span> {#geosite}

```text
[Rule]
GEOSITE,cn,DIRECT
```

Полезная нагрузка — имя geosite; домены совпадают по этому набору geosite.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">NETWORK</span> {#network}

```text
[Rule]
NETWORK,UDP,DIRECT
NETWORK,TCP,DIRECT
```

Полезная нагрузка — `TCP` или `UDP`; совпадение по типу сети соединения.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">PROTOCOL</span> {#protocol}

```text
[Rule]
PROTOCOL,UDP,DIRECT
PROTOCOL,TCP,DIRECT
AND,((PROTOCOL,QUIC),(DEST-PORT,443)),Proxy
```

Полезная нагрузка — `TCP` или `UDP`; совпадение по типу сети соединения.

Тип итогового правила — `NETWORK`.

Внутри логического правила `PROTOCOL,QUIC` совпадает с тем же трафиком, что и `PROTOCOL,UDP`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">URL-REGEX</span> {#url-regex}

```text
[Rule]
URL-REGEX,^https://ads\.example\.com/,REJECT
```

Полезная нагрузка — регулярное выражение URL, сопоставляемое с URL запроса; нагрузка может содержать запятые.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">USER-AGENT</span> {#user-agent}

```text
[Rule]
USER-AGENT,ExampleApp*,REJECT
```

Полезная нагрузка — шаблон User-Agent, сопоставляемый с User-Agent запроса; нагрузка может содержать запятые.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">SCRIPT</span> {#script}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

Полезная нагрузка — имя скрипта `rule`, который отвечает, совпадает ли правило; см.

[Скрипты](script.md#rule).

К этому типу применим `requires-resolve`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
```

### <span class="concord-new-title">Формы нагрузки</span>

- URL: удалённый набор правил
- `LAN`, `SYSTEM`: встроенные наборы
- `Mine`: встроенный набор, объявленный `[Ruleset Mine]`
- Относительный путь: файл, заданный в `attachments`

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT
RULE-SET,LAN,DIRECT
RULE-SET,SYSTEM,DIRECT
RULE-SET,Mine,REJECT
RULE-SET,rules.list,REJECT
```

Полезная нагрузка указывает источник набора правил; строка совпадает, когда совпадает правило из набора.

К этому типу применимы `no-resolve` и, для URL-источников, `update-interval=<секунды>`.

Итоговая форма — провайдер правил конфигурации и одно правило `RULE-SET`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">DOMAIN-SET</span> {#domain-set}

```text
[Rule]
DOMAIN-SET,https://cdn.test/domains.list,REJECT
```

Полезная нагрузка указывает источник набора доменов в тех же формах, что и `RULE-SET`; в файле один домен на строку.

К этому типу применимы `no-resolve` и, для URL-источников, `update-interval=<секунды>`.

Итоговая форма — провайдер правил конфигурации с поведением domain и одно правило `RULE-SET`.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">AND</span> {#and}

```text
[Rule]
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
```

Полезная нагрузка — группа подправил в скобках, `((тип,нагрузка),(тип,нагрузка))`; строка совпадает, когда совпадают все подправила.

Типы подправил — типы с этой страницы; у подправил нет политики.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">OR</span> {#or}

```text
[Rule]
OR,((DOMAIN-SUFFIX,example.com),(DOMAIN-SUFFIX,example.net)),Proxy
```

Полезная нагрузка — группа подправил в скобках, `((тип,нагрузка),(тип,нагрузка))`; строка совпадает, когда совпадает любое подправило.

Типы подправил — типы с этой страницы; у подправил нет политики.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">NOT</span> {#not}

```text
[Rule]
NOT,((DOMAIN-SUFFIX,example.com)),Proxy
```

Полезная нагрузка — одно подправило в скобках, `((тип,нагрузка))`; строка совпадает, когда это подправило не совпадает.

Типы подправил — типы с этой страницы; у подправил нет политики.

Строка встаёт перед собственными правилами конфигурации, по порядку модулей и затем строк.

Без политики действует `DIRECT`, а опции могут идти сразу после нагрузки.

## <span class="concord-new-title">no-resolve</span> {#no-resolve}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
GEOIP,CN,DIRECT,no-resolve
```

Опция после политики; без политики может идти сразу после нагрузки.

### <span class="concord-new-title">Применимые типы</span>

- `IP-CIDR`
- `IP-CIDR6`
- `GEOIP`
- `IP-ASN`
- Правила наборов правил

### <span class="concord-new-title">С этой опцией</span>

С этой опцией проверка совпадения строки не запускает разрешение DNS.

### <span class="concord-new-title">Без неё</span>

Без неё проверка может запускать разрешение.

## <span class="concord-new-title">extended-matching</span> {#extended-matching}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

Опция после политики; без политики может идти сразу после нагрузки.

### <span class="concord-new-title">С этой опцией</span>

С этой опцией домен совпадает и с SNI, и с заголовком Host.

### <span class="concord-new-title">Без неё</span>

Без неё домен сопоставляется обычным образом.

## <span class="concord-new-title">requires-resolve</span> {#requires-resolve}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

Опция после политики; без политики может идти сразу после нагрузки.

### <span class="concord-new-title">Применимые типы</span>

Применима к правилам [`SCRIPT`](#script).

### <span class="concord-new-title">С этой опцией</span>

С этой опцией скрипт может читать разрешённый адрес.

### <span class="concord-new-title">Без неё</span>

Без неё скрипт этот разрешённый адрес не получает.

## <span class="concord-new-title">update-interval</span> {#update-interval}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=-1
```

Опция формы `update-interval=<секунды>` после политики.

### <span class="concord-new-title">Применимые типы</span>

Применима к [`RULE-SET`](#rule-set) и [`DOMAIN-SET`](#domain-set) с URL-источником.

### <span class="concord-new-title">Значение</span>

Значение — интервал обновления в секундах.

Отрицательное значение означает отсутствие обновлений.

Без опции интервал — значение хоста по умолчанию.

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

Каждая строка раздела — правило без политики, типов из `[Rule]`; строка может оканчиваться на `no-resolve`.

### <span class="concord-new-title">Форма ссылки</span>

```text
[Rule]
RULE-SET,Mine,REJECT
```

Форма ссылки — `RULE-SET,<имя>,<политика>`.

Политика определяет исходящий при совпадении правила из набора.

`no-resolve` у строк набора продолжает действовать.

### <span class="concord-new-title">Разделы с одним именем</span>

Когда разделы с одним именем есть в нескольких модулях, итоговый набор один и содержит строки всех модулей.

### <span class="concord-new-title">Пропуск</span>

Пропуск раздела означает отсутствие встроенного набора.

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

Каждая строка — `адрес[/префикс] = действие`; длину префикса можно опустить, отдельный адрес считается хостовым маршрутом.

### <span class="concord-new-title">Позиция</span>

Строки встают перед собственными правилами конфигурации, вместе со строками `[Rule]` как правила модуля.

### <span class="concord-new-title">Регистр действий</span>

Действия не зависят от регистра.

### <span class="concord-new-title">Пропуск</span>

Пропуск раздела означает отсутствие таких правил.

## <span class="concord-new-title">reject</span> {#ip-rewrite-reject}

```text
[IP Rewrite]
10.0.0.0/8 = reject
10.1.0.0/8 = REJECT
```

Отклонение, соответствует политике `REJECT`.

## <span class="concord-new-title">drop</span> {#ip-rewrite-drop}

```text
[IP Rewrite]
192.168.1.10 = drop
```

Молча отбрасывается, соответствует политике `REJECT-DROP`.
