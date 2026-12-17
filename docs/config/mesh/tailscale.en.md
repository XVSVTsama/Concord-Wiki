---
description: "Concord Mesh: joining a Tailscale tailnet or a self-hosted control service as a node."
---

# <span class="concord-new-title">Tailscale</span> <span class="concord-new-badge">✦ Concord Architecture</span> {#tailscale}

`mesh` declares the mesh networks this machine joins. Currently there is only `mesh.tailscale`:
this machine joins a Tailscale tailnet (or a self-hosted control service) as a node.
A configuration joins at most one tailnet. After joining, the tailnet's names, addresses, and routes are taken over by that network,
taking priority over the running mode and routing rule evaluation.

```{.yaml linenums="1"}
mesh:
  tailscale:
    enable: true
    hostname: laptop
    auth-key: tskey-auth-xxxx
    accept-routes: true
    inbound:
      tcp: [8080]
      udp: [41641]
```

It joins only with `enable: true`. If `enable` is omitted, `mesh.tailscale:` is empty, or `enable: false`,
it does not join, does not take over names or routes, and does not touch `state-dir`.

The node runs in a separate Tailscale library (`libconcord_tsnet.so` / `libconcord_tsnet.dylib` /
`concord_tsnet.dll`, provided with the release archive, placed next to the executable).
It is loaded only while `mesh.tailscale` is running. If the library is missing, startup records a failure,
and dialing through `TAILSCALE` fails with the reason stated.

## enable

Join the tailnet. Disabled by default.

Allowed values: `true/false`. Default `false`

## hostname

The node's hostname in the tailnet. Default empty; when empty, the device's system hostname is used.

## auth-key

The auth key used for login. Default empty.

## control-url

Control service address. Default empty; when empty, Tailscale's control service is used. Fill this in for a self-hosted control service.
It must be a URL starting with `http://` or `https://`, containing only the scheme, host, and optional port and path; URLs with a username and password are not accepted.

```{.yaml linenums="1"}
mesh:
  tailscale:
    control-url: ""
```

## state-dir

Node state directory. Default empty; when empty, `tailscale` under the home directory is used.
Resolved relative to the home directory, and it must lie within a subdirectory of the home directory.

```{.yaml linenums="1"}
mesh:
  tailscale:
    state-dir: ""
```

## ephemeral

Ephemeral node; state is kept only in memory. Disabled by default.

Allowed values: `true/false`. Default `false`

```{.yaml linenums="1"}
mesh:
  tailscale:
    ephemeral: false
```

## accept-routes

Accept the tailnet's subnet routes. Disabled by default.

Allowed values: `true/false`. Default `false`

## inbound

```{.yaml linenums="1"}
mesh:
  tailscale:
    inbound:
      tcp: [8080]
      udp: [41641]
```

Controls the ports on the device loopback address that tailnet peers may access. Keys are `tcp` and `udp`, with port lists as values; omitted or empty means no ports are opened. When the core runs independently, the values come from the configuration file; when driven by a host, the host request supplies the ports and configuration-file values are ignored.

## exit-node

Exit node: give a node IP or name, or `auto:any` to select automatically. Default empty; empty means no exit node is used. Leading and trailing whitespace is ignored.

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node: ""
```

## exit-node-allow-lan-access

Still allow access to the local LAN while using an exit node. Disabled by default.

Allowed values: `true/false`. Default `false`

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node-allow-lan-access: false
```

## dialer-proxy

The node's own stream connections (control, DERP, and similar traffic) are dialed through this outbound; the WireGuard UDP socket remains on the device. Default empty.
It cannot be `TAILSCALE`.

```{.yaml linenums="1"}
mesh:
  tailscale:
    dialer-proxy: ""
```

## interface-name

Name of the network interface the node's own outbound traffic is bound to. Default empty; when empty, the top-level `interface-name` is used.

```{.yaml linenums="1"}
mesh:
  tailscale:
    interface-name: ""
```

## routing-mark

Routing mark for the node's own outbound traffic. Default `0`; with `0`, the top-level `routing-mark` is used.

```{.yaml linenums="1"}
mesh:
  tailscale:
    routing-mark: 0
```

## Routing and names

### TAILSCALE

With `enable: true`, the built-in outbound `TAILSCALE` is reserved. It does not count toward `include-all`, but does count toward `GLOBAL`.
User proxies and proxy groups cannot take this name. Rules can also point traffic directly at `TAILSCALE`.

### MagicDNS

The following targets are taken over by the tailnet before the mode (`rule`/`global`/`direct`) and the rules:

- MagicDNS names and split-DNS suffixes;
- IP addresses inside the tailnet;
- subnet routes accepted with `accept-routes: true`, except routes overlapping the local interface subnets.

Connections carrying only a domain outside the tailnet are not resolved in advance for subnet routes.
When the address selected by IP rule lookup, or the address `DIRECT` actually tries to send to, falls into an accepted subnet route,
the connection is rerouted through `TAILSCALE`. Domains whose rules point to a remote proxy stay with that proxy.
Connections whose inbound specifies an outbound with `proxy:` are not rerouted by the above checks.

Tailnet DNS queries are answered from the node's current DNS snapshot, without falling back to the tailnet's default resolver.
The Tailscale service addresses `100.100.100.100` and `fd7a:115c:a1e0::53` provide no service;
the `TAILSCALE` outbound refuses connections to these two addresses.

## Login

When there is no `auth-key` and no saved login, after logout, or when the key has expired,
the node requests a login URL from the control service. Dialing waits in the meantime. On timeout (no URL obtained within 30 seconds)
or after a URL is obtained, dialing fails. There is no automatic retry after a failure;
the host can call `mesh.login` to request a new URL (without the configured `auth-key`).

After logout (`mesh.logout`), or after a login URL successfully joins the network, that `auth-key` is no longer sent.
This persists across reloads and restarts until the configuration switches to a different key.
With `ephemeral: true`, this state is forgotten along with the memory.

### mesh.status / mesh.watch

Through JSON-RPC, the host observes node state, login state
(`login.state`: `idle`, `fetching`, `ready` with `url`, `failed` with `error`),
peer nodes, and traffic counters via `mesh.status` and `mesh.watch`, and controls the running node with `mesh.setExitNode`, `mesh.login`, `mesh.logout`, and
`mesh.ping`. When not enabled, the state is reported as `stopped`.

## Runtime behavior


### reload

When the configuration is reloaded and the `mesh.tailscale` settings are unchanged, the running node is kept and does not log in again

### network

When the device network changes or TUN comes up, the node keeps its login and address and reopens its UDP socket on the new network

### dialer-proxy

The node's own stream connections are sent through `dialer-proxy`; the WireGuard UDP socket remains on the device.
The 4096-byte limit applies only to the TailnetSession datagram path, not to the `dialer-proxy` stream traffic;

### ping

Node connections run on Concord's own IP stack and answer pings from other nodes.
