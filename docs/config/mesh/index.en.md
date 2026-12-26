---
description: "Concord Mesh: declaring the mesh networks this machine joins; Tailscale is currently supported."
---

# Mesh {#mesh}

`mesh` declares the mesh networks this machine joins. After a network is joined, its names, addresses, and routes are taken over by that network,
and take effect ahead of the running mode and routing rules.

The following mesh types are currently supported:

## mesh.tailscale

Join a Tailscale tailnet or a self-hosted control service as a node.

[Tailscale](tailscale.md)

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

For the fields and runtime behavior of each type, see its page.
