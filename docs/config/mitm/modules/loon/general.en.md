# General configuration aliases and differences {#general-aliases}

`[General]` handles only the network-related keys listed on this page, converting them into DNS, routing, or fake-ip settings in the configuration; keys that do not appear keep the configuration's original values. When merging into configuration lists, `%INSERT%` and `%APPEND%` decide whether entries go in front or behind, and under Loon lists without a marker append by default after the configuration's own entries.

### %INSERT% {#insert}

```text
real-ip = %INSERT% *.example.com
```

After the `%INSERT%` marker is removed, entries are inserted at the beginning of the corresponding configuration list, before the configuration's original entries.

### %APPEND% {#append}

```text
real-ip = %APPEND% *.example.com
```

Entries with `%APPEND%` are placed at the end of the corresponding configuration list.

### No marker {#no-marker}

```text
real-ip = *.example.com
```

Under Loon, lists without a marker are likewise treated as appended, with entries placed after the configuration's own entries.

### doh-server {#doh-server}

```text
doh-server = https://dns.example.com/dns-query
doh-server = h3://dns.example.com/dns-query
```

`doh-server` is synonymous with `encrypted-dns-server`, and entries go into `dns.nameserver`. `h3://` denotes a DoH server using HTTP/3 and is converted to an `https://` entry with the `h3=true` parameter when written to the configuration.

### doh3-server {#doh3-server}

```text
doh3-server = h3://dns.example.com/dns-query
```

`doh3-server` also belongs to encrypted DNS, has the same effect as `doh-server`, and entries go into `dns.nameserver`.

### doq-server {#doq-server}

```text
doq-server = quic://dns.example.com
```

`doq-server` is equivalent to `encrypted-dns-server`, accepts DNS over QUIC server addresses in `quic://…` form, and writes them to `dns.nameserver`.

### bypass-tun {#bypass-tun}

```text
bypass-tun = 192.168.0.0/16
```

`bypass-tun` is an alias for `tun-excluded-routes`, and entries are written to `tun.route-exclude-address`; when a single address is written, it is expanded into a /32 or /128 route for that host.

### include-tun {#include-tun}

```text
include-tun = 10.0.0.0/8
```

`include-tun` corresponds to `tun-included-routes`, and entries are added to `tun.route-address`; a single IP is likewise expanded to /32 or /128. Entries of this key always come after the configuration list, and the marker does not affect the position.

### real-ip {#real-ip}

```text
real-ip = *.example.com
```

`real-ip` is the same as `always-real-ip`, and entries are written to `dns.fake-ip-filter`; matching domains return the real IP and do not use the fake-ip address.

### dns-server {#dns-server}

```text
dns-server = 223.5.5.5, system
doh-server = https://dns.example.com/dns-query
```

The value of `dns-server` is a comma-separated list of DNS servers; items may be IP addresses or `system`/`syslib`, and may carry protocol prefixes such as `udp://`, `tls://`, or `https://`; `h3://` is likewise converted to an `https://` entry with `h3=true`.

When it appears together with encrypted DNS (`encrypted-dns-server` and its aliases `doh-server`, `doh3-server`, `doq-server`), the two merge into `dns.nameserver`: without a marker, entries of this key come first, followed by encrypted DNS entries, and both come after the configuration's original entries; when only one of them is written, `dns.nameserver` appends only that key's servers.
