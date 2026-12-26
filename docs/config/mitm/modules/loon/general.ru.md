# Общая конфигурация: псевдонимы и отличия {#general-aliases}

`[General]` обрабатывает только перечисленные на этой странице сетевые ключи, преобразуя их в настройки DNS, маршрутизации или fake-ip конфигурации; отсутствующие ключи сохраняют исходные значения конфигурации. При объединении со списками конфигурации `%INSERT%` и `%APPEND%` определяют, помещаются ли записи в начало или в конец; в Loon список без маркера по умолчанию добавляется после собственных записей конфигурации.

### %INSERT% {#insert}

```text
real-ip = %INSERT% *.example.com
```

После удаления маркера `%INSERT%` запись вставляется в начало соответствующего списка конфигурации, перед исходными записями конфигурации.

### %APPEND% {#append}

```text
real-ip = %APPEND% *.example.com
```

Записи с `%APPEND%` помещаются в конец соответствующего списка конфигурации.

### Без маркера {#no-marker}

```text
real-ip = *.example.com
```

Список Loon без маркера также обрабатывается как добавляемый, и его записи находятся после собственных записей конфигурации.

### doh-server {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
doh-server = h3://dns.example.com/dns-query
```

`doh-server` равнозначен `encrypted-dns-server`, записи попадают в `dns.nameserver`. `h3://` обозначает DoH-сервер с использованием HTTP/3 и при записи в конфигурацию преобразуется в запись `https://` с параметром `h3=true`.

### doh3-server {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` также относится к зашифрованному DNS и действует так же, как `doh-server`; записи попадают в `dns.nameserver`.

### doq-server {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` равнозначен `encrypted-dns-server`, принимает адреса DNS over QUIC в форме `quic://…` и записывается в `dns.nameserver`.

### bypass-tun {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` — псевдоним `tun-excluded-routes`, записи записываются в `tun.route-exclude-address`; при указании одного адреса он дополняется до маршрута /32 или /128 для этого хоста.

### include-tun {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` соответствует `tun-included-routes`, записи добавляются в `tun.route-address`, отдельный IP так же дополняется до /32 или /128. Записи этого ключа всегда идут после списка конфигурации, маркер не влияет на позицию.

### real-ip {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` то же, что `always-real-ip`; записи записываются в `dns.fake-ip-filter`; для совпавшего домена возвращается настоящий IP, а не fake-ip-адрес.

### dns-server {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

Значение `dns-server` — список DNS-серверов через запятую; элементом может быть IP-адрес, `system`/`syslib` или адрес с префиксом протокола `udp://`, `tls://`, `https://` и т. п.; `h3://` так же преобразуется в запись `https://` с `h3=true`.

При одновременном наличии зашифрованного DNS (`encrypted-dns-server` и его псевдонимов `doh-server`, `doh3-server`, `doq-server`) оба объединяются в `dns.nameserver`: без маркеров сначала помещаются записи этого ключа, затем записи зашифрованного DNS, и все они идут после исходных записей конфигурации; если указан только один из них, в `dns.nameserver` добавляются только серверы этого ключа.
