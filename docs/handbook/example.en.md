---
description: "A complete Concord configuration example: a ready-to-edit desktop config with fake-ip DNS, nodes and subscriptions, proxy groups and routing rules."
---

# Complete example

A desktop configuration you can adapt directly: a local mixed port, fake-ip DNS, one NaiveProxy node plus a subscription, a select manual group wrapping a smart automatic group, direct connections within China and proxying for the rest. MITM and Mesh are given as commented-out switches; uncomment them when needed.

Replace the `<...>` placeholders with your own values, save as `config.yaml`, then validate before running:

```sh
concord -t -c config.yaml
concord run -c config.yaml
```

```yaml
# General: local port, mode, dashboard
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
ipv6: true
external-controller: 127.0.0.1:9090
secret: <dashboard secret>

# DNS: fake-ip mode, DoH upstream
dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - https://dns.example.com/dns-query

# Hand-written node: NaiveProxy
proxies:
  - name: Naive node
    type: naive
    server: naive.example.com
    port: 443
    username: <username>
    password: <password>
    sni: naive.example.com

# Subscription: updated hourly, with health check
proxy-providers:
  Subscription:
    type: http
    url: <subscription URL>
    interval: 3600
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300

# Proxy groups: the manual group selects the automatic group or the hand-written node; the automatic group selects among subscription nodes
proxy-groups:
  - name: Proxy
    type: select
    proxies:
      - Auto
      - Naive node
    use:
      - Subscription
  - name: Auto
    type: smart
    use:
      - Subscription
    url: https://www.gstatic.com/generate_204
    interval: 300
    tolerance: 20

# Rules: direct within China, everything else through the proxy group
rules:
  - GEOSITE,cn,DIRECT
  - GEOIP,CN,DIRECT
  - MATCH,Proxy

# MITM: uncomment when HTTPS interception, rewriting, or modules are needed; see the MITM page
# mitm:
#   enable: true
#   hostname:
#     - '*.example.com'

# Mesh: uncomment when the whole machine should join the tailnet; see the Mesh page
# mesh:
#   tailscale:
#     enable: true
#     hostname: my-pc
#     auth-key: <auth key>
```

## Section by section

### General

`mixed-port` is the local HTTP/SOCKS mixed proxy port; point the browser or system proxy at `127.0.0.1:7890`. `allow-lan: false` accepts only local connections; to serve LAN devices, change it to `true` and consider inbound authentication. `mode: rule` routes by rules. `external-controller` and `secret` are for the dashboard; replace the secret with your own random string, and for how the dashboard connects see [Clients and dashboards](../startup/clients.md). For field details, see [General settings](../config/general.md).

### DNS

`enhanced-mode: fake-ip` assigns domains fake addresses within `fake-ip-range` and restores the domain at connection time, so routing rules can judge by domain. Replace `nameserver` with a DoH or plain DNS upstream reachable for you. For per-domain upstreams, fake-ip filtering, and the like, see [DNS](../config/dns/index.md).

### Hand-written node and subscription

`proxies` holds hand-written nodes; the example is [NaiveProxy](../config/proxies/naive.md): replace `server`, `username`, and `password` with the server's, and `sni` can be omitted when it matches the certificate domain. For the fields of other protocols, see [Outbound proxies](../config/proxies/index.md).

`proxy-providers` is the subscription: replace `url` with the subscription URL, and `interval` is the update interval (seconds). `health-check` measures delay periodically; both the smart group's and the dashboard's delay displays depend on it. For the subscription's cache path, filtering, overriding, and the like, see [Proxy providers](../config/proxy-providers/index.md). If you have no subscription, delete this section and change the proxy groups' `use` to `proxies` listing the hand-written node names.

### Proxy groups

`Proxy` is a [select](../config/proxy-groups/select.md) manual group: its members include the automatic group, the hand-written node, and all nodes of the subscription (brought in by `use`), switched in the dashboard. `Auto` is a [smart](../config/proxy-groups/smart.md) group: it selects automatically among the subscription nodes based on health-check delay and recent connection performance, and `tolerance` is the switching tolerance (milliseconds) so it does not jump around when performance is close. To prefer a certain kind of node, add `policy-priority` to the smart group; see the smart page.

### Rules

Rules match from top to bottom and stop at the first hit: `GEOSITE,cn` and `GEOIP,CN` send domains and IPs within China direct, and the final `MATCH` sends everything else through the proxy group as a fallback. Geo data is downloaded automatically to the home directory on first use. For rule types and how to write them, see [Routing rules](../config/rules/index.md); to extract commonly used rules into a set, see [Rule providers](../config/rule-providers/index.md).

### Commented-out switches

- [MITM](../config/mitm/index.md): after uncommenting, HTTPS interception applies to the domains listed in `hostname`, and rewriting, scripts, and modules can be added. Read the certificate and trust notes on the MITM page before enabling.
- [Mesh](../config/mesh/tailscale.md): after uncommenting and filling in `auth-key`, the whole machine joins the tailnet, and the tailnet's names and routes take precedence over the rules. The Tailscale library must be in the same directory as the executable; see [Installation](../startup/install.md).

## After editing

1. Replace all placeholders; password and secret values are best put in single quotes, for the reasons in [Configuration syntax](syntax.md#strings).
2. Validate with `concord -t -c config.yaml` and confirm each `warning`; see [Configuration syntax](syntax.md#validation).
3. Run with `concord run -c config.yaml`, connect the dashboard to `127.0.0.1:9090`, and confirm the nodes and rules take effect; if something goes wrong, check [Frequently asked questions](../startup/faq.md) first.
