# <span class="concord-new-title">Общая конфигурация: псевдонимы и отличия</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#general-aliases}

Ключи в `[General]` — как в Surge, с псевдонимами ниже; каждый псевдоним означает то же, что и ключ, на который он указывает, а пропущенный ключ оставляет соответствующий список конфигурации неизменным.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
real-ip = %INSERT% *.example.com
```

Записи `%INSERT%` находятся перед соответствующим списком конфигурации.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
real-ip = %APPEND% *.example.com
```

Записи `%APPEND%` находятся после соответствующего списка конфигурации.

### <span class="concord-new-title">Без маркера</span> {#no-marker}

```text
real-ip = *.example.com
```

Список без маркера находится после соответствующего списка конфигурации.

### <span class="concord-new-title">doh-server</span> {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
doh-server = h3://dns.example.com/dns-query
```

`doh-server` — то же, что `encrypted-dns-server`, записи входят в `dns.nameserver`; `h3://…` — форма сервера DoH по HTTP/3 и входит как запись `https` с `h3=true`.

### <span class="concord-new-title">doh3-server</span> {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` — то же, что `doh-server`, записи входят в `dns.nameserver`.

### <span class="concord-new-title">doq-server</span> {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` — то же, что `encrypted-dns-server`, записи входят в `dns.nameserver`; `quic://…` — сервер DNS over QUIC.

### <span class="concord-new-title">bypass-tun</span> {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` — то же, что `tun-excluded-routes`, записи входят в `tun.route-exclude-address`; отдельный IP считается одним маршрутом для этого хоста.

### <span class="concord-new-title">include-tun</span> {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` — то же, что `tun-included-routes`, записи входят в `tun.route-address`; отдельный IP считается одним маршрутом для этого хоста, а записи находятся после соответствующего списка конфигурации независимо от маркера.

### <span class="concord-new-title">real-ip</span> {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` — то же, что `always-real-ip`, записи входят в `dns.fake-ip-filter`; совпавший домен возвращает настоящий IP.

### <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

Значение `dns-server` — список обычных серверов DNS; вместе с зашифрованным DNS (`encrypted-dns-server` или его псевдонимом) оба находятся в `dns.nameserver`, без маркера записи `dns-server` находятся перед записями зашифрованного DNS и оба — после собственных записей конфигурации, а при указанном только одном из них в `dns.nameserver` находятся серверы этого ключа.
