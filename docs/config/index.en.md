---
description: "Concord configuration overview: top-level fields of the Clash profile format, a minimal example and entry points to each configuration chapter."
---

# Configuration

The configuration file is a Clash profile in YAML format.

Top-level fields consist of global scalars and configuration sections. Global scalars include ports, mode, and logging. Configuration sections include `dns`, `tun`, `proxies`, and `rules`.

<div class="grid cards" markdown>

- :material-cog-outline: &nbsp; __[General settings][general]__

    Top-level scalar fields, external control, Geo data

- :material-login: &nbsp; __[Inbound traffic][inbound]__

    Proxy ports, TUN, `listeners` servers

- :material-logout: &nbsp; __[Outbound proxies][proxie]__

    Node protocols and common fields

- :material-format-list-group: &nbsp; __[Proxy groups][proxy-group]__

    Routing groups such as select, url-test, and smart

- :material-shuffle-variant: &nbsp; __[Routing rules][rule]__

    Rule syntax and matching order

- :material-dns-outline: &nbsp; __[DNS][dns]__

    Upstreams, fake-ip, hosts

- :material-shield-lock: &nbsp; __[MITM][mitm]__ <span class="concord-new-badge">✦ New in Concord</span>

    HTTPS interception, rewrites, scripts and modules

- :material-lan: &nbsp; __[Mesh][mesh]__ <span class="concord-new-badge">✦ Concord Architecture</span>

    Join a tailnet and take over routing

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

Before starting, validate with `concord -t -c config.yaml`. For a complete configuration with subscriptions, a smart group, and commented switches, see the [complete example](../handbook/example.md); for syntax essentials, see [configuration syntax](../handbook/syntax.md).

Nodes that cannot be built are set aside and listed in the JSON warnings in the output. The rest loads as usual.

## Top-level structure

| Field | Description | Section |
|---|---|---|
| `mixed-port`, `port`, `socks-port`, `redir-port`, `tproxy-port` | Proxy inbound ports; `0` disables | [Inbound](inbound/index.md) |
| `allow-lan`, `bind-address`, `lan-allowed-ips`, `lan-disallowed-ips`, `authentication`, `skip-auth-prefixes` | LAN access and inbound authentication | [General settings](general.md) |
| `mode`, `log-level`, `ipv6`, `find-process-mode` | Running mode, logging, and process matching | [General settings](general.md) |
| `unified-delay`, `tcp-concurrent`, `keep-alive-idle`, `keep-alive-interval`, `disable-keep-alive` | Delay testing, TCP concurrency, and Keep Alive | [General settings](general.md) |
| `interface-name`, `routing-mark`, `global-ua` | Outbound interface, routing mark, and download UA | [General settings](general.md) |
| `external-controller`, `secret`, `external-controller-cors` | Clash REST API listening and access control | [General settings](general.md), [API](../api.md) |
| `dns`, `hosts` | DNS resolution and static host mapping | [DNS](dns/index.md), [hosts](dns/hosts.md) |
| `tun` | TUN inbound | [Tun](inbound/tun.md) |
| `sniffer` | Domain sniffing | [Domain sniffing](sniff/index.md) |
| `listeners`, `ss-config`, `vmess-config`, `tuic-server` | Protocol server inbounds | [Inbound](inbound/index.md) |
| `tunnels` | Traffic forwarding tunnels | [Tunnels](tunnels.md) |
| `proxies` | Outbound nodes | [Outbound proxies](proxies/index.md) |
| `proxy-providers` | Proxy providers | [Proxy providers](proxy-providers/index.md) |
| `proxy-groups` | Proxy groups | [Proxy groups](proxy-groups/index.md) |
| `rules`, `sub-rules` | Routing rules and sub-rules | [Routing rules](rules/index.md), [Sub-rules](sub-rule.md) |
| `rule-providers` | Rule providers | [Rule providers](rule-providers/index.md) |
| `geox-url`, `geo-auto-update`, `geo-update-interval` | Geo data download and updates | [General settings](general.md) |
| `profile` | Persistence of proxy group selections and fake-ip mappings | [General settings](general.md) |
| `tls` | Custom CA certificates | [General settings](general.md) |
| `mitm` | HTTPS interception and modules | [MITM](mitm/index.md) |
| `mesh` | Tailscale networking | [Mesh](mesh/index.md) |
| `ntp` | NTP time synchronization | [NTP](ntp/index.md) |
| `experimental` | Experimental options | [Experimental settings](experimental.md) |
| `memory-watchdog`, `memory-limit`, `memory-safety-margin`, `memory-report-only` | Process memory watchdog | [General settings](general.md) |

[general]: ./general.md
[inbound]: ./inbound/index.md
[proxy-group]: ./proxy-groups/index.md
[proxie]: ./proxies/index.md
[rule]: ./rules/index.md
[dns]: ./dns/index.md
[mitm]: ./mitm/index.md
[mesh]: ./mesh/index.md
