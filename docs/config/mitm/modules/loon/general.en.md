# <span class="concord-new-title">General configuration aliases and differences</span> <span class="concord-new-badge">✦ New in Concord</span> {#general-aliases}

The keys in `[General]` are as in Surge, with the aliases below; each
alias has the same meaning as the key it points to. Values are
comma-separated lists; an omitted key leaves the corresponding
configuration list unchanged.

| Alias | Same as |
|---|---|
| `doh-server`, `doh3-server`, `doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

A marker at the start of a list value decides where its entries sit
in the corresponding configuration list: `%INSERT%` before it,
`%APPEND%` after it; a list without a marker sits after the
corresponding configuration list.

### <span class="concord-new-title">DoH servers (doh-server)</span> {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
```

`doh-server` is the same as `encrypted-dns-server`; the value is a
list of encrypted DNS servers and the entries go into
`dns.nameserver`. Server forms are as for Surge's
`encrypted-dns-server`; `h3://…` is the form for an HTTP/3 DoH
server and enters `dns.nameserver` as an `https` entry with
`h3=true`. The marker decides where the entries sit relative to the
configuration's own entries in `dns.nameserver`.

### <span class="concord-new-title">DoH3 servers (doh3-server)</span> {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` is the same as `encrypted-dns-server`; the value is a
list of encrypted DNS servers and the entries go into
`dns.nameserver`. As with `doh-server`, an entry's scheme follows
its server form; the `h3://…` form enters `dns.nameserver` as an
`https` entry with `h3=true`.

### <span class="concord-new-title">DoQ servers (doq-server)</span> {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` is the same as `encrypted-dns-server`; the value is a
list of encrypted DNS servers and the entries go into
`dns.nameserver`. As with `doh-server`, an entry's scheme follows
its server form, such as `quic://…` for a DNS over QUIC server.

### <span class="concord-new-title">Routes bypassing TUN (bypass-tun)</span> {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` is the same as `tun-excluded-routes`; the value is a
list of CIDRs or single IPs and the entries go into
`tun.route-exclude-address`, the routes kept out of the TUN. A
single IP counts as a route for that host. The marker decides where
the entries sit relative to the configuration's own entries; without
a marker they sit after them.

### <span class="concord-new-title">Routes through TUN (include-tun)</span> {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` is the same as `tun-included-routes`; the value is a
list of CIDRs or single IPs and the entries go into
`tun.route-address`, the routes into the TUN. A single IP counts as
a route for that host. The entries sit after the corresponding
configuration list regardless of marker.

### <span class="concord-new-title">Domains returning real IPs (real-ip)</span> {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` is the same as `always-real-ip`; the value is a domain
list and the entries go into `dns.fake-ip-filter`; matched domains
return real IPs. The marker decides where the entries sit relative
to the configuration's own entries; without a marker they sit after
them.

### <span class="concord-new-title">Plain DNS servers (dns-server)</span> {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

The `dns-server` value is a list of plain DNS servers. When
encrypted DNS (`encrypted-dns-server` or an alias) is also given,
both are in `dns.nameserver`: without markers, the `dns-server`
entries come before the encrypted DNS entries and both sit after the
configuration's own entries. When only one is given,
`dns.nameserver` holds that key's servers.
