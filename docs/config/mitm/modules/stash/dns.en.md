# DNS service {#dns}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

The module handles only the `nameserver`, `default-nameserver`, `fake-ip-filter`, and `nameserver-policy` keys below; other keys are ignored, and undeclared keys do not modify the existing configuration.

## Server addresses {#server-forms}

Server addresses support bare IPv4/IPv6 (IPv4 may include a port; IPv6 with a port uses brackets), `system`, `syslib`, various transports with a scheme prefix, as well as `h3://` and local response-code forms:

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

Except for `h3://`, a scheme-prefixed form requires the content after `://` to be non-empty and free of whitespace. Bare `system` or `syslib` is normalized to `system://`. At runtime, `dhcp://` is treated as system DNS: it does not start a DHCP client and does not bind the specified interface. `h3://` is converted to `https://...`: `#h3=true` is appended when there is no fragment, and `&h3=true` when a fragment already exists. `rcode://<code>` directly returns the corresponding DNS response code and can be used in `nameserver-policy` to intercept domains.

## List order {#list-order}

For the three list keys `nameserver`, `default-nameserver`, and `fake-ip-filter`, a `#!replace` / `#!append` comment at the end of the key's line decides how the list is combined with the target configuration's list; the written order of elements within the list stays unchanged:

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

Without a marker, this list comes before the configuration's existing list; with `#!append`, it comes after the existing list; with `#!replace`, only this list remains. `nameserver-policy` does not take part in this list combination.

## nameserver {#nameserver}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

Type: DNS server list; a single server may also be written; when omitted, the target configuration's `dns.nameserver` stays unchanged. These values are written to `dns.nameserver`, and their placement relative to the existing list is decided by the key-line marker, as above.

## default-nameserver {#default-nameserver}

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

Type: server list or single value; when omitted, the target configuration's `dns.default-nameserver` stays unchanged. It is written to `dns.default-nameserver` and is the default server list used to resolve the domain names of other DNS servers. The final list must not be empty, and each entry must be a bare IP, with `system` as the exception; the key-line marker has the same effect as for `nameserver`.

## fake-ip-filter {#fake-ip-filter}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

Type: list or single value, each item a domain matcher; when omitted, the target configuration's `dns.fake-ip-filter` stays unchanged. Entries enter `dns.fake-ip-filter` as written, with the same key-line marker and ordering rules as `nameserver`. An entry may use a `geosite:` or `rule-set:` prefix, after which several names may be separated by commas; ordinary entries are parsed as domain patterns. How a match is handled depends on the existing `fake-ip-filter-mode`: `blacklist` uses real-IP, `whitelist` uses fake-IP, and `rule` is decided by the rule action in the entry. This module only modifies the list and does not set the mode.

## nameserver-policy {#nameserver-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

Type: mapping; a key may be an exact domain, a wildcard domain, `geosite:`, or `rule-set:`, and the value is one DNS server or a server list. When one key maps to several servers, they are queried concurrently and the first available answer is used; multiple names may also be listed in one key separated by commas.
