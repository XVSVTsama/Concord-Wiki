# <span class="concord-new-title">Общие настройки</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#general}

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
DNS-SERVER = 223.5.5.5, system
```

Ключи сетевых настроек: DNS-серверы, обход прокси, маршруты TUN и т. п.

Имена ключей без учёта регистра.

Пропуск ключа оставляет соответствующий список конфигурации без изменений.

Маркер в начале значения определяет позицию списка модуля в соответствующем списке конфигурации: `%INSERT%` перед, `%APPEND%` после, без маркера — замена.

Исключения: `force-http-engine-hosts`, `tun-included-routes`.

При нескольких строках одного ключа записи поздней строки `%INSERT%` стоят перед ранними, `%APPEND%` — после, а поздняя строка без маркера становится итоговым списком.

## <span class="concord-new-title">%INSERT%</span> {#insert}

```text
skip-proxy = %INSERT% localhost, *.local
```

Записи стоят перед соответствующим списком конфигурации.

## <span class="concord-new-title">%APPEND%</span> {#append}

```text
always-real-ip = %APPEND% *.example.com
```

Записи стоят после соответствующего списка конфигурации.

## <span class="concord-new-title">force-http-engine-hosts</span> {#force-http-engine-hosts}

```text
force-http-engine-hosts = *.example.com, -ads.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com, api.example.com:8080
```

Список хостов (синтаксис хостов как у `hostname` конфигурации, [MITM](../../hostname.md#hostname-语法), отдельный список от `hostname` раздела `[MITM]`); совпавший открытый HTTP идёт через HTTP-движок, TLS не расшифровывается, начальный маркер позицию не меняет, записи накапливаются по порядку строк, а при пропуске ни один хост из-за этого через HTTP-движок не идёт.

## <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5
dns-server = 223.5.5.5:5353
dns-server = [fd7a::1]:5353
dns-server = system, syslib
dns-server = udp://…, tcp://…, tls://…, https://…, http://…, quic://…, system://…, dhcp://…, rcode://…
```

Список DNS-серверов: `system` и `syslib` — системный DNS, остальное — URL соответствующих схем.

При задании только этого ключа записи попадают в `dns.nameserver` конфигурации по начальному маркеру.

Вместе с `encrypted-dns-server` в `dns.nameserver` стоят серверы последнего.

Записи этого ключа с обычным IP и `system` попадают по маркеру в `dns.default-nameserver`; записи в форме URL в этот список не входят.

При пропуске оба списка не меняются.

## <span class="concord-new-title">encrypted-dns-server</span> {#encrypted-dns-server}

```text
encrypted-dns-server = https://dns.example.com/dns-query
```

Список DNS-серверов, каждая запись пишется как в [`dns-server`](#dns-server), записи попадают в `dns.nameserver` конфигурации по начальному маркеру.

## <span class="concord-new-title">skip-proxy</span> {#skip-proxy}

```text
skip-proxy = %INSERT% localhost, *.local
```

Список доменов, записи списка обхода прокси, отдельный список от `always-real-ip`.

## <span class="concord-new-title">tun-excluded-routes</span> {#tun-excluded-routes}

```text
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

Список CIDR (каждый элемент — CIDR или отдельный IP, отдельный IP считается хост-маршрутом), записи попадают в `tun.route-exclude-address` конфигурации.

## <span class="concord-new-title">tun-included-routes</span> {#tun-included-routes}

```text
tun-included-routes = 192.168.1.100/32
tun-included-routes = %APPEND% 192.168.2.10
```

Список CIDR (каждый элемент — CIDR или отдельный IP, отдельный IP считается хост-маршрутом), записи стоят после `tun.route-address` конфигурации, начальный маркер позицию не меняет, несколько строк накапливаются по порядку строк.

## <span class="concord-new-title">always-real-ip</span> {#always-real-ip}

```text
always-real-ip = %APPEND% *.example.com
```

Список доменов, записи попадают в `dns.fake-ip-filter` конфигурации, совпавшие домены возвращают настоящий IP; ключ определяет только фильтр fake-ip и серверы `dns.nameserver` не меняет.
