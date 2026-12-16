# <span class="concord-new-title">General settings</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#general}

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
DNS-SERVER = 223.5.5.5, system
```

Network setting keys such as DNS servers, proxy bypass and TUN routes; key names are case-insensitive and an omitted key leaves the corresponding configuration list unchanged; the marker at the start of the value decides the module list's position in the corresponding configuration list (`%INSERT%` before, `%APPEND%` after, no marker replaces, except `force-http-engine-hosts` and `tun-included-routes`), and for repeated lines of one key a later `%INSERT%` line's entries come before earlier ones, a later `%APPEND%` line's after, and a later unmarked line becomes the final list.

## <span class="concord-new-title">%INSERT%</span> {#insert}

```text
skip-proxy = %INSERT% localhost, *.local
```

Entries come before the corresponding configuration list.

## <span class="concord-new-title">%APPEND%</span> {#append}

```text
always-real-ip = %APPEND% *.example.com
```

Entries come after the corresponding configuration list.

## <span class="concord-new-title">force-http-engine-hosts</span> {#force-http-engine-hosts}

```text
force-http-engine-hosts = *.example.com, -ads.example.com
force-http-engine-hosts = %APPEND% cdn?.example.com, api.example.com:8080
```

A host list (host syntax as in the configuration's `hostname`, [MITM](../../index.md#hostname-语法), a separate list from `[MITM]` `hostname`); matching plain HTTP goes through the HTTP engine and TLS is not decrypted, the leading marker does not change the position, entries accumulate in line order, and when omitted no host goes through the HTTP engine on this account.

## <span class="concord-new-title">dns-server</span> {#dns-server}

```text
dns-server = 223.5.5.5
dns-server = 223.5.5.5:5353
dns-server = [fd7a::1]:5353
dns-server = system, syslib
dns-server = udp://…, tcp://…, tls://…, https://…, http://…, quic://…, system://…, dhcp://…, rcode://…
```

A list of DNS servers (`system` and `syslib` are the system DNS, the rest are URLs of the corresponding scheme); given alone, entries go into the configuration `dns.nameserver` by their leading marker, and given together with `encrypted-dns-server`, `dns.nameserver` holds the latter's servers while this key's plain-IP and `system` entries go into `dns.default-nameserver` by their marker and URL entries do not enter that list, both lists unchanged when omitted.

## <span class="concord-new-title">encrypted-dns-server</span> {#encrypted-dns-server}

```text
encrypted-dns-server = https://dns.example.com/dns-query
```

A list of DNS servers, each entry written as in [`dns-server`](#dns-server), entries going into the configuration `dns.nameserver` by their leading marker.

## <span class="concord-new-title">skip-proxy</span> {#skip-proxy}

```text
skip-proxy = %INSERT% localhost, *.local
```

A list of domains, entries of the proxy bypass list, a separate list from `always-real-ip`.

## <span class="concord-new-title">tun-excluded-routes</span> {#tun-excluded-routes}

```text
tun-excluded-routes = %APPEND% 192.168.0.0/16, 10.0.0.1
```

A CIDR list (each item a CIDR or a single IP, a single IP counting as a host route), entries going into the configuration `tun.route-exclude-address`.

## <span class="concord-new-title">tun-included-routes</span> {#tun-included-routes}

```text
tun-included-routes = 192.168.1.100/32
tun-included-routes = %APPEND% 192.168.2.10
```

A CIDR list (each item a CIDR or a single IP, a single IP counting as a host route), entries coming after the configuration `tun.route-address`, the leading marker not changing the position, repeated lines accumulating in line order.

## <span class="concord-new-title">always-real-ip</span> {#always-real-ip}

```text
always-real-ip = %APPEND% *.example.com
```

A list of domains, entries going into the configuration `dns.fake-ip-filter`, matching domains returning the real IP; it decides only the fake-ip filter and does not change the `dns.nameserver` servers.
