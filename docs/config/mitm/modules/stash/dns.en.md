# <span class="concord-new-title">DNS service</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#dns}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

Undeclared keys leave the existing configuration unchanged.

## <span class="concord-new-title">`1.1.1.1` / `system` / `tls://dns.example.com`</span> {#server-forms}

Server addresses support system DNS, UDP, TCP, TLS, HTTPS, HTTP/3, QUIC, DHCP, and local response codes:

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

`system` uses the system DNS; DoH3 uses an HTTPS address with `#h3=true` appended (quote it in YAML). `rcode://<code>` returns a DNS response code directly and can intercept domains in `nameserver-policy`.

## <span class="concord-new-title">`#!append` / `#!replace`</span> {#list-order}

For the three list keys (`nameserver`, `default-nameserver`, `fake-ip-filter`), order against the profile's corresponding list is decided by a trailing comment marker on the key line, and order within the list is the written order:

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

Unmarked, this list comes first and the profile's list after; with `#!append` the profile's list comes first and this list after; with `#!replace` only this list remains. `nameserver-policy` carries no such marker semantics.

## <span class="concord-new-field">nameserver</span> {#nameserver}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

Type: server list or single value, omitted leaving the profile's `dns.nameserver` unchanged; it lands in the profile's `dns.nameserver`, order decided by the key-line marker, above.

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

Type: server list or single value, omitted leaving the profile's `dns.default-nameserver` unchanged; it lands in the profile's `dns.default-nameserver` as the default servers used to resolve other DNS server domains, marker and order semantics as for `nameserver`.

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

Type: list or single value, one domain pattern per item, omitted leaving the profile's `dns.fake-ip-filter` unchanged; it lands in the profile's `dns.fake-ip-filter`, matching domains bypassing fake-ip, each item entering the list as written in the profile's entry form, marker and order semantics as for `nameserver`.

## <span class="concord-new-field">nameserver-policy</span> {#nameserver-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

Type: mapping of domains to a server or server list, omitted adding no per-domain server entries; each item names the resolution servers for its domain and lands in the profile's `dns.nameserver-policy`, a single value and a one-item list being the same, and `server:` values in [`hosts`](hosts.md#hosts) land in the same place.
