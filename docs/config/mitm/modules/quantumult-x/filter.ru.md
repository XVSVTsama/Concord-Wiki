# <span class="concord-new-title">Правила фильтрации</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#filter}

Правило фильтрации определяет, какую политику выберет соединение, —
по домену, IP и подобным условиям. По одному в строке:

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

Полная форма: `<тип>,<нагрузка>,<политика>[,параметры…]`; пробелы
вокруг каждой части не учитываются. Типы не зависят от регистра,
политика обязательна. Правила модуля идут перед правилами профиля,
сохраняя порядок фрагмента; соединение оценивается по порядку, и
первое совпавшее правило определяет политику.

Значения части политики — в разделах политик ниже; любое другое имя сопоставляется как записано, через `module-policy`, с именем исходящего в профиле. Параметры стоят после политики; см. разделы `no-resolve` и `extended-matching` ниже.

## <span class="concord-new-title">`host`</span> {#host}

Нагрузка: один домен. Если опущено: у части типа нет умолчания; часть политики обязательна, политики по умолчанию нет.

```text
host, www.example.com, proxy
```

Совпадает как `DOMAIN` Surge: целевой домен должен в точности
равняться нагрузке; поддомены не совпадают. В параметрах может
стоять `extended-matching`: то же условие на домен совпадает также
с именем, использованным для соединения, с подсмотренным именем и
с заголовком `Host` запроса.

## <span class="concord-new-title">`host-suffix`</span> {#host-suffix}

Нагрузка: один суффикс домена. Если опущено: у части типа нет умолчания; часть политики обязательна, политики по умолчанию нет.

```text
host-suffix, example.com, reject
```

Совпадает как `DOMAIN-SUFFIX` Surge: целевой домен равен нагрузке
или является её поддоменом. Пример совпадает с `example.com` и
`ads.example.com`, но не с `badexample.com`. В параметрах может
стоять `extended-matching`, оцениваемый по тем же именам, что в
разделе `host`.

## <span class="concord-new-title">`host-keyword`</span> {#host-keyword}

Нагрузка: фрагмент текста, встречающийся в домене. Если опущено: у части типа нет умолчания; часть политики обязательна, политики по умолчанию нет.

```text
host-keyword, ads, reject
```

Совпадает как `DOMAIN-KEYWORD` Surge: целевой домен содержит
текст нагрузки; стоять на границе метки он не обязан. В параметрах
может стоять `extended-matching`, оцениваемый по тем же именам,
что в разделе `host`.

## <span class="concord-new-title">`host-wildcard`</span> {#host-wildcard}

Нагрузка: домен с подстановками; `*` совпадает с нулём или более символов, `?` — с одним символом. Если опущено: у части типа нет умолчания; часть политики обязательна, политики по умолчанию нет.

```text
host-wildcard, *.example.com, proxy
```

Совпадает как `DOMAIN-WILDCARD` Surge; `*` может совпадать через
`.`. В параметрах может стоять `extended-matching`, оцениваемый по
тем же именам, что в разделе `host`.

## <span class="concord-new-title">`ip-cidr`</span> {#ip-cidr}

Нагрузка: CIDR IPv4 или один адрес IPv4, который считается как `/32`. Если опущено: без `no-resolve` доменная цель сначала разрешается в IP и затем оценивается по диапазону нагрузки.

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

Совпадает с целевым IP как `IP-CIDR` Surge. После политики может
стоять параметр `no-resolve`; см. его раздел ниже.

## <span class="concord-new-title">`ip6-cidr`</span> {#ip6-cidr}

Нагрузка: CIDR IPv6 или один адрес IPv6, который считается как `/128`. Если опущено: без `no-resolve` доменная цель сначала разрешается в IP и затем оценивается по диапазону нагрузки.

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

Совпадает с целевым адресом IPv6 как `IP-CIDR6` Surge. После
политики может стоять параметр `no-resolve`; см. его раздел ниже.

## <span class="concord-new-title">`geoip`</span> {#geoip}

