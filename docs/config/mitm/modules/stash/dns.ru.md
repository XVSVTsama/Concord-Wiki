# <span class="concord-new-title">Служба DNS</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#dns}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

Незаявленные ключи не изменяют существующую конфигурацию.

## <span class="concord-new-title">`1.1.1.1` / `system` / `tls://dns.example.com`</span> {#server-forms}

Адреса серверов поддерживают системный DNS, UDP, TCP, TLS, HTTPS, HTTP/3, QUIC, DHCP и локальные коды ответа:

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - 1.1.1.1:5353
    - "[2606:4700:4700::1111]"
    - system
    - syslib
    - udp://1.1.1.1
    - tcp://1.1.1.1
    - tls://dns.example.com
    - https://dns.example.com/dns-query
    - http://dns.example.com/dns-query
    - quic://dns.example.com
    - dhcp://eth0
    - rcode://success
    - h3://dns.example.com/dns-query
```

`system` использует системный DNS; DoH3 использует адрес HTTPS с добавленным в конце `#h3=true` (в YAML его нужно заключать в кавычки). `rcode://<code>` напрямую возвращает код ответа DNS и может перехватывать домены в `nameserver-policy`.

## <span class="concord-new-title">`#!append` / `#!replace`</span> {#list-order}

Для трёх ключей-списков (`nameserver`, `default-nameserver`, `fake-ip-filter`) порядок относительно соответствующего списка профиля задаёт завершающий комментарий-маркер в строке ключа, порядок внутри списка — как записано:

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

Без маркера этот список первый, список профиля после; с `#!append` список профиля первый, этот после; с `#!replace` остаётся только этот список. У `nameserver-policy` такой семантики маркера нет.

## <span class="concord-new-field">nameserver</span> {#nameserver}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

Тип: список серверов или одно значение, без него `dns.nameserver` профиля не меняется; попадает в `dns.nameserver` профиля, порядок задаёт маркер в строке ключа, см. выше.

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

Тип: список серверов или одно значение, без него `dns.default-nameserver` профиля не меняется; попадает в `dns.default-nameserver` профиля как серверы по умолчанию для разрешения доменов других DNS-серверов, семантика маркера и порядка — как у `nameserver`.

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

Тип: список или одно значение, один шаблон домена на элемент, без него `dns.fake-ip-filter` профиля не меняется; попадает в `dns.fake-ip-filter` профиля, совпавшие домены идут мимо fake-ip, каждый элемент входит в список как записан, в форме записей профиля, семантика маркера и порядка — как у `nameserver`.

## <span class="concord-new-field">nameserver-policy</span> {#nameserver-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

Тип: сопоставление доменов с сервером или списком серверов, без него записей серверов по доменам не добавляется; каждый элемент задаёт серверы разрешения своего домена и попадает в `dns.nameserver-policy` профиля, одно значение и список из одного элемента одинаковы, значения `server:` в [`hosts`](hosts.md#hosts) попадают туда же.
