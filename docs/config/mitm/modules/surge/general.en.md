# <span class="concord-new-title">General settings</span> <span class="concord-new-badge">✦ New in Concord</span> {#general}

This section contains network setting keys such as DNS servers, proxy bypass, and TUN routes.

Omitting a key leaves the corresponding configuration list unchanged.

Key names are case-insensitive, and values are comma-separated lists.

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
DNS-SERVER = 223.5.5.5, system
```

### <span class="concord-new-title">Leading marker and position</span>

```text
[General]
skip-proxy = %INSERT% localhost, *.local
always-real-ip = %APPEND% *.example.com
DNS-SERVER = 223.5.5.5, system
```

The marker at the start of the value decides where the module list sits in the corresponding configuration list.

With no marker, the module list replaces the configuration list, as in the `DNS-SERVER` line above.

The leading marker does not decide the position for these exception keys:

- `force-http-engine-hosts`
- `tun-included-routes`

### <span class="concord-new-title">A key on multiple lines</span>

```text
[General]
skip-proxy = %INSERT% a.example.com
skip-proxy = %INSERT% b.example.com
skip-proxy = %APPEND% c.example.com
skip-proxy = %APPEND% d.example.com
```

A later `%INSERT%` line's entries go before earlier entries.

A later `%APPEND%` line's entries go after earlier entries.

With a later unmarked line, the final list is that line's entries and earlier entries no longer appear.

## <span class="concord-new-title">%INSERT%</span> {#insert}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

The entries go before the corresponding configuration list.

## <span class="concord-new-title">%APPEND%</span> {#append}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

The entries go after the corresponding configuration list.

## <span class="concord-new-title">force-http-engine-hosts</span> {#force-http-engine-hosts}

```text
[General]
force-http-engine-hosts = *.example.com, -ads.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com, api.example.com:8080
```

A host list with the host syntax of the configuration's `hostname` ([MITM](../../index.md#hostname-语法)).

The host syntax includes `*` and `?` wildcards, `-` exclusions, and `:port` suffixes.

### <span class="concord-new-title">Matches</span>

Matched plaintext HTTP goes through the HTTP engine and TLS is not decrypted.

This list is independent of `[MITM]`'s `hostname`.

### <span class="concord-new-title">Omitted</span>

Omitting the key means no host goes through the HTTP engine on its account.

### <span class="concord-new-title">Markers and multiple lines</span>

```text
[General]
force-http-engine-hosts = *.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com
```

A leading `%INSERT%` or `%APPEND%` does not change the position.

Entries accumulate in line order, and entries from multiple lines are all kept.

## <span class="concord-new-title">dns-server</span> {#dns-server}

```text
[General]
dns-server = 223.5.5.5, system
```

A DNS server list.

### <span class="concord-new-title">Entry forms</span>

```text
[General]
dns-server = 223.5.5.5
dns-server = 223.5.5.5:5353
dns-server = [fd7a::1]
dns-server = [fd7a::1]:5353
dns-server = system, syslib
dns-server = udp://…, tcp://…, tls://…, https://…, http://…, quic://…, system://…, dhcp://…, rcode://…
```

An IP may carry a port. IPv6 goes in square brackets and may carry a port.

`system` and `syslib` are the system DNS. The rest are URLs with that scheme.

### <span class="concord-new-title">Given on its own</span>

```text
[General]
dns-server = %INSERT% 223.5.5.5
dns-server = %APPEND% 223.5.5.5
dns-server = 223.5.5.5
```

Given on its own, the entries land in the configuration's `dns.nameserver` by their marker.

`%INSERT%` goes before the configuration list, `%APPEND%` after it.

No marker replaces the configuration list.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves both `dns.nameserver` and `dns.default-nameserver` unchanged.

### <span class="concord-new-title">Given together with `encrypted-dns-server`</span>

```text
[General]
dns-server = 223.5.5.5, system, https://dns.example.com/dns-query
encrypted-dns-server = https://dns.example.com/dns-query
```

The final `dns.nameserver` holds the `encrypted-dns-server` servers.

This key's plaintext IP and `system` entries land in `dns.default-nameserver`.

Their marker decides the position relative to the configuration's `dns.default-nameserver`.

Entries in URL form do not enter that list.

## <span class="concord-new-title">encrypted-dns-server</span> {#encrypted-dns-server}

```text
[General]
encrypted-dns-server = https://dns.example.com/dns-query
```

A DNS server list; each entry has the same forms as [`dns-server`](#dns-server).

### <span class="concord-new-title">Position</span>

```text
[General]
encrypted-dns-server = %INSERT% https://dns.example.com/dns-query
encrypted-dns-server = %APPEND% https://dns.example.com/dns-query
encrypted-dns-server = https://dns.example.com/dns-query
```

The entries land in the configuration's `dns.nameserver` by their marker.

`%INSERT%` goes before the configuration list, `%APPEND%` after it.

No marker replaces the configuration list.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves `dns.nameserver` unchanged.

### <span class="concord-new-title">Given together with `dns-server`</span>

`dns.nameserver` holds this key's servers.

The plaintext IP and `system` entries of `dns-server` land in `dns.default-nameserver`.

## <span class="concord-new-title">skip-proxy</span> {#skip-proxy}

```text
[General]
skip-proxy = %INSERT% localhost, *.local
```

A domain list: entries of the proxy bypass list.

### <span class="concord-new-title">Position</span>

```text
[General]
skip-proxy = %INSERT% localhost, *.local
skip-proxy = %APPEND% *.example.com
skip-proxy = localhost, *.local
```

The entries go before or after the configuration's proxy bypass list by their marker.

With no marker they replace that list.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves the configuration's proxy bypass list unchanged.

### <span class="concord-new-title">With `always-real-ip`</span>

This key and `always-real-ip` are independent lists.

This one decides which domains bypass the proxy, `always-real-ip` which domains return real IPs.

## <span class="concord-new-title">tun-excluded-routes</span> {#tun-excluded-routes}

```text
[General]
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

