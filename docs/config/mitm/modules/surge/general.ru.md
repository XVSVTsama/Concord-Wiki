# <span class="concord-new-title">Общие настройки</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#general}

Этот раздел содержит ключи сетевых настроек, такие как DNS-серверы, обход прокси и маршруты TUN.

Пропуск ключа оставляет соответствующий список конфигурации неизменным.

Имена ключей не зависят от регистра, значения — списки через запятую.

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
DNS-SERVER = 223.5.5.5, system
```

### <span class="concord-new-title">Маркер в начале значения и позиция</span>

```text
[General]
skip-proxy = %INSERT% localhost, *.local
always-real-ip = %APPEND% *.example.com
DNS-SERVER = 223.5.5.5, system
```

Маркер в начале значения определяет позицию списка модуля в соответствующем списке конфигурации.

Без маркера список модуля заменяет список конфигурации, как в строке `DNS-SERVER` выше.

Маркер в начале значения не определяет позицию для этих ключей-исключений:

- `force-http-engine-hosts`
- `tun-included-routes`

### <span class="concord-new-title">Ключ в нескольких строках</span>

```text
[General]
skip-proxy = %INSERT% a.example.com
skip-proxy = %INSERT% b.example.com
skip-proxy = %APPEND% c.example.com
skip-proxy = %APPEND% d.example.com
```

Записи поздней строки `%INSERT%` встают перед ранними записями.

Записи поздней строки `%APPEND%` встают после ранних записей.

При поздней строке без маркера итоговый список — записи этой строки, а ранние записи больше не появляются.

## <span class="concord-new-title">%INSERT%</span> {#insert}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

Записи встают перед соответствующим списком конфигурации.

## <span class="concord-new-title">%APPEND%</span> {#append}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

Записи встают после соответствующего списка конфигурации.

## <span class="concord-new-title">force-http-engine-hosts</span> {#force-http-engine-hosts}

```text
[General]
force-http-engine-hosts = *.example.com, -ads.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com, api.example.com:8080
```

Список хостов с синтаксисом хостов `hostname` конфигурации ([MITM](../../index.md#hostname-语法)).

Синтаксис хостов включает подстановки `*` и `?`, исключения `-` и суффиксы `:порт`.

### <span class="concord-new-title">Совпадения</span>

Совпавший открытый HTTP проходит через HTTP-движок, TLS не расшифровывается.

Этот список независим от `hostname` в `[MITM]`.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа означает, что ни один хост не проходит через HTTP-движок по его основанию.

### <span class="concord-new-title">Маркеры и несколько строк</span>

```text
[General]
force-http-engine-hosts = *.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com
```

Начальный `%INSERT%` или `%APPEND%` не меняет позицию.

Записи накапливаются в порядке строк, и записи из нескольких строк все сохраняются.

## <span class="concord-new-title">dns-server</span> {#dns-server}

```text
[General]
dns-server = 223.5.5.5, system
```

Список DNS-серверов.

### <span class="concord-new-title">Формы записей</span>

```text
[General]
dns-server = 223.5.5.5
dns-server = 223.5.5.5:5353
dns-server = [fd7a::1]
dns-server = [fd7a::1]:5353
dns-server = system, syslib
dns-server = udp://…, tcp://…, tls://…, https://…, http://…, quic://…, system://…, dhcp://…, rcode://…
```

IP может нести порт. IPv6 записывается в квадратных скобках и может нести порт.

`system` и `syslib` — системный DNS. Остальное — URL с этой схемой.

### <span class="concord-new-title">Задан сам по себе</span>

```text
[General]
dns-server = %INSERT% 223.5.5.5
dns-server = %APPEND% 223.5.5.5
dns-server = 223.5.5.5
```

Сам по себе записи попадают в `dns.nameserver` конфигурации по своему маркеру.

`%INSERT%` встаёт перед списком конфигурации, `%APPEND%` — после него.

Без маркера список конфигурации заменяется.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет и `dns.nameserver`, и `dns.default-nameserver` неизменными.

### <span class="concord-new-title">Задан вместе с `encrypted-dns-server`</span>

```text
[General]
dns-server = 223.5.5.5, system, https://dns.example.com/dns-query
encrypted-dns-server = https://dns.example.com/dns-query
```

Итоговый `dns.nameserver` содержит серверы `encrypted-dns-server`.

Записи этого ключа с открытым IP и `system` попадают в `dns.default-nameserver`.

Их маркер определяет позицию относительно `dns.default-nameserver` конфигурации.

Записи в форме URL в этот список не входят.

## <span class="concord-new-title">encrypted-dns-server</span> {#encrypted-dns-server}

```text
[General]
encrypted-dns-server = https://dns.example.com/dns-query
```

Список DNS-серверов; каждая запись имеет те же формы, что [`dns-server`](#dns-server).

### <span class="concord-new-title">Позиция</span>

```text
[General]
encrypted-dns-server = %INSERT% https://dns.example.com/dns-query
encrypted-dns-server = %APPEND% https://dns.example.com/dns-query
encrypted-dns-server = https://dns.example.com/dns-query
```

Записи попадают в `dns.nameserver` конфигурации по своему маркеру.

`%INSERT%` встаёт перед списком конфигурации, `%APPEND%` — после него.

Без маркера список конфигурации заменяется.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет `dns.nameserver` неизменным.

### <span class="concord-new-title">Задан вместе с `dns-server`</span>

`dns.nameserver` содержит серверы этого ключа.

Записи `dns-server` с открытым IP и `system` попадают в `dns.default-nameserver`.

## <span class="concord-new-title">skip-proxy</span> {#skip-proxy}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

Список доменов: записи списка обхода прокси.

### <span class="concord-new-title">Позиция</span>

```text
[General]
skip-proxy = %INSERT% localhost, *.local
skip-proxy = %APPEND% *.example.com
skip-proxy = localhost, *.local
```

Записи встают перед списком обхода прокси конфигурации или после него по своему маркеру.

Без маркера они заменяют этот список.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет список обхода прокси конфигурации неизменным.

### <span class="concord-new-title">С `always-real-ip`</span>

Этот ключ и `always-real-ip` — независимые списки.

Этот определяет, какие домены обходят прокси, `always-real-ip` — какие домены возвращают реальные IP.

## <span class="concord-new-title">tun-excluded-routes</span> {#tun-excluded-routes}

```text
[General]
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

