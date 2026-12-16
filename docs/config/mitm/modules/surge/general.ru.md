# <span class="concord-new-title">Общие настройки</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#general}

Этот раздел содержит ключи сетевых настроек, такие как
DNS-серверы, обход прокси и маршруты TUN. Пропуск ключа
оставляет соответствующий список конфигурации неизменным.
Имена ключей не зависят от регистра, значения — списки через
запятую.

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

| Ключ (тип значения) | Примечание |
|---|---|
| `force-http-engine-hosts` (список хостов) | Совпадающий открытый HTTP идёт через HTTP-движок; TLS не расшифровывается |
| `dns-server` (список DNS-серверов) | Открытые DNS-серверы |
| `encrypted-dns-server` (список DNS-серверов) | Шифрованные DNS-серверы |
| `skip-proxy` (список доменов) | Список обхода прокси |
| `tun-excluded-routes` (список CIDR) | Маршруты вне TUN |
| `tun-included-routes` (список CIDR) | Маршруты в TUN |
| `always-real-ip` (список доменов) | Список фильтра fake-ip; совпадающие домены возвращают настоящие IP |

Кроме `force-http-engine-hosts` и `tun-included-routes`,
маркер в начале значения определяет позицию списка модуля в
соответствующем списке конфигурации:

`%INSERT%` встаёт перед соответствующим списком конфигурации,
`%APPEND%` — после него, а без маркера список заменяет его.

Для ключа в нескольких строках записи поздней строки
`%INSERT%` встают перед ранними записями, а записи поздней
строки `%APPEND%` — после них; при поздней строке без
маркера итоговый список — записи этой строки, а ранние записи
больше не появляются.

Каждая запись `dns-server` и `encrypted-dns-server` имеет
одинаковые формы:

| Форма | Примечание |
|---|---|
| `223.5.5.5`, `223.5.5.5:5353` | IP, можно с портом |
| `[fd7a::1]`, `[fd7a::1]:5353` | IPv6 в квадратных скобках, можно с портом |
| `system`, `syslib` | Системный DNS |
| `udp://…`, `tcp://…`, `tls://…`, `https://…`, `http://…`, `quic://…`, `system://…`, `dhcp://…`, `rcode://…` | URL с этой схемой |

## <span class="concord-new-field">Хосты, принудительно проходящие через HTTP-движок (force-http-engine-hosts)</span> {#force-http-engine-hosts}

```text
[General]
force-http-engine-hosts = *.example.com, -ads.example.com
```

Список хостов с синтаксисом хостов `hostname` конфигурации
([MITM](../../index.md#hostname-语法)), включая подстановочные
знаки `*` и `?`, исключения с `-` и суффиксы `:порт`.
Совпадающий открытый HTTP идёт через HTTP-движок, TLS не
расшифровывается; этот список независим от `hostname` в
`[MITM]`. Пропуск ключа означает, что ни один хост не идёт
через HTTP-движок по его основанию. Начальные `%INSERT%` и
`%APPEND%` не меняют позицию; записи накапливаются по порядку
строк, и записи из нескольких строк сохраняются все.

## <span class="concord-new-field">Обычные DNS-серверы (dns-server)</span> {#dns-server}

```text
[General]
dns-server = 223.5.5.5, system
```

Список DNS-серверов; каждая запись имеет формы из таблицы в
начале страницы. Сам по себе ключ вносит записи в
`dns.nameserver` конфигурации по их маркеру: `%INSERT%` —
перед списком конфигурации, `%APPEND%` — после него, без
маркера — заменяя его. Пропуск ключа оставляет и
`dns.nameserver`, и `dns.default-nameserver` неизменными.

Вместе с `encrypted-dns-server` итоговый `dns.nameserver`
содержит серверы `encrypted-dns-server`, а записи этого ключа
в виде открытых IP и `system` попадают в
`dns.default-nameserver`, причём их маркер определяет позицию
относительно `dns.default-nameserver` конфигурации; записи в
форме URL в этот список не входят.

## <span class="concord-new-field">Зашифрованные DNS-серверы (encrypted-dns-server)</span> {#encrypted-dns-server}

```text
[General]
encrypted-dns-server = https://dns.example.com/dns-query
```

Список DNS-серверов; каждая запись имеет те же формы, что и
[`dns-server`](#dns-server). Записи попадают в
`dns.nameserver` конфигурации по их маркеру: `%INSERT%` —
перед списком конфигурации, `%APPEND%` — после него, без
маркера — заменяя его. Пропуск ключа оставляет
`dns.nameserver` неизменным. Вместе с `dns-server`
`dns.nameserver` содержит серверы этого ключа, а записи
`dns-server` в виде открытых IP и `system` попадают в
`dns.default-nameserver`.

## <span class="concord-new-field">Список обхода прокси (skip-proxy)</span> {#skip-proxy}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

Список доменов: записи списка обхода прокси. Записи встают
перед списком обхода прокси конфигурации или после него по их
маркеру, а без маркера заменяют этот список. Пропуск ключа
оставляет список обхода прокси конфигурации неизменным. Этот
ключ и `always-real-ip` — независимые списки: этот определяет,
какие домены обходят прокси, `always-real-ip` — какие домены
возвращают настоящие IP.

## <span class="concord-new-field">Маршруты вне TUN (tun-excluded-routes)</span> {#tun-excluded-routes}

```text
[General]
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

Список CIDR; каждая запись — CIDR или отдельный IP, отдельный
IP считается хостовым маршрутом этого адреса. Записи попадают
в `tun.route-exclude-address` конфигурации, перед списком
конфигурации или после него по их маркеру, а без маркера
заменяют его. Пропуск ключа оставляет
`tun.route-exclude-address` неизменным. Вместе с
`tun-included-routes` записи двух ключей входят в свои списки
конфигурации.

## <span class="concord-new-field">Маршруты в TUN (tun-included-routes)</span> {#tun-included-routes}

```text
[General]
tun-included-routes = 192.168.1.100/32
```

Список CIDR; каждая запись — CIDR или отдельный IP, отдельный
IP считается хостовым маршрутом этого адреса. Записи следуют
за `tun.route-address` конфигурации; начальные `%INSERT%` и
`%APPEND%` не меняют позицию, а записи из нескольких строк
накапливаются по порядку строк. Пропуск ключа оставляет
`tun.route-address` неизменным.

## <span class="concord-new-field">Домены с реальными IP (always-real-ip)</span> {#always-real-ip}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

Список доменов, записи которого попадают в
`dns.fake-ip-filter` конфигурации: совпадающие домены
возвращают настоящие IP. Записи встают перед
`dns.fake-ip-filter` конфигурации или после него по их
маркеру, а без маркера заменяют его. Пропуск ключа оставляет
`dns.fake-ip-filter` неизменным. Этот ключ определяет только
фильтр fake-ip; он не меняет серверы в `dns.nameserver`.
