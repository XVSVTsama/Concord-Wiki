# <span class="concord-new-title">General settings</span> <span class="concord-new-badge">✦ New in Concord</span> {#general}

This section contains network setting keys such as DNS
servers, proxy bypass, and TUN routes. Omitting a key leaves
the corresponding configuration list unchanged. Key names are
case-insensitive, and values are comma-separated lists.

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

| Key (value type) | Notes |
|---|---|
| `force-http-engine-hosts` (host list) | Matched plaintext HTTP goes through the HTTP engine; TLS is not decrypted |
| `dns-server` (DNS server list) | Plaintext DNS servers |
| `encrypted-dns-server` (DNS server list) | Encrypted DNS servers |
| `skip-proxy` (domain list) | Proxy bypass list |
| `tun-excluded-routes` (CIDR list) | Routes kept out of the TUN |
| `tun-included-routes` (CIDR list) | Routes put into the TUN |
| `always-real-ip` (domain list) | Fake-ip filter list; matched domains return real IPs |

Except for `force-http-engine-hosts` and
`tun-included-routes`, the marker at the start of the value
decides where the module list sits in the corresponding
configuration list:

`%INSERT%` goes before the corresponding configuration list,
`%APPEND%` after it, and no marker replaces it.

For a key written on multiple lines, a later `%INSERT%`
line's entries go before earlier entries and a later
`%APPEND%` line's entries go after them; with a later
unmarked line, the final list is that line's entries and
earlier entries no longer appear.

Each entry of `dns-server` and `encrypted-dns-server` has
the same forms:

| Form | Notes |
|---|---|
| `223.5.5.5`, `223.5.5.5:5353` | An IP, optionally with a port |
| `[fd7a::1]`, `[fd7a::1]:5353` | IPv6 in square brackets, optionally with a port |
| `system`, `syslib` | System DNS |
| `udp://…`, `tcp://…`, `tls://…`, `https://…`, `http://…`, `quic://…`, `system://…`, `dhcp://…`, `rcode://…` | A URL with that scheme |

## <span class="concord-new-field">Hosts forced through the HTTP engine (force-http-engine-hosts)</span> {#force-http-engine-hosts}

```text
[General]
force-http-engine-hosts = *.example.com, -ads.example.com
```

A host list with the host syntax of the configuration's
`hostname` ([MITM](../../index.md#hostname-语法)), including
`*` and `?` wildcards, `-` exclusions, and `:port` suffixes.
Matched plaintext HTTP goes through the HTTP engine and TLS
is not decrypted; this list is independent of `[MITM]`'s
`hostname`. Omitting the key means no host goes through the
HTTP engine on its account. A leading `%INSERT%` or
`%APPEND%` does not change the position; entries accumulate
in line order, and entries from multiple lines are all kept.

## <span class="concord-new-field">Plain DNS servers (dns-server)</span> {#dns-server}

```text
[General]
dns-server = 223.5.5.5, system
```

A DNS server list; each entry has the forms in the table at
the head of this page. Given on its own, the entries land in
the configuration's `dns.nameserver` by their marker:
`%INSERT%` before the configuration list, `%APPEND%` after
it, and no marker replacing it. Omitting the key leaves both
`dns.nameserver` and `dns.default-nameserver` unchanged.

Given together with `encrypted-dns-server`, the final
`dns.nameserver` holds the `encrypted-dns-server` servers,
and this key's plaintext IP and `system` entries land in
`dns.default-nameserver`, their marker deciding the position
relative to the configuration's `dns.default-nameserver`;
entries in URL form do not enter that list.

## <span class="concord-new-field">Encrypted DNS servers (encrypted-dns-server)</span> {#encrypted-dns-server}

```text
[General]
encrypted-dns-server = https://dns.example.com/dns-query
```

A DNS server list; each entry has the same forms as
[`dns-server`](#dns-server). The entries land in the
configuration's `dns.nameserver` by their marker: `%INSERT%`
before the configuration list, `%APPEND%` after it, and no
marker replacing it. Omitting the key leaves
`dns.nameserver` unchanged. Given together with
`dns-server`, `dns.nameserver` holds this key's servers and
the plaintext IP and `system` entries of `dns-server` land
in `dns.default-nameserver`.

## <span class="concord-new-field">Proxy bypass list (skip-proxy)</span> {#skip-proxy}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

A domain list: entries of the proxy bypass list. The entries
go before or after the configuration's proxy bypass list by
their marker, and with no marker they replace that list.
Omitting the key leaves the configuration's proxy bypass list
unchanged. This key and `always-real-ip` are independent
lists: this one decides which domains bypass the proxy,
`always-real-ip` which domains return real IPs.

## <span class="concord-new-field">Routes excluded from TUN (tun-excluded-routes)</span> {#tun-excluded-routes}

```text
[General]
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

A CIDR list; each entry is a CIDR or a single IP, a single
IP counting as that address's host route. The entries land
in the configuration's `tun.route-exclude-address`, before
or after the configuration list by their marker, and with no
marker they replace it. Omitting the key leaves
`tun.route-exclude-address` unchanged. Given together with
`tun-included-routes`, the two keys' entries enter their own
configuration lists.

## <span class="concord-new-field">Routes included in TUN (tun-included-routes)</span> {#tun-included-routes}

```text
[General]
tun-included-routes = 192.168.1.100/32
```

A CIDR list; each entry is a CIDR or a single IP, a single
IP counting as that address's host route. The entries follow
the configuration's `tun.route-address`; a leading
`%INSERT%` or `%APPEND%` does not change the position, and
entries from multiple lines accumulate in line order.
Omitting the key leaves `tun.route-address` unchanged.

## <span class="concord-new-field">Domains returning real IPs (always-real-ip)</span> {#always-real-ip}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

A domain list whose entries land in the configuration's
`dns.fake-ip-filter`: matched domains return real IPs. The
entries go before or after the configuration's
`dns.fake-ip-filter` by their marker, and with no marker
they replace it. Omitting the key leaves
`dns.fake-ip-filter` unchanged. This key decides only the
fake-ip filter; it does not change the servers in
`dns.nameserver`.