Список CIDR; каждая запись — CIDR или отдельный IP.

Отдельный IP считается хост-маршрутом этого адреса.

### <span class="concord-new-title">Позиция</span>

```text
[General]
tun-excluded-routes = %INSERT% 192.168.0.0/16
tun-excluded-routes = %APPEND% 192.168.0.0/16
tun-excluded-routes = 192.168.0.0/16
```

Записи попадают в `tun.route-exclude-address` конфигурации.

Они встают перед списком конфигурации или после него по своему маркеру, а без маркера заменяют его.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет `tun.route-exclude-address` неизменным.

### <span class="concord-new-title">Задан вместе с `tun-included-routes`</span>

Записи двух ключей входят в свои списки конфигурации.

## <span class="concord-new-title">tun-included-routes</span> {#tun-included-routes}

```text
[General]
tun-included-routes = 192.168.1.100/32
tun-included-routes = %APPEND% 192.168.2.10
```

Список CIDR; каждая запись — CIDR или отдельный IP.

Отдельный IP считается хост-маршрутом этого адреса.

### <span class="concord-new-title">Позиция и несколько строк</span>

Записи следуют за `tun.route-address` конфигурации.

Начальный `%INSERT%` или `%APPEND%` не меняет позицию.

Записи из нескольких строк накапливаются в порядке строк.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет `tun.route-address` неизменным.

## <span class="concord-new-title">always-real-ip</span> {#always-real-ip}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

Список доменов, записи которого попадают в `dns.fake-ip-filter` конфигурации.

Совпавшие домены возвращают реальные IP.

### <span class="concord-new-title">Позиция</span>

```text
[General]
always-real-ip = %INSERT% *.example.com
always-real-ip = %APPEND% *.example.com
always-real-ip = *.example.com
```

Записи встают перед `dns.fake-ip-filter` конфигурации или после него по своему маркеру.

Без маркера они заменяют его.

### <span class="concord-new-title">Пропуск</span>

Пропуск ключа оставляет `dns.fake-ip-filter` неизменным.

### <span class="concord-new-title">Область</span>

Этот ключ определяет только фильтр fake-ip; он не меняет серверы в `dns.nameserver`.
