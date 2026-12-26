---
description: "Concord general settings: inbound ports, LAN access and authentication, running mode, external control, Geo data, memory watchdog and other top-level fields."
---

# General settings

## Inbound ports

These top-level ports start listeners for the respective proxy inbounds; all default to `0`, which disables the corresponding port. For detailed port behavior, see [proxy ports](inbound/port.md).

```{.yaml linenums="1"}
mixed-port: 7890   # HTTP and SOCKS mixed port
port: 7891         # HTTP proxy port
socks-port: 7892   # SOCKS proxy port
redir-port: 7893   # redirect inbound port
tproxy-port: 7894  # TProxy inbound port
```

## allow-lan

Whether to allow other devices on the LAN to access the network through Concord's [proxy ports](inbound/port.md); default `false`.

```{.yaml linenums="1"}
allow-lan: true
```

### bind-address

Bind address for the listeners; default `"*"`. This field is used only when `allow-lan: true`; when `allow-lan: false`, the proxy ports listen only on loopback addresses.

`"*"`: listen on all local addresses.

`192.168.31.31`: listen only on that IPv4 address.

`[aaaa::a8aa:ff:fe09:57d8]`: listen only on that IPv6 address; IPv6 addresses must be written in square brackets.

```{.yaml linenums="1"}
bind-address: "*"
```

### lan-allowed-ips

Source IP ranges allowed to connect; connections to proxy inbounds always check this list—even with `allow-lan: false`, connections from loopback addresses are equally restricted.

The defaults are `0.0.0.0/0` and `::/0`. When explicitly written as an empty list, no address (including loopback) can connect.

```{.yaml linenums="1"}
lan-allowed-ips:
- 0.0.0.0/0
- ::/0
```

### lan-disallowed-ips

Source IP ranges forbidden to connect; takes priority over the allow list; default empty.

```{.yaml linenums="1"}
lan-disallowed-ips:
- 192.168.0.3/32
```

### authentication

Authentication credentials used by the `http`, `socks`, and `mixed` proxy inbounds; default empty.

Each entry is written `username:password`; the password part may contain colons; entries without a colon are ignored.

```{.yaml linenums="1"}
authentication:
- "user1:pass1"
- "user2:pass2"
```

### skip-auth-prefixes

Source IP ranges allowed to skip authentication; default empty.

Each entry must include a prefix length, such as `/8` or `/128`; omitting the prefix length causes loading to fail.

```{.yaml linenums="1"}
skip-auth-prefixes:
- 127.0.0.1/8
- ::1/128
```

## mode

* `rule`: match by rules to decide the outbound.
* `global`: global traffic is handled by the selection in the `GLOBAL` proxy group.
* `direct`: all traffic goes direct.

This field has a default; when omitted, rule mode is used.

```{.yaml linenums="1"}
mode: rule
```

## log-level

Sets the log output level; default `info`.

```{.yaml linenums="1"}
log-level: info
```

* `silent`: do not output logs.
* `error`: output only error-level logs.
* `warning`: output warning and error-level logs.
* `info`: output general operational information, warnings, and errors.
* `debug`: output debug information as detailed as possible.

## ipv6

Controls whether the kernel handles IPv6 traffic; default `true`.

```{.yaml linenums="1"}
ipv6: true
```

## TCP Keep Alive settings

These options apply to actively dialed and inbound-accepted TCP connections.

`keep-alive-idle` and `keep-alive-interval` default to `0`; when unset or `0`, the idle time is 5 minutes (300 seconds) and the probe interval is 75 seconds. Positive values are used as given; `disable-keep-alive` defaults to `false`. TCP Keep Alive is always disabled on Android.

### keep-alive-idle

TCP Keep Alive idle time, in seconds:

```{.yaml linenums="1"}
keep-alive-idle: 300
```

### keep-alive-interval

Sending interval for TCP Keep Alive probes, in seconds:

```{.yaml linenums="1"}
keep-alive-interval: 75
```

### disable-keep-alive

Disable TCP Keep Alive:

```{.yaml linenums="1"}
disable-keep-alive: false
```

## find-process-mode

Controls whether to look up the process associated with a connection.

* `always`: look up the process for every flow.
* `strict`: default; look up only when a rule needs process information.
* `off`: do not look up processes.

```{.yaml linenums="1"}
find-process-mode: strict
```

## etag-support

Whether HTTP proxy and rule provider updates use ETag conditional requests; default `true`.

When enabled, an update request carries `If-None-Match` only while the cache file still holds the body that the ETag was recorded for; a `304 Not Modified` keeps the content and updates only the time when the cache file, read again once the answer is in, still holds the body loaded, and otherwise the core downloads the body again in full. ETags and their body digests are kept under `etag-cache/` in the home directory, so a provider `path` cannot be inside that directory. Geo database updates send no `If-None-Match`.

With `false`, no conditional request is sent and no ETag is kept.

- [External control](./general/external-controller.md)
- [Cache](./general/profile.md)
- [Outbound](./general/outbound.md)
- [TLS](./general/tls.md)
- [Geo data](./general/geo.md)
- [Memory watchdog](./general/memory-watchdog.md)
