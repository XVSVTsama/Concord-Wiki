# <span class="concord-new-title">General configuration aliases and differences</span> <span class="concord-new-badge">✦ New in Concord</span> {#general-aliases}

The keys in `[General]` are as in Surge, with the aliases below; each
alias has the same meaning as the key it points to. Values are
comma-separated lists; an omitted key leaves the corresponding
configuration list unchanged.

### <span class="concord-new-title">%INSERT%</span> {#insert}

```text
real-ip = %INSERT% *.example.com
```

The marker sits at the start of the list value. `%INSERT%` entries sit
before the corresponding configuration list.

### <span class="concord-new-title">%APPEND%</span> {#append}

```text
real-ip = %APPEND% *.example.com
```

The marker sits at the start of the list value. `%APPEND%` entries sit
after the corresponding configuration list.

### <span class="concord-new-title">No marker</span> {#no-marker}

```text
real-ip = *.example.com
```

A list without a marker sits after the corresponding configuration list.

### <span class="concord-new-title">doh-server</span> {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
```

`doh-server` is the same as `encrypted-dns-server`. The value is a list
of encrypted DNS servers and the entries go into `dns.nameserver`.

#### <span class="concord-new-title">h3://…</span>

```text
doh-server = h3://dns.example.com/dns-query
```

Server forms are as for Surge's `encrypted-dns-server`. `h3://…` is the
form for an HTTP/3 DoH server and enters `dns.nameserver` as an `https`
entry with `h3=true`.

#### <span class="concord-new-title">Position</span>

```text
doh-server = %INSERT% https://dns.example.com/dns-query
doh-server = %APPEND% https://dns.example.com/dns-query
```

The marker decides where the entries sit relative to the configuration's
own entries in `dns.nameserver`.

### <span class="concord-new-title">doh3-server</span> {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` is the same as `encrypted-dns-server`. The value is a list
of encrypted DNS servers and the entries go into `dns.nameserver`.

#### <span class="concord-new-title">h3://…</span>

```text
doh3-server = h3://dns.example.com/dns-query
```

As with `doh-server`, an entry's scheme follows its server form. The
`h3://…` form enters `dns.nameserver` as an `https` entry with
`h3=true`.

### <span class="concord-new-title">doq-server</span> {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` is the same as `encrypted-dns-server`. The value is a list
of encrypted DNS servers and the entries go into `dns.nameserver`.

#### <span class="concord-new-title">quic://…</span>

```text
doq-server = quic://dns.example.com
```

As with `doh-server`, an entry's scheme follows its server form, such as
`quic://…` for a DNS over QUIC server.

### <span class="concord-new-title">bypass-tun</span> {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` is the same as `tun-excluded-routes`. The value is a list
of CIDRs or single IPs and the entries go into
`tun.route-exclude-address`, the routes kept out of the TUN. A single IP
counts as a route for that host.

#### <span class="concord-new-title">Position</span>

```text
bypass-tun = %INSERT% 192.168.0.0/16
bypass-tun = %APPEND% 192.168.0.0/16
```

The marker decides where the entries sit relative to the configuration's
own entries. Without a marker they sit after them.

### <span class="concord-new-title">include-tun</span> {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` is the same as `tun-included-routes`. The value is a list
of CIDRs or single IPs and the entries go into `tun.route-address`, the
routes into the TUN. A single IP counts as a route for that host.

#### <span class="concord-new-title">Position</span>

```text
include-tun = %INSERT% 10.0.0.0/8
include-tun = %APPEND% 10.0.0.0/8
```

The entries sit after the corresponding configuration list regardless of
marker.

### <span class="concord-new-title">real-ip</span> {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` is the same as `always-real-ip`; the value is a domain
list and the entries go into `dns.fake-ip-filter`; matched domains
return real IPs. The marker decides where the entries sit relative
to the configuration's own entries; without a marker they sit after
them.

### <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

The `dns-server` value is a list of plain DNS servers.

#### <span class="concord-new-title">With encrypted DNS</span>

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

When encrypted DNS (`encrypted-dns-server` or an alias) is also given,
both are in `dns.nameserver`: without markers, the `dns-server` entries
come before the encrypted DNS entries and both sit after the
configuration's own entries.

#### <span class="concord-new-title">Only one given</span>

```text
dns-server = 223.5.5.5, system
```

When only one is given, `dns.nameserver` holds that key's servers.
