# <span class="concord-new-title">DNS service and Hosts</span> <span class="concord-new-badge">✦ New in Concord</span> {#dns}

## <span class="concord-new-title">`dns`</span> {#dns-key}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

`dns` contains DNS servers, the fake-ip filter, and the server for particular domains.

## <span class="concord-new-title">`hosts`</span> {#hosts-key}

```yaml
hosts:
  api.example.com: 203.0.113.10
```

`hosts` is a top-level key beside `dns`, see [`hosts`](#hosts):

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

## <span class="concord-new-title">Server forms</span> {#server-forms}

Server forms are as in Surge's `[General]`.

### <span class="concord-new-title">IP</span> {#server-ip}

```yaml
dns:
  nameserver:
    - 1.1.1.1
```

A server may be an IP.

### <span class="concord-new-title">IP with port</span> {#server-ip-port}

```yaml
dns:
  nameserver:
    - 1.1.1.1:5353
```

An IP may carry a port.

### <span class="concord-new-title">IPv6</span> {#server-ipv6}

```yaml
dns:
  nameserver:
    - "[2606:4700:4700::1111]"
```

IPv6 goes in brackets.

### <span class="concord-new-title">`system` / `syslib`</span> {#server-system}

```yaml
dns:
  nameserver:
    - system
    - syslib
```

`system` / `syslib` counts as `system://`.

### <span class="concord-new-title">`udp://`</span> {#server-udp}

```yaml
dns:
  nameserver:
    - udp://1.1.1.1
```

A server may be a URL with scheme `udp`.

### <span class="concord-new-title">`tcp://`</span> {#server-tcp}

```yaml
dns:
  nameserver:
    - tcp://1.1.1.1
```

A server may be a URL with scheme `tcp`.

### <span class="concord-new-title">`tls://`</span> {#server-tls}

```yaml
dns:
  nameserver:
    - tls://dns.example.com
```

A server may be a URL with scheme `tls`.

### <span class="concord-new-title">`https://`</span> {#server-https}

```yaml
dns:
  nameserver:
    - https://dns.example.com/dns-query
```

A server may be a URL with scheme `https`.

### <span class="concord-new-title">`http://`</span> {#server-http}

```yaml
dns:
  nameserver:
    - http://dns.example.com/dns-query
```

A server may be a URL with scheme `http`.

### <span class="concord-new-title">`quic://`</span> {#server-quic}

```yaml
dns:
  nameserver:
    - quic://dns.example.com
```

A server may be a URL with scheme `quic`.

### <span class="concord-new-title">`system://`</span> {#server-system-url}

```yaml
dns:
  nameserver:
    - system://
```

A server may be a URL with scheme `system`.

### <span class="concord-new-title">`dhcp://`</span> {#server-dhcp}

```yaml
dns:
  nameserver:
    - dhcp://
```

A server may be a URL with scheme `dhcp`.

### <span class="concord-new-title">`rcode://`</span> {#server-rcode}

```yaml
dns:
  nameserver:
    - rcode://
```

A server may be a URL with scheme `rcode`.

### <span class="concord-new-title">`h3://`</span> {#server-h3}

```yaml
dns:
  nameserver:
    - h3://dns.example.com/dns-query
```

An address starting `h3://` counts as an `https` address with `#h3=true`.

Each key is empty by default.

## <span class="concord-new-title">List order</span> {#list-order}

```yaml
dns:
  nameserver:
    - 1.1.1.1
  default-nameserver:
    - 223.5.5.5
  fake-ip-filter:
    - "*.example.com"
```

The final order of the three list keys is decided by a marker in a comment on the key's line. The order forms are in the three sections below.

### <span class="concord-new-title">`nameserver-policy`</span> {#list-order-policy}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
```

`nameserver-policy` has no such marker semantics. Its entries join the profile's `nameserver-policy`.

## <span class="concord-new-title">`#!append`</span> {#append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

### <span class="concord-new-title">No marker</span> {#order-default}

```yaml
dns:
  nameserver:
    - 1.1.1.1
```

By default this list comes first and the profile's corresponding list after it.

### <span class="concord-new-title">Order with `#!append`</span> {#order-append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

With `#!append`, the profile's list comes first and this list after it. The marker sits in the comment on the key's own line; above, that list goes after the profile's `nameserver`.

## <span class="concord-new-title">`#!replace`</span> {#replace}

```yaml
dns:
  nameserver: #!replace
    - 1.1.1.1
```

### <span class="concord-new-title">Order with `#!replace`</span> {#order-replace}

```yaml
dns:
  nameserver: #!replace
    - 1.1.1.1
```

With `#!replace`, only this list remains.

## <span class="concord-new-field">nameserver</span> {#nameserver}

Type: server list or single value. Omitted: the profile's `dns.nameserver` is unchanged.

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

`nameserver` lands in the profile's `dns.nameserver`; its order against the profile's own list is set by the marker on the key's line, as above.

### <span class="concord-new-title">Order inside the list</span> {#nameserver-inner-order}

```yaml
dns:
  nameserver:
    - 1.1.1.1
    - https://dns.example.com/dns-query
```

Order inside the list is as written.

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

Type: server list or single value. Omitted: the profile's `dns.default-nameserver` is unchanged.

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

`default-nameserver` lands in the profile's `dns.default-nameserver`, the default servers used to resolve other DNS servers' domain names.

### <span class="concord-new-title">Marker and order</span> {#default-nameserver-order}

```yaml
dns:
  default-nameserver: #!append
    - 223.5.5.5
```

Marker and order semantics are as for `nameserver`.

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

Type: list or single value, each entry a domain pattern. Omitted: the profile's `dns.fake-ip-filter` is unchanged.

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

`fake-ip-filter` lands in the profile's `dns.fake-ip-filter`: matching domains do not go through fake-ip.

### <span class="concord-new-title">Marker and order</span> {#fake-ip-filter-order}

```yaml
dns:
  fake-ip-filter: #!append
    - "*.example.com"
```

Marker and order semantics are as for `nameserver`.

### <span class="concord-new-title">Form of each entry</span> {#fake-ip-filter-entry}

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

Each entry joins the list as written, in the form of the profile's `fake-ip-filter` entries.

## <span class="concord-new-field">nameserver-policy</span> {#nameserver-policy}

Type: mapping, domains to a server or server list. Omitted: no per-domain server entries join.

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
    internal.example.com:
      - 10.0.0.53
      - 10.0.0.54
```

Each `nameserver-policy` entry names the resolution servers for that domain and lands in the profile's `dns.nameserver-policy`.

### <span class="concord-new-title">Single value and one-entry list</span> {#nameserver-policy-single}

```yaml
dns:
  nameserver-policy:
    example.com: 8.8.8.8
```

A single value and a one-entry list are the same.

### <span class="concord-new-title">`server:` under `hosts`</span> {#nameserver-policy-hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

The `server:` form under [`hosts`](#hosts) lands in the same place.

## <span class="concord-new-field">hosts</span> {#hosts}

`hosts` maps domains to resolution targets, with one target or
a list of targets as the value:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

Type: mapping, domains (wildcards such as `*` allowed) to a target or target list. Omitted: the profile's `hosts` is unchanged.

### <span class="concord-new-title">`api.example.com: 203.0.113.10`</span> {#hosts-ip}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

The domain resolves to these targets, in the profile's `hosts`.

#### <span class="concord-new-title">IP, alias domain and list</span> {#hosts-target-forms}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

The value is an IP, an alias domain, or a list of them. List order is target order.

### <span class="concord-new-title">`internal.example.com: server:1.1.1.1`</span> {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

The domain's `nameserver-policy`; server forms as in `dns`.

### <span class="concord-new-title">`internal.example.com: script:clean`</span> {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

Resolved by that `dns` script; the script name follows `script:`.

### <span class="concord-new-title">List order</span> {#hosts-list-order}

```yaml
hosts:
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

With a list value, list order is target order.

### <span class="concord-new-title">`server:` / `script:` prefixes</span> {#hosts-prefix-forms}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

`server:` and `script:` are prefixes on a single value, not mixed into a target list.