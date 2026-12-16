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

| Name | Type | Default | Notes |
|---|---|---|---|
| `nameserver` | Server list or single value | Empty | DNS servers |
| `default-nameserver` | Server list or single value | Empty | Default DNS servers |
| `fake-ip-filter` | List or single value | Empty | The fake-ip filter list |
| `nameserver-policy` | Mapping | Empty | Domains to a server or server list |

Server forms are as in Surge's `[General]`: an IP (with optional
port, IPv6 in brackets), `system` / `syslib`, or a URL with
scheme `udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`,
`dhcp` or `rcode`. An address starting `h3://` counts as an
`https` address with `#h3=true`, and `system` / `syslib` as
`system://`.

The final order of the three list keys (`nameserver`,
`default-nameserver` and `fake-ip-filter`) is: by default this
list first and the profile's corresponding list after it; with
a `#!append` marker in a comment on the key's line, the
profile's list first and this list after it; with `#!replace`,
only this list remains. The marker sits in the comment on the
key's own line, as in `nameserver: #!append` above, which
places that list after the profile's `nameserver`.
`nameserver-policy` has no such marker semantics; its entries
join the profile's `nameserver-policy`.

## <span class="concord-new-field">DNS servers (nameserver)</span> {#nameserver}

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

## <span class="concord-new-field">Default DNS servers (default-nameserver)</span> {#default-nameserver}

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

## <span class="concord-new-field">Domains exempt from fake-ip (fake-ip-filter)</span> {#fake-ip-filter}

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

## <span class="concord-new-field">DNS servers per domain (nameserver-policy)</span> {#nameserver-policy}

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

## <span class="concord-new-field">Domain resolution mapping (hosts)</span> {#hosts}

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

An IP or alias domain, or a list of them: The domain resolves to these targets, in the profile's `hosts`.

`server:<DNS server>`: The domain's `nameserver-policy`; server forms as in `dns`.

`script:<script name>`: Resolved by that `dns` script.

With a list value, list order is target order. `server:` and
`script:` are prefixes on a single value, not mixed into a
target list.
