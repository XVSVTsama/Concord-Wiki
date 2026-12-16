# <span class="concord-new-title">Правила фильтрации</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#filter}

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### <span class="concord-new-title">Полная форма</span> {#full-form}

```text
<тип>,<нагрузка>,<политика>[,параметры…]
```

Пробелы вокруг каждой части не учитываются.

### <span class="concord-new-title">Тип и политика</span> {#type-and-policy}

Типы не зависят от регистра и не имеют умолчания; политика обязательна, без политики по умолчанию.

### <span class="concord-new-title">Порядок оценки</span> {#judging-order}

```text
host-suffix, ads.example.com, reject
host-suffix, example.com, direct
```

Правила модуля идут перед правилами профиля, сохраняя порядок фрагмента; соединение оценивается по порядку, и первое совпавшее правило определяет политику.

### <span class="concord-new-title">Часть политики</span> {#policy-part}

Значения части политики — в разделах политик ниже; любое другое имя сопоставляется как записано, через `module-policy`, с именем исходящего в профиле.

### <span class="concord-new-title">Часть параметров</span> {#options-part}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
host-suffix, example.com, proxy, extended-matching
```

## <span class="concord-new-title">`host`</span> {#host}

```text
host, www.example.com, proxy
```

### <span class="concord-new-title">Нагрузка</span> {#host-payload}

### <span class="concord-new-title">Если опущено</span> {#host-omitted}

### <span class="concord-new-title">Совпадение `DOMAIN`</span> {#host-matching}

Совпадает как `DOMAIN` Surge; целевой домен должен в точности равняться нагрузке; поддомены не совпадают.

### <span class="concord-new-title">`extended-matching`</span> {#host-extended-matching}

```text
host, www.example.com, proxy, extended-matching
```

## <span class="concord-new-title">`host-suffix`</span> {#host-suffix}

```text
host-suffix, example.com, reject
```

### <span class="concord-new-title">Нагрузка</span> {#host-suffix-payload}

### <span class="concord-new-title">Если опущено</span> {#host-suffix-omitted}

### <span class="concord-new-title">Совпадение `DOMAIN-SUFFIX`</span> {#host-suffix-matching}

Совпадает как `DOMAIN-SUFFIX` Surge; целевой домен равен нагрузке или является её поддоменом.

### <span class="concord-new-title">Совпадает и не совпадает</span> {#host-suffix-examples}

```text
example.com
ads.example.com
badexample.com
```

Пример совпадает с `example.com` и `ads.example.com`; он не совпадает с `badexample.com`.

### <span class="concord-new-title">`extended-matching`</span> {#host-suffix-extended-matching}

## <span class="concord-new-title">`host-keyword`</span> {#host-keyword}

```text
host-keyword, ads, reject
```

### <span class="concord-new-title">Нагрузка</span> {#host-keyword-payload}

Нагрузка — фрагмент текста, встречающийся в домене.

### <span class="concord-new-title">Если опущено</span> {#host-keyword-omitted}

### <span class="concord-new-title">Совпадение `DOMAIN-KEYWORD`</span> {#host-keyword-matching}

Совпадает как `DOMAIN-KEYWORD` Surge; целевой домен содержит текст нагрузки; стоять на границе метки он не обязан.

### <span class="concord-new-title">`extended-matching`</span> {#host-keyword-extended-matching}

## <span class="concord-new-title">`host-wildcard`</span> {#host-wildcard}

```text
host-wildcard, *.example.com, proxy
```

### <span class="concord-new-title">Нагрузка</span> {#host-wildcard-payload}

### <span class="concord-new-title">`*` и `?`</span> {#host-wildcard-chars}

`*` совпадает с нулём или более символов; `?` совпадает с одним символом.

### <span class="concord-new-title">Если опущено</span> {#host-wildcard-omitted}

### <span class="concord-new-title">Совпадение `DOMAIN-WILDCARD`</span> {#host-wildcard-matching}

Совпадает как `DOMAIN-WILDCARD` Surge; `*` может совпадать через `.`.

### <span class="concord-new-title">`extended-matching`</span> {#host-wildcard-extended-matching}

## <span class="concord-new-title">`ip-cidr`</span> {#ip-cidr}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

### <span class="concord-new-title">Нагрузка</span> {#ip-cidr-payload}

Нагрузка — CIDR IPv4 или один адрес IPv4; один адрес считается как `/32`.

### <span class="concord-new-title">Без `no-resolve`</span> {#ip-cidr-omitted}

### <span class="concord-new-title">Совпадение `IP-CIDR`</span> {#ip-cidr-matching}

Совпадает с целевым IP как `IP-CIDR` Surge.

### <span class="concord-new-title">Параметр `no-resolve`</span> {#ip-cidr-no-resolve}

## <span class="concord-new-title">`ip6-cidr`</span> {#ip6-cidr}

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

### <span class="concord-new-title">Нагрузка</span> {#ip6-cidr-payload}

Нагрузка — CIDR IPv6 или один адрес IPv6; один адрес считается как `/128`.

### <span class="concord-new-title">Без `no-resolve`</span> {#ip6-cidr-omitted}

### <span class="concord-new-title">Совпадение `IP-CIDR6`</span> {#ip6-cidr-matching}

Совпадает с целевым адресом IPv6 как `IP-CIDR6` Surge.

### <span class="concord-new-title">Параметр `no-resolve`</span> {#ip6-cidr-no-resolve}

## <span class="concord-new-title">`geoip`</span> {#geoip}

```text
geoip, CN, direct
```

### <span class="concord-new-title">Нагрузка</span> {#geoip-payload}

Нагрузка — код страны.

### <span class="concord-new-title">Без `no-resolve`</span> {#geoip-omitted}

### <span class="concord-new-title">Совпадение `GEOIP`</span> {#geoip-matching}

Совпадает как `GEOIP` Surge; страна целевого IP равна нагрузке.

### <span class="concord-new-title">Параметр `no-resolve`</span> {#geoip-no-resolve}

## <span class="concord-new-title">`ip-asn`</span> {#ip-asn}

```text
ip-asn, 13335, proxy
```

### <span class="concord-new-title">Нагрузка</span> {#ip-asn-payload}

Нагрузка — номер ASN.

### <span class="concord-new-title">Без `no-resolve`</span> {#ip-asn-omitted}

### <span class="concord-new-title">Совпадение `IP-ASN`</span> {#ip-asn-matching}

Совпадает с ASN целевого IP как `IP-ASN` Surge; основа — `ASN.mmdb`.

### <span class="concord-new-title">Пока `ASN.mmdb` не загружен</span> {#ip-asn-not-loaded}

Пока этот файл не загружен, строка не совпадает.

### <span class="concord-new-title">Параметр `no-resolve`</span> {#ip-asn-no-resolve}

## <span class="concord-new-title">`user-agent`</span> {#user-agent}

```text
user-agent, *HttpDNS*, reject
```

### <span class="concord-new-title">Нагрузка</span> {#user-agent-payload}

Нагрузка — строка совпадения User-Agent; совпадение учитывает регистр, а подстановки `*`/`?` работают как в `host-wildcard`.

### <span class="concord-new-title">`*` и `?`</span> {#user-agent-chars}

### <span class="concord-new-title">Если опущено</span> {#user-agent-omitted}

### <span class="concord-new-title">Совпадение `USER-AGENT`</span> {#user-agent-matching}

Совпадает с заголовком `User-Agent` HTTP-запроса как `USER-AGENT` Surge.

### <span class="concord-new-title">Место в таблице правил</span> {#user-agent-position}

## <span class="concord-new-title">`no-resolve`</span> {#no-resolve}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### <span class="concord-new-title">Позиция</span> {#no-resolve-position}

### <span class="concord-new-title">Если опущено</span> {#no-resolve-omitted}

Если опущено, четыре типа `ip-cidr`, `ip6-cidr`, `geoip` и `ip-asn` разрешают доменную цель и оценивают по разрешённому IP.

### <span class="concord-new-title">Доменная цель</span> {#no-resolve-domain}

С этим параметром доменная цель ради этой строки не разрешается; цель, сама являющаяся IP, оценивается как обычно.

### <span class="concord-new-title">Когда более раннее правило разрешило</span> {#no-resolve-earlier}

Если более раннее правило уже вызвало разрешение, эта строка всё равно оценивает по результату.

### <span class="concord-new-title">Область действия</span> {#no-resolve-scope}

## <span class="concord-new-title">`extended-matching`</span> {#extended-matching}

```text
host-suffix, example.com, proxy, extended-matching
```

### <span class="concord-new-title">Позиция</span> {#extended-matching-position}

### <span class="concord-new-title">Если опущено</span> {#extended-matching-omitted}

Если опущено, условие на домен оценивается только по целевому домену.

### <span class="concord-new-title">Четыре типа</span> {#extended-matching-types}

С этим параметром условие на домен типов `host`, `host-suffix`, `host-keyword` и `host-wildcard` также совпадает с именами следующего раздела.

### <span class="concord-new-title">Имена совпадения</span> {#extended-matching-names}

Помимо целевого домена, оно совпадает с именем, использованным для соединения, подсмотренным именем (для SNI нужно включённое подсматривание) и заголовком `Host` запроса (когда движок MITM маршрутизирует запросы по одному); совпадение с любым из них — совпадение строки.

## <span class="concord-new-title">Политики</span> {#policy}

Политики вроде `direct` и `reject` не зависят от регистра и действуют как политики с теми же именами в `[Rule]` Surge; `proxy` действует как `PROXY`.

### <span class="concord-new-title">`proxy`</span> {#proxy}

```text
ip-cidr, 203.0.113.0/24, proxy
```

### <span class="concord-new-title">`direct`</span> {#direct}

```text
host-suffix, example.com, direct
```

### <span class="concord-new-title">`reject`</span> {#reject}

```text
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">`reject-drop`</span> {#reject-drop}

```text
host-suffix, ads.example.com, reject-drop
```

### <span class="concord-new-title">`reject-no-drop`</span> {#reject-no-drop}

```text
host-suffix, ads.example.com, reject-no-drop
```

### <span class="concord-new-title">`reject-tinygif`</span> {#reject-tinygif}

```text
host-suffix, ads.example.com, reject-tinygif
```

### <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
host-suffix, ads.example.com, reject-dict
```

### <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
host-suffix, ads.example.com, reject-array
```

### <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
host-suffix, ads.example.com, reject-200
```