A CIDR list; each entry is a CIDR or a single IP.

A single IP counts as that address's host route.

### <span class="concord-new-title">Position</span>

```text
[General]
tun-excluded-routes = %INSERT% 192.168.0.0/16
tun-excluded-routes = %APPEND% 192.168.0.0/16
tun-excluded-routes = 192.168.0.0/16
```

The entries land in the configuration's `tun.route-exclude-address`.

They go before or after the configuration list by their marker, and with no marker they replace it.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves `tun.route-exclude-address` unchanged.

### <span class="concord-new-title">Given together with `tun-included-routes`</span>

The two keys' entries enter their own configuration lists.

## <span class="concord-new-title">tun-included-routes</span> {#tun-included-routes}

```text
[General]
tun-included-routes = 192.168.1.100/32
tun-included-routes = %APPEND% 192.168.2.10
```

A CIDR list; each entry is a CIDR or a single IP.

A single IP counts as that address's host route.

### <span class="concord-new-title">Position and multiple lines</span>

The entries follow the configuration's `tun.route-address`.

A leading `%INSERT%` or `%APPEND%` does not change the position.

Entries from multiple lines accumulate in line order.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves `tun.route-address` unchanged.

## <span class="concord-new-title">always-real-ip</span> {#always-real-ip}

```text
[General]
always-real-ip = %APPEND% *.example.com
```

A domain list whose entries land in the configuration's `dns.fake-ip-filter`.

Matched domains return real IPs.

### <span class="concord-new-title">Position</span>

```text
[General]
always-real-ip = %INSERT% *.example.com
always-real-ip = %APPEND% *.example.com
always-real-ip = *.example.com
```

The entries go before or after the configuration's `dns.fake-ip-filter` by their marker.

With no marker they replace it.

### <span class="concord-new-title">Omitted</span>

Omitting the key leaves `dns.fake-ip-filter` unchanged.

### <span class="concord-new-title">Scope</span>

This key decides only the fake-ip filter; it does not change the servers in `dns.nameserver`.
