---
description: "Concord configuration overview: top-level fields of the Clash profile format, a minimal example and entry points to each configuration chapter."
---

# Configuration Architecture Overview

The configuration file is a Clash profile in YAML format.

Top-level options fall into two groups: global scalars and configuration sections. The former includes scalar fields such as ports, running mode, and log level; the latter includes sections such as `dns`, `tun`, `proxies`, and `rules`.

<div class="grid cards" markdown>

- :material-cog-outline: &nbsp; __[General settings][general]__

    Top-level options, external control, Geo data, and the memory watchdog

- :material-login: &nbsp; __[Inbound traffic][inbound]__

    Proxy ports, TUN, and protocol servers

- :material-logout: &nbsp; __[Outbound proxies][proxie]__

    Node protocols and common outbound fields

- :material-format-list-group: &nbsp; __[Proxy groups][proxy-group]__

    Routing methods such as select, url-test, and smart

- :material-shuffle-variant: &nbsp; __[Routing rules][rule]__

    Rule syntax, matching order, and sub-rules

- :material-dns-outline: &nbsp; __[DNS][dns]__

    Upstream servers, fake-ip, and hosts

- :material-shield-lock: &nbsp; __[MITM][mitm]__

    Intercept HTTPS traffic with rewrites, scripts, and modules

- :material-lan: &nbsp; __[Mesh][mesh]__

    Join a tailnet and take over names and routes

</div>

## Minimal example

```{.yaml linenums="1"}
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
ipv6: true
external-controller: 127.0.0.1:9090
secret: ""

proxies:
- name: example
  type: socks5
  server: 127.0.0.1
  port: 1080

proxy-groups:
- name: PROXY
  type: select
  proxies:
  - example
  - DIRECT

rules:
- DOMAIN-SUFFIX,example.com,PROXY
- MATCH,DIRECT
```

A complete configuration including subscriptions, a `smart` proxy group, and commented switches is in the [complete example](../handbook/example.md); the format that combines source profiles into a profile through scripts and patches is described in the [configuration recipe](compose.md).

