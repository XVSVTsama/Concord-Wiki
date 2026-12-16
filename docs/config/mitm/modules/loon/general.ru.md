# <span class="concord-new-title">Общая конфигурация: псевдонимы и отличия</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#general-aliases}

Ключи в `[General]` — как в Surge, с псевдонимами ниже; каждый
псевдоним означает то же, что и ключ, на который он указывает.
Значения — списки через запятую; пропущенный ключ оставляет
соответствующий список конфигурации неизменным.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
real-ip = %INSERT% *.example.com
```

Маркер стоит в начале значения-списка. Записи `%INSERT%` находятся перед
соответствующим списком конфигурации.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
real-ip = %APPEND% *.example.com
```

Маркер стоит в начале значения-списка. Записи `%APPEND%` находятся после
соответствующего списка конфигурации.

### <span class="concord-new-title">Без маркера</span> {#no-marker}

```text
real-ip = *.example.com
```

Список без маркера находится после соответствующего списка конфигурации.

### <span class="concord-new-title">doh-server</span> {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
```

`doh-server` — то же, что `encrypted-dns-server`. Значение — список
шифрованных DNS-серверов, записи входят в `dns.nameserver`.

#### <span class="concord-new-title">h3://…</span>

```text
doh-server = h3://dns.example.com/dns-query
```

Формы серверов — как у `encrypted-dns-server` в Surge. `h3://…` — форма
сервера DoH по HTTP/3 и входит в `dns.nameserver` как запись `https` с
`h3=true`.

#### <span class="concord-new-title">Позиция</span>

```text
doh-server = %INSERT% https://dns.example.com/dns-query
doh-server = %APPEND% https://dns.example.com/dns-query
```

Маркер определяет, где записи находятся относительно собственных записей
конфигурации в `dns.nameserver`.

### <span class="concord-new-title">doh3-server</span> {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` — то же, что `encrypted-dns-server`. Значение — список
шифрованных DNS-серверов, записи входят в `dns.nameserver`.

#### <span class="concord-new-title">h3://…</span>

```text
doh3-server = h3://dns.example.com/dns-query
```

Как и у `doh-server`, схема записи следует её форме сервера. Форма
`h3://…` входит в `dns.nameserver` как запись `https` с `h3=true`.

### <span class="concord-new-title">doq-server</span> {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` — то же, что `encrypted-dns-server`. Значение — список
шифрованных DNS-серверов, записи входят в `dns.nameserver`.

#### <span class="concord-new-title">quic://…</span>

```text
doq-server = quic://dns.example.com
```

Как и у `doh-server`, схема записи следует её форме сервера, например
`quic://…` для сервера DNS over QUIC.

### <span class="concord-new-title">bypass-tun</span> {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` — то же, что `tun-excluded-routes`. Значение — список CIDR
или отдельных IP, записи входят в `tun.route-exclude-address`, маршруты
вне TUN. Отдельный IP считается маршрутом этого хоста.

#### <span class="concord-new-title">Позиция</span>

```text
bypass-tun = %INSERT% 192.168.0.0/16
bypass-tun = %APPEND% 192.168.0.0/16
```

Маркер определяет, где записи находятся относительно собственных записей
конфигурации. Без маркера они находятся после них.

### <span class="concord-new-title">include-tun</span> {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` — то же, что `tun-included-routes`. Значение — список CIDR
или отдельных IP, записи входят в `tun.route-address`, маршруты в TUN.
Отдельный IP считается маршрутом этого хоста.

#### <span class="concord-new-title">Позиция</span>

```text
include-tun = %INSERT% 10.0.0.0/8
include-tun = %APPEND% 10.0.0.0/8
```

Записи находятся после соответствующего списка конфигурации независимо
от маркера.

### <span class="concord-new-title">real-ip</span> {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` — то же, что `always-real-ip`; значение — список доменов,
записи входят в `dns.fake-ip-filter`; совпадающие домены возвращают
настоящие IP. Маркер определяет, где записи находятся относительно
собственных записей конфигурации; без маркера они находятся после
них.

### <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

Значение `dns-server` — список обычных DNS-серверов.

#### <span class="concord-new-title">Вместе с зашифрованным DNS</span>

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

Когда дан и шифрованный DNS (`encrypted-dns-server` или псевдоним), оба
находятся в `dns.nameserver`: без маркеров записи `dns-server` идут
перед записями шифрованного DNS, и те и другие — после собственных
записей конфигурации.

#### <span class="concord-new-title">Указан только один</span>

```text
dns-server = 223.5.5.5, system
```

Когда дан только один, в `dns.nameserver` серверы этого ключа.
