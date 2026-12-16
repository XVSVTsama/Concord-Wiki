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

## Allow LAN

Allows other devices to access the internet through Concord's [proxy ports](inbound/port.md). Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
allow-lan: true
```

Bind address: other devices may connect only through this address. Default `"*"`.

***`"*"`*** binds all IP addresses

***`192.168.31.31`*** binds a single IPv4 address

***`[aaaa::a8aa:ff:fe09:57d8]`*** binds a single IPv6 address

```{.yaml linenums="1"}
bind-address: "*"
```

IP ranges allowed to connect; applies only when `allow-lan` is `true`.

The defaults are `0.0.0.0/0` and `::/0`. If written as an empty list, no address may connect.

```{.yaml linenums="1"}
lan-allowed-ips:
- 0.0.0.0/0
- ::/0
```

IP ranges forbidden to connect; the blacklist takes priority over the whitelist. Default empty.

```{.yaml linenums="1"}
lan-disallowed-ips:
- 192.168.0.3/32
```

### User authentication

User authentication for the `http(s)`/`socks`/`mixed` proxies. Default empty.

Each entry is `username:password`; the password may contain colons. Entries without a colon are ignored.

```{.yaml linenums="1"}
authentication:
- "user1:pass1"
- "user2:pass2"
```

Sets the IP ranges allowed to skip authentication. Default empty.

Each entry must include a prefix length.

```{.yaml linenums="1"}
skip-auth-prefixes:
- 127.0.0.1/8
- ::1/128
```

## Running mode

* ***`rule`*** rule matching
* ***`global`*** global proxy (select the proxy/policy in the GLOBAL proxy group)
* ***`direct`*** global direct

This option has a default value: rule mode.

```{.yaml linenums="1"}
mode: rule
```

## Log level

The level of logs Concord outputs, shown only on the console and the control page. Default `info`.

```{.yaml linenums="1"}
log-level: info
```

* ***`silent`*** silent, no output
* ***`error`*** only logs errors severe enough to make it unusable
* ***`warning`*** logs errors that do not affect operation, plus error-level content
* ***`info`*** logs general operation, plus error- and warning-level logs
* ***`debug`*** logs as much runtime information as possible

## IPv6

Whether the kernel accepts IPv6 traffic.

Allowed values: `true/false`. Default `true`.

```{.yaml linenums="1"}
ipv6: true
```

## TCP Keep Alive settings

Applies to dialed and accepted TCP connections.

`keep-alive-idle` and `keep-alive-interval` default to `0`; `0` is treated as 15 seconds. `disable-keep-alive` defaults to `false`. On Android, keep-alive is fixed off.

Maximum TCP Keep Alive idle time, in seconds:

```{.yaml linenums="1"}
keep-alive-idle: 15
```

Interval between TCP Keep Alive packets, in seconds:

```{.yaml linenums="1"}
keep-alive-interval: 15
```

Disable TCP Keep Alive:

```{.yaml linenums="1"}
disable-keep-alive: false
```

## Process matching mode

Controls whether Concord matches processes.

* ***`always`*** on; forcibly match all processes
* ***`strict`*** default; Concord decides whether to enable it
* ***`off`*** do not match processes; recommended on routers

```{.yaml linenums="1"}
find-process-mode: strict
```

## External control (API)

The external controller can control the Concord kernel through a RESTful API; see [API](../api.md) for the interface.

When running standalone (`concord run`), the fields in this section are read from the configuration file. Applications embedding Concord set these values themselves.

API listening address. Default empty (not listening).

Change 127.0.0.1 to 0.0.0.0 to listen on all IPs.

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
```

API access secret; requests carry it as `Authorization: Bearer <secret>`. Default empty.

```{.yaml linenums="1"}
secret: ""
```

API CORS header configuration.

`allow-origins` defaults to `['*']`; an empty list is also treated as `*`. `allow-private-network` defaults to `true`.

```{.yaml linenums="1"}
external-controller-cors:
  allow-origins:
    - '*'
  allow-private-network: true
```

## Cache

Both options accept `true/false`.

```{.yaml linenums="1"}
profile:
  store-selected: true
  # Store the API's proxy group selections for use at the next start. Default true
  store-fake-ip: false
  # Store the fake-ip mapping table; when a domain connects again, reuse its mapped address. Default false
```