Unsupported nodes or nodes that cannot be built are set aside with a warning, and the rest loads as usual. Malformed rules, invalid fields, or references to non-existent objects reject the entire configuration: a core running its own profile keeps the configuration it is running; under a host, or with nothing running, the core falls back to its built-in empty configuration and refuses every connection until a profile is applied (hijacked DNS queries are still answered, and the core's own downloads and probes still go out). `concord -t -c <file>` only loads the configuration and outputs warnings, without starting listeners or building outbounds.

## Top-level structure

### `mixed-port`

Mixed proxy inbound port shared by HTTP and SOCKS; `0` disables it. [Inbound](inbound/index.md)

### `port`

HTTP proxy inbound port; `0` disables it. [Inbound](inbound/index.md)

### `socks-port`

SOCKS proxy inbound port; `0` disables it. [Inbound](inbound/index.md)

### `redir-port`

redirect inbound port; `0` disables it. [Inbound](inbound/index.md)

### `tproxy-port`

TProxy inbound port; `0` disables it. [Inbound](inbound/index.md)

### `allow-lan`

Whether to allow LAN devices to use the proxy ports; default `false`. [General settings](general.md)

### `bind-address`

Bind address for the proxy listeners; default `"*"`. [General settings](general.md)

### `lan-allowed-ips`

Source address ranges allowed to connect to the proxy ports. [General settings](general.md)

### `lan-disallowed-ips`

Source address ranges forbidden to connect to the proxy ports. [General settings](general.md)

### `authentication`

Username and password list for the proxy inbounds. [General settings](general.md)

### `skip-auth-prefixes`

Source address ranges that can use the proxy without authentication. [General settings](general.md)

### `mode`

Running mode: `rule`, `global`, or `direct`; default `rule`. [General settings](general.md)

### `log-level`

Log output level; default `info`. [General settings](general.md)

### `ipv6`

Whether to enable IPv6 traffic handling; default `true`. [General settings](general.md)

### `find-process-mode`

Process lookup mode; default `strict`. [General settings](general.md)

### `unified-delay`

Whether to enable unified delay calculation; default `false`. [General settings](general.md)

### `tcp-concurrent`

Whether to connect to the multiple resolved addresses concurrently; default `false`. [General settings](general.md)

### `keep-alive-idle`

TCP Keep Alive idle time, in seconds. [General settings](general.md)

### `keep-alive-interval`

TCP Keep Alive probe interval, in seconds. [General settings](general.md)

### `disable-keep-alive`

Whether to disable TCP Keep Alive; default `false`. [General settings](general.md)

### `interface-name`

Network interface bound by outbound connections. [General settings](general.md)

### `routing-mark`

Default routing mark used by outbound connections on Linux. [General settings](general.md)

### `global-ua`

User-Agent used when downloading external resources. [General settings](general.md)

### `etag-support`

Whether HTTP proxy and rule provider updates use ETag conditional requests; default `true`. [General settings](general.md)

### `external-controller`

Listen address of the control API. [General settings](general.md)

### `secret`

Access secret for the control API. [General settings](general.md)

### `external-controller-cors`

Cross-origin configuration for the control API. [General settings](general.md)

### `external-ui`

Static directory of a dashboard served under `/ui/` by the external controller when Concord runs on its own; it must be inside the home directory. Empty by default (nothing is served). [External control](general/external-controller.md)

### `external-ui-name`

A relative name checked to stay inside the `external-ui` directory; it does not move the directory served. Empty by default. [External control](general/external-controller.md)

### `dns`

DNS resolution options. [DNS](dns/index.md)

### `hosts`

Static hostname and address mappings. [hosts](dns/hosts.md)

### `tun`

TUN virtual network adapter inbound. [Tun](inbound/tun.md)

### `sniffer`

Identify domains from traffic content. [Domain sniffing](sniff/index.md)

### `listeners`

Declaratively define protocol server inbounds. [Inbound](inbound/index.md)

### `ss-config`

Shadowsocks server configuration entry point. [Inbound](inbound/index.md)

### `vmess-config`

VMess server configuration entry point. [Inbound](inbound/index.md)

### `tuic-server`

TUIC server listener configuration. [Inbound](inbound/index.md)

### `tunnels`

Traffic forwarding from a local address to a fixed target. [Tunnels](tunnels.md)

### `proxies`

List of outbound nodes. [Outbound proxies](proxies/index.md)

### `proxy-providers`

Sources of node sets. [Proxy providers](proxy-providers/index.md)

### `proxy-groups`

Proxy group configuration. [Proxy groups](proxy-groups/index.md)

### `rules`

List of routing rules. [Routing rules](rules/index.md)

### `sub-rules`

Reusable named sub-rule sets. [Sub-rules](rules/sub-rule.md)

### `rule-providers`

Sources of rule sets. [Rule providers](rule-providers/index.md)

### `geox-url`

Download URLs for Geo databases. [General settings](general.md)

### `geo-auto-update`

Whether to automatically update Geo databases; default `false`. [General settings](general.md)

### `geo-update-interval`

Interval for automatic Geo data updates, in hours; default `24`. [General settings](general.md)

### `profile`

Persistence options for proxy group selections and fake-ip mappings. [General settings](general.md)

### `tls`

Configure custom CA certificates. [General settings](general.md)

### `mitm`

HTTPS interception, rewrites, scripts, and modules. [MITM](mitm/index.md)

### `mesh`

Declare the mesh networks this machine joins. [Mesh](mesh/index.md)

### `ntp`

NTP time synchronization service. [NTP](ntp/index.md)

### `experimental`

Experimental feature switches. [Experimental settings](experimental.md)

### `memory-watchdog`

Whether to enable the process memory watchdog; disabled by default. [General settings](general.md)

### `memory-limit`

Fixed memory limit, in bytes; default `0` means no fixed limit. [General settings](general.md)

### `memory-safety-margin`

Safety margin for the watchdog, in bytes; default `0`. [General settings](general.md)

### `memory-report-only`

The watchdog only reports and does not close connections or perform resets; default `false`. [General settings](general.md)


[general]: ./general.md
[inbound]: ./inbound/index.md
[proxy-group]: ./proxy-groups/index.md
[proxie]: ./proxies/index.md
[rule]: ./rules/index.md
[dns]: ./dns/index.md
[mitm]: ./mitm/index.md
[mesh]: ./mesh/index.md
