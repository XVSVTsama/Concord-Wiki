---
description: "Concord general settings: inbound ports, LAN access and authentication, running mode, external controller, Geo data, memory watchdog and other top-level fields."
---

# General settings

## Inbound ports

The listening ports of the proxy inbounds; all default to `0` (that listener is disabled). For port details, see [proxy ports](inbound/port.md).

```{.yaml linenums="1"}
mixed-port: 7890   # HTTP and SOCKS mixed port
port: 7891         # HTTP proxy port
socks-port: 7892   # SOCKS proxy port
redir-port: 7893   # redirect inbound port
tproxy-port: 7894  # TProxy inbound port
```

## allow-lan

Allows other devices to access the internet through Concord's [proxy ports](inbound/port.md). Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
allow-lan: true
```

### bind-address

Bind address: other devices may connect only through this address. Default `"*"`.

***`"*"`*** binds all IP addresses

***`192.168.31.31`*** binds a single IPv4 address

***`[aaaa::a8aa:ff:fe09:57d8]`*** binds a single IPv6 address

```{.yaml linenums="1"}
bind-address: "*"
```

### lan-allowed-ips

Source IP ranges allowed to connect; always checked for proxy-port connections, and loopback connections are equally restricted when `allow-lan: false`.

The defaults are `0.0.0.0/0` and `::/0`. If written as an empty list, no address, loopback included, may connect.

```{.yaml linenums="1"}
lan-allowed-ips:
- 0.0.0.0/0
- ::/0
```

### lan-disallowed-ips

IP ranges forbidden to connect; the blacklist takes priority over the whitelist. Default empty.

```{.yaml linenums="1"}
lan-disallowed-ips:
- 192.168.0.3/32
```

### authentication

User authentication for the `http(s)`/`socks`/`mixed` proxies. Default empty.

Each entry is `username:password`; the password may contain colons. Entries without a colon are ignored.

```{.yaml linenums="1"}
authentication:
- "user1:pass1"
- "user2:pass2"
```

### skip-auth-prefixes

Sets the IP ranges allowed to skip authentication. Default empty.

Each entry must include a prefix length.

```{.yaml linenums="1"}
skip-auth-prefixes:
- 127.0.0.1/8
- ::1/128
```

## mode

* ***`rule`*** rule matching
* ***`global`*** global proxy (select the proxy/policy in the GLOBAL proxy group)
* ***`direct`*** global direct

This option has a default value: rule mode.

```{.yaml linenums="1"}
mode: rule
```

## log-level

The level of logs Concord outputs, shown only on the console and the control page. Default `info`.

```{.yaml linenums="1"}
log-level: info
```

* ***`silent`*** silent, no output
* ***`error`*** only logs errors severe enough to make it unusable
* ***`warning`*** logs errors that do not affect operation, plus error-level content
* ***`info`*** logs general operation, plus error- and warning-level logs
* ***`debug`*** logs as much runtime information as possible

## ipv6

Whether the kernel accepts IPv6 traffic.

Allowed values: `true/false`. Default `true`.

```{.yaml linenums="1"}
ipv6: true
```

## TCP Keep Alive settings

Applies to dialed and accepted TCP connections.

`keep-alive-idle` and `keep-alive-interval` default to `0`; `0` is treated as 15 seconds. `disable-keep-alive` defaults to `false`. On Android, keep-alive is fixed off.

### keep-alive-idle

Maximum TCP Keep Alive idle time, in seconds:

```{.yaml linenums="1"}
keep-alive-idle: 15
```

### keep-alive-interval

Interval between TCP Keep Alive packets, in seconds:

```{.yaml linenums="1"}
keep-alive-interval: 15
```

### disable-keep-alive

Disable TCP Keep Alive:

```{.yaml linenums="1"}
disable-keep-alive: false
```

## find-process-mode

Controls whether Concord matches processes.

* ***`always`*** on; forcibly match all processes
* ***`strict`*** default; Concord decides whether to enable it
* ***`off`*** do not match processes

```{.yaml linenums="1"}
find-process-mode: strict
```

- [External Controller](./general/external-controller.md)
- [Profile](./general/profile.md)
- [Outbound](./general/outbound.md)
- [TLS](./general/tls.md)
- [Geo Data](./general/geo.md)
- [Memory Watchdog](./general/memory-watchdog.md)
