# <span class="concord-new-title">DNS service and Hosts</span> <span class="concord-new-badge">✦ New in Concord</span> {#dns}

`dns` contains DNS servers, the fake-ip filter, and the server
for particular domains; `hosts` is a top-level key beside
`dns`, see [`hosts`](#hosts):

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

Server forms are as in Surge's `[General]`: an IP (with optional
port, IPv6 in brackets), `system` / `syslib`, or a URL with
scheme `udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`,
`dhcp` or `rcode`. An address starting `h3://` counts as an
`https` address with `#h3=true`, and `system` / `syslib` as
`system://`.

Each key is empty by default. The final order of the three list keys (`nameserver`, `default-nameserver` and `fake-ip-filter`) is decided by a marker in a comment on the key's line; `nameserver-policy` has no such marker semantics, and its entries join the profile's `nameserver-policy`.

## <span class="concord-new-title">`#!append`</span> {#append}

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
```

By default this list comes first and the profile's corresponding list after it; with `#!append`, the profile's list comes first and this list after it. The marker sits in the comment on the key's own line; above, that list goes after the profile's `nameserver`.

## <span class="concord-new-title">`#!replace`</span> {#replace}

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

`nameserver` lands in the profile's `dns.nameserver`; its
order against the profile's own list is set by the marker on
the key's line, as above. Order inside the list is as written.

## <span class="concord-new-field">default-nameserver</span> {#default-nameserver}

Type: server list or single value. Omitted: the profile's `dns.default-nameserver` is unchanged.

```yaml
dns:
  default-nameserver:
    - 223.5.5.5
```

`default-nameserver` lands in the profile's
`dns.default-nameserver`, the default servers used to resolve
other DNS servers' domain names. Marker and order semantics
are as for `nameserver`.

## <span class="concord-new-field">fake-ip-filter</span> {#fake-ip-filter}

Type: list or single value, each entry a domain pattern. Omitted: the profile's `dns.fake-ip-filter` is unchanged.

```yaml
dns:
  fake-ip-filter:
    - "*.example.com"
```

`fake-ip-filter` lands in the profile's `dns.fake-ip-filter`:
matching domains do not go through fake-ip. Marker and order
semantics are as for `nameserver`; each entry joins the list
as written, in the form of the profile's `fake-ip-filter`
entries.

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

Each `nameserver-policy` entry names the resolution servers
for that domain and lands in the profile's
`dns.nameserver-policy`; a single value and a one-entry list
are the same. The `server:` form under [`hosts`](#hosts)
lands in the same place.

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

The domain resolves to these targets, in the profile's `hosts`; the value is an IP, an alias domain, or a list of them, in list order.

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

With a list value, list order is target order. `server:` and
`script:` are prefixes on a single value, not mixed into a
target list.