Нагрузка: код страны. Если опущено: без `no-resolve` доменная цель сначала разрешается в IP и затем оценивается по его стране.

```text
geoip, CN, direct
```

Совпадает как `GEOIP` Surge: страна целевого IP равна нагрузке.
После политики может стоять параметр `no-resolve`; см. его раздел
ниже.

## <span class="concord-new-title">`ip-asn`</span> {#ip-asn}

Нагрузка: номер ASN. Если опущено: без `no-resolve` доменная цель сначала разрешается в IP и затем оценивается по его ASN.

```text
ip-asn, 13335, proxy
```

Совпадает с ASN целевого IP как `IP-ASN` Surge, на основе
`ASN.mmdb`; пока этот файл не загружен, строка не совпадает.
После политики может стоять параметр `no-resolve`; см. его раздел
ниже.

## <span class="concord-new-title">`user-agent`</span> {#user-agent}

Нагрузка: строка совпадения User-Agent; `*` совпадает с нулём или более символов, `?` — с одним символом, с учётом регистра. Если опущено: у части типа нет умолчания; часть политики обязательна, политики по умолчанию нет.

```text
user-agent, *HttpDNS*, reject
```

Совпадает с заголовком `User-Agent` HTTP-запроса как `USER-AGENT`
Surge. Место строки в таблице правил — как у остальных правил
фильтрации: перед правилами профиля, оценка в порядке строк
фрагмента.

## <span class="concord-new-title">`no-resolve`</span> {#no-resolve}

Значения: буквальный `no-resolve` среди параметров, после части политики. Если опущено: четыре типа `ip-cidr`, `ip6-cidr`, `geoip` и `ip-asn` вызывают разрешение DNS для доменной цели и оценивают по разрешённому IP.

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

С этим параметром доменная цель ради этой строки не разрешается;
цель, сама являющаяся IP, оценивается как обычно. Если более
раннее правило уже вызвало разрешение, эта строка всё равно
оценивает по результату. Параметр действует только на четыре типа
выше, оценивающие по целевому IP.

## <span class="concord-new-title">`extended-matching`</span> {#extended-matching}

Значения: буквальный `extended-matching` среди параметров, после части политики. Если опущено: условие на домен оценивается только по целевому домену.

```text
host-suffix, example.com, proxy, extended-matching
```

С этим параметром условие на домен четырёх типов `host`,
`host-suffix`, `host-keyword` и `host-wildcard` совпадает, помимо
целевого домена, с именем, использованным для соединения, и с
подсмотренным именем (для SNI нужно включённое подсматривание);
когда движок MITM маршрутизирует запросы по одному, оно совпадает
также с заголовком `Host` запроса. Совпадение с любым из них —
совпадение строки.

## <span class="concord-new-title">Политики</span> {#policy}

### <span class="concord-new-title">`proxy`</span> {#proxy}

```text
ip-cidr, 203.0.113.0/24, proxy
```

`proxy` действует как `PROXY`.

### <span class="concord-new-title">`direct`</span> {#direct}

```text
host-suffix, example.com, direct
```

`direct` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.

### <span class="concord-new-title">`reject`</span> {#reject}

```text
host-suffix, ads.example.com, reject
```

`reject` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.

### <span class="concord-new-title">`reject-drop`</span> {#reject-drop}

```text
host-suffix, ads.example.com, reject-drop
```

`reject-drop` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.

### <span class="concord-new-title">`reject-no-drop`</span> {#reject-no-drop}

```text
host-suffix, ads.example.com, reject-no-drop
```

`reject-no-drop` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.

### <span class="concord-new-title">`reject-tinygif`</span> {#reject-tinygif}

```text
host-suffix, ads.example.com, reject-tinygif
```

`reject-tinygif` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.

### <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
host-suffix, ads.example.com, reject-dict
```

`reject-dict` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.

### <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
host-suffix, ads.example.com, reject-array
```

`reject-array` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.

### <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
host-suffix, ads.example.com, reject-200
```

`reject-200` не зависит от регистра и действует как политика с тем же именем в `[Rule]` Surge.
