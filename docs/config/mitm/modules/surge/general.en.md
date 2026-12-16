# <span class="concord-new-title">`[General]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#general}

This section contains network setting keys such as DNS servers, proxy
bypass, and TUN routes. Omitting a key leaves the corresponding
configuration list unchanged.

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

The keys are as follows; values are comma-separated lists:

| Key (value type) | Notes |
|---|---|
| `force-http-engine-hosts` (host list) | Matched plaintext HTTP goes through the HTTP engine; TLS is not decrypted |
| `dns-server` (DNS server list) | Plaintext DNS servers |
| `encrypted-dns-server` (DNS server list) | Encrypted DNS servers |
| `skip-proxy` (domain list) | Proxy bypass list |
| `tun-excluded-routes` (CIDR list) | Routes kept out of the TUN |
| `tun-included-routes` (CIDR list) | Routes put into the TUN |
| `always-real-ip` (domain list) | Fake-ip filter list; matched domains return real IPs |

The marker at the start of the value and the position of the module list
relative to the corresponding configuration list:

| Marker | Position |
|---|---|
| `%INSERT%` | Before the corresponding configuration list |
| `%APPEND%` | After the corresponding configuration list |
| No marker | Replaces the corresponding configuration list |

`force-http-engine-hosts` and `tun-included-routes` entries always
follow the corresponding configuration list, regardless of marker.
For other keys written on multiple lines, a later `%INSERT%` line's
entries go before earlier entries, and with a later unmarked line
the final list is that line's entries.

Host syntax in `force-http-engine-hosts` is as in `[MITM]`'s `hostname`.
`tun-excluded-routes` and `tun-included-routes` are written as CIDRs
or single IPs.

Each entry of `dns-server` and `encrypted-dns-server` has these forms:

| Form | Notes |
|---|---|
| `223.5.5.5`, `223.5.5.5:5353` | An IP, optionally with a port |
| `[fd7a::1]`, `[fd7a::1]:5353` | IPv6 in square brackets, optionally with a port |
| `system`, `syslib` | System DNS |
| `udp://…`, `tcp://…`, `tls://…`, `https://…`, `http://…`, `quic://…`, `system://…`, `dhcp://…`, `rcode://…` | A URL with that scheme |

Where the two keys land:

- when both are given, the final `dns.nameserver` holds the
  `encrypted-dns-server` servers, and the `dns-server` entries in
  `dns.default-nameserver` are plaintext IPs and `system`;
- when only one is given, the final `dns.nameserver` holds that
  key's servers.
