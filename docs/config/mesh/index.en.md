---
description: "Concord Mesh: declaring the mesh networks this machine joins; Tailscale is currently supported."
---

# <span class="concord-new-title">Mesh</span> <span class="concord-new-badge">✦ Concord Architecture</span> {#mesh}

`mesh` declares the mesh networks this machine joins. After joining, that network
takes over its names, addresses, and routes, taking priority over the running mode
and routing rule evaluation.

There is currently one mesh type:

| Type | Description | Page |
|---|---|---|
| `mesh.tailscale` | Join a Tailscale tailnet or a self-hosted control service as a node | [Tailscale](tailscale.md) |

```{.yaml linenums="1"}
mesh:
  tailscale:
    enable: true
    hostname: laptop
    auth-key: tskey-auth-xxxx
    accept-routes: true
```

See the page for each type for its fields and behaviour.