When running standalone, `store-selected` selections are written to `selected.bin` in the home directory. The write completes synchronously before the control API replies.

On start or reload, selections are restored by group name, and only if the selected node is still a member. When set to `false`, selection records are neither read nor written.

`store-fake-ip` mappings are kept in `fake-ip.cache` / `fake-ip6.cache` in the home directory.

## Unified delay

With unified delay enabled, RTT is calculated to eliminate delay differences between node types caused by connection handshakes and the like. Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
unified-delay: true
```

## TCP concurrency

Enables concurrent TCP connections: all IP addresses returned by DNS resolution are connected to, and the first successful connection is used. Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
tcp-concurrent: true
```

## Outbound interface {#outbound-interface}

The outbound interface for Concord's traffic. Default empty.

```{.yaml linenums="1"}
interface-name: en0
```

## Routing mark {#routing-mark}

Provides a default traffic mark for outbound connections on Linux. Default `0`.

```{.yaml linenums="1"}
routing-mark: 6666
```

## TLS

The list of custom CA certificates in the `tls` section. Default empty.

Certificates are merged into the trust roots for outbound TLS verification. Each entry is PEM certificate text.

Both the field name `custom-certificates` and the spelling variant `custom-certifactes` can be used. If both appear, they are merged.

```{.yaml linenums="1"}
tls:
  custom-certificates:
    - |
      -----BEGIN CERTIFICATE-----
      ...
      -----END CERTIFICATE-----
```

## Geo data

`GEOIP` reads `Country.mmdb` in the home directory; `geoip.db`, `geoip.metadb`, and `GEOIP.metadb` can also be used.

`IP-ASN` reads `ASN.mmdb`. `GEOSITE` reads `GeoSite.dat`; `GEOSITE.dat` can also be used.

Files required by rules but missing from the home directory are downloaded according to `geox-url`. Files placed in the home directory beforehand are used directly.

Automatically update Geo data. Default `false`.

Allowed values: `true/false`

```{.yaml linenums="1"}
geo-auto-update: false
```

Update interval in hours. Default `24`. With `0`, there is no automatic update.

```{.yaml linenums="1"}
geo-update-interval: 24
```

Custom Geo download URLs. The defaults are:

```{.yaml linenums="1"}
geox-url:
  mmdb: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geoip.metadb"
  asn: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/GeoLite2-ASN.mmdb"
  geosite: "https://github.com/MetaCubeX/meta-rules-dat/releases/download/latest/geosite.dat"
```

## Custom global UA

Customizes the UA used when downloading external resources. Default `clash.meta/1.10.0`.

```{.yaml linenums="1"}
global-ua: clash.meta/1.10.0
```

## <span class="concord-new-field">Memory watchdog</span> <span class="concord-new-badge">✦ New in Concord</span> {#_10}

Process-level memory watchdog. Disabled by default.

It is enabled when any of the following holds: `memory-watchdog: true`, `memory-report-only: true`, `memory-limit > 0`, or `memory-safety-margin > 0`.

```{.yaml linenums="1"}
memory-watchdog: false
# Whether to enable the watchdog. Default false
memory-limit: 0
# Fixed memory limit in bytes. Default 0 (no fixed limit)
memory-safety-margin: 0
# Safety margin in bytes. Default 0
memory-report-only: false
# Report-only mode. Default false
```

* When `memory-limit` is positive, it runs in fixed-limit mode. Otherwise it runs in system-available-memory mode, such as cgroup or `/proc/meminfo` on Linux/Android, or `GlobalMemoryStatusEx` on Windows.

    If the available-memory value cannot be read, the watchdog stays off and a warning is recorded when the configuration is applied. For example, macOS desktops with no limit set.
* With `memory-report-only: true`, memory pressure is still published and lossless pool/allocator release still happens. Only closing connections and resetting sessions/DNS are skipped.
* Priority: values explicitly set by the host through the `options` of RPC `config.apply`/`config.patch` > `concord run` command-line arguments > the configuration file.

    The command-line arguments are `--memory-watchdog`, `--memory-limit`, `--memory-safety-margin`, and `--memory-report-only`. When the configuration file is reloaded via SIGHUP or the control API's `PUT /configs`, host and command-line overrides remain unchanged.
