---
description: "Concord Mesh: networking configuration for joining a Tailscale tailnet or a self-hosted control service as a node."
---

# Tailscale {#tailscale}

`mesh` declares the mesh networks this machine joins; currently there is only one, `mesh.tailscale`:
this machine joins a Tailscale tailnet, or connects to a self-hosted control service, as a single node; one configuration file joins at most one tailnet.
After joining, the tailnet's names, addresses, and routes are taken over by that network, taking effect ahead of the running mode and routing rules.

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

It joins only when `enable: true`. When `enable` is omitted, `mesh.tailscale:` is empty, or `enable: false`,
this machine does not join the network, does not take over names or routes, and does not access `state-dir`.

The node runs on a separate Tailscale Go library (Linux: `libconcord_tsnet.so`, macOS:
`libconcord_tsnet.dylib`, Windows: `concord_tsnet.dll`), provided with the release archive and required to sit next to the executable.
The library is loaded only when `mesh.tailscale` is enabled; when the library file is missing, startup logs a failure,
and subsequent dialing through `TAILSCALE` also fails with the reason stated.

## enable

Whether to join the tailnet; disabled by default.

Accepts `true` or `false`; default `false`.

## hostname

The node's hostname in the tailnet; default empty; when empty, the device's system hostname is used.

## auth-key

Auth key used by the node to log in; default empty.

## control-url

Control service address; default empty; when empty, Tailscale's default control service is used; fill it in when connecting to a self-hosted control service.
The URL must start with `http://` or `https://` and include a host; a port and path may be attached; a username or password is not accepted.

```{.yaml linenums="1"}
mesh:
  tailscale:
    control-url: ""
```

## state-dir

Node state directory; default empty; when empty, `tailscale` under the home directory is used.
Resolved relative to the home directory, and it must lie in a subdirectory of the home directory.

```{.yaml linenums="1"}
mesh:
  tailscale:
    state-dir: ""
```

## ephemeral

Whether to use an ephemeral node: an ephemeral node's state is kept only in memory. Disabled by default.

Accepts `true` or `false`; default `false`.

```{.yaml linenums="1"}
mesh:
  tailscale:
    ephemeral: false
```

## accept-routes

Whether to accept subnet routes advertised by the tailnet; disabled by default.

Accepts `true` or `false`; default `false`.

## inbound

```{.yaml linenums="1"}
mesh:
  tailscale:
    inbound:
      tcp: [8080]
      udp: [41641]
```

Controls which ports on the device's loopback address peers in the tailnet can access. The only keys are `tcp` and `udp`, with port lists as values; ports must be between 1 and 65535 and must not repeat, and the node's own PeerAPI port must not appear in the `tcp` list. When this item is omitted or written as an empty mapping, no ports are opened. Standalone runs read the values from the configuration file; when driven by a host, the ports requested by the host are used and the configuration file values are ignored.

## exit-node

Exit node: fill in a node IP, a node name, or `auto:any` to select automatically. Default empty, meaning no exit node is used; leading and trailing whitespace in the value is ignored.

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node: ""
```

## exit-node-allow-lan-access

Whether access to the local LAN remains allowed while using an exit node; disabled by default.

Accepts `true` or `false`; default `false`.

```{.yaml linenums="1"}
mesh:
  tailscale:
    exit-node-allow-lan-access: false
```

## dialer-proxy

The node's own stream connections (control connection, DERP, etc.) are dialed through this outbound; the WireGuard UDP socket remains on the device's local network. Default empty;
cannot be set to `TAILSCALE`.

```{.yaml linenums="1"}
mesh:
  tailscale:
    dialer-proxy: ""
```

## interface-name

Network interface name bound by the node's own outbound connections; default empty; when empty, the top-level `interface-name` is used.

```{.yaml linenums="1"}
mesh:
  tailscale:
    interface-name: ""
```

## routing-mark

Routing mark for the node's own outbound connections; default `0`; when `0`, the top-level `routing-mark` is used.

```{.yaml linenums="1"}
mesh:
  tailscale:
    routing-mark: 0
```

## Routing and names

### TAILSCALE

When `enable: true`, the built-in outbound `TAILSCALE` is reserved. It is not counted in `include-all`, but it is added to `GLOBAL`;
users cannot define a proxy or proxy group named `TAILSCALE`, and rules can point traffic directly at it.

### MagicDNS

The following targets are taken over by the tailnet before the running mode (`rule`, `global`, `direct`) and rule evaluation:

- names managed by MagicDNS and split-DNS suffixes;
- IP addresses used inside the tailnet;
- subnet routes accepted when `accept-routes: true` is enabled, except routes overlapping the local interface subnets.

Connections carrying only domains outside the tailnet are not resolved in advance for subnet routes.
If the address selected by an IP rule, or the address that a final `DIRECT` actually tries to reach, falls within an accepted subnet route,
the connection is handled by `TAILSCALE` instead; domains whose rules point to a remote proxy stay with that proxy.
Connections whose inbound specifies an outbound through `proxy:` are not rerouted by the above checks.

DNS queries inside the tailnet are answered by the node's current DNS snapshot and do not fall back to the tailnet's default resolver.
The Tailscale service addresses `100.100.100.100` and `fd7a:115c:a1e0::53` do not provide resolution service,
and the `TAILSCALE` outbound refuses connections to these two addresses.

## Login

When there is no `auth-key` and no saved login identity, after logout, or when the key has expired,
the node requests a login URL from the control service while dialing keeps waiting. If no URL is obtained within 30 seconds, or dialing subsequently fails,
the request is treated as failed and is not retried automatically; the host can call `mesh.login` to request a new
login URL (without carrying the `auth-key` from the configuration).

After logout (`mesh.logout`), or after successfully joining the network with a login URL, this `auth-key` from the configuration is no longer sent.
This state persists across reloads and restarts until the key in the configuration is changed to another one.
With `ephemeral: true`, this state is forgotten along with memory.

### mesh.status {#mesh-status}

Through JSON-RPC `mesh.status`, the host can view the node state, login state
(`login.state` is `idle`, `fetching`, `ready` with `url`, or `failed` with `error`),
peer information, and traffic counters. When not enabled, the state is reported as `stopped`.

### mesh.watch {#mesh-watch}

Through JSON-RPC `mesh.watch`, the host can continuously observe the node state, login state, and peer nodes. When not enabled, the state is reported as `stopped`.

### Control methods {#mesh-control}

`mesh.setExitNode`, `mesh.login`, `mesh.logout`, and `mesh.ping` are used to control the running node.

## Runtime behavior


### reload

When the configuration is reloaded, if the `mesh.tailscale` settings have not changed, the running node is kept as is and does not log in again.

### network

When the device network changes or TUN starts, the node keeps its login identity and address and reopens its UDP socket on the new network.

### dialer-proxy

The node's own stream connections are sent through the outbound specified by `dialer-proxy`, while the WireGuard UDP socket remains on the device.
The 4096-byte buffer limit applies only to the TailnetSession datagram path, not to the above traffic through `dialer-proxy`.

### ping

The node runs on Concord's own IP stack and responds to ping requests from other nodes.
