# General settings {#general}

The `[General]` section carries global items such as DNS, system proxy bypass and Surge VIF. Key names are recognized regardless of case; keys that do not appear in the module keep the configuration's existing values.

```text
[General]
dns-server = 223.5.5.5, system
encrypted-dns-server = https://dns.example/dns-query
skip-proxy = localhost, *.local
always-real-ip = *.example.com
tun-excluded-routes = 192.168.0.0/16
tun-included-routes = 10.0.0.0/8
```

List values in a module may be prefixed with `%INSERT%` to be inserted before the configuration list, or with `%APPEND%` to be attached after the configuration list; when neither is written, the list is replaced as a whole by the module's contents. `force-http-engine-hosts` and `tun-included-routes` do not follow this placement rule: the prefix does not change their position, and values accumulate in written order.

## DNS {#dns}

### `dns-server`

A comma-separated group of ordinary DNS servers; entry syntax matches `encrypted-dns-server`. Accepts IP addresses, `IP:port`, `system`/`syslib` written directly, and protocol addresses such as `udp://`, `tcp://`, `tls://`, `https://`, `http://`, `quic://`, `dhcp://`, `rcode://` and `h3://`; a protocol address must have content after `://`. System DNS is written only as bare `system` or `syslib` and is converted to `system://` when read.

```text
dns-server = 223.5.5.5, 223.5.5.5:5353, system, https://dns.example/dns-query
```

If the module declares only this key, these servers merge into the configuration `dns.nameserver` according to their `%INSERT%`/`%APPEND%` markers. When both keys are present, the contents of `dns.nameserver` come entirely from `encrypted-dns-server`, while the plain-IP and `system`/`syslib` entries of `dns-server` go to the configuration's `dns.default-nameserver`, and URL forms are excluded. Lists that are not written remain as they are.

### `encrypted-dns-server`

A group of encrypted DNS addresses, still with the same syntax as `dns-server`; common protocols include `https://`, `h3://`, `quic://`, `tls://` and `tcp://`.

```text
encrypted-dns-server = https://dns.example/dns-query
```

When `dns-server` is also written in the module, the final `dns.nameserver` uses only the servers listed under this key.

## Common network keys {#network}

| Key | Effect |
| --- | --- |
| `skip-proxy` | Declares domains, addresses or CIDRs that bypass the system proxy; the result is written to `bypass-domain` |
| `always-real-ip` | Returns the real address rather than a fake IP for matched hosts; the result is written to `dns.fake-ip-filter` |
| `tun-excluded-routes` | Excludes IPv4/IPv6 CIDRs from routes; the result is written to `route-exclude-address` |
| `tun-included-routes` | Includes the specified IPv4/IPv6 CIDRs in routes; the result is written to `route-address` |
| `force-http-engine-hosts` | Parsed hosts are written to the module view's `force-http-hostname` for the host to inspect and decide; the core runtime does not use it directly |

```text
[General]
skip-proxy = %INSERT% localhost, *.local
always-real-ip = %APPEND% *.example.com
force-http-engine-hosts = api.example.com:8080
```

`skip-proxy` only configures the system proxy's bypass list and does not mean handing traffic to a direct policy. The scope of `tun-included-routes` and `tun-excluded-routes` is likewise limited to VIF traffic.
