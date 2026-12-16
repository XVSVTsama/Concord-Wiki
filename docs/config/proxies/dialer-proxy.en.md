# dialer-proxy

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... remaining node fields

- name: "ss2"
  # ... remaining node fields

proxy-groups:
- name: dialer
  type: select
  proxies:
  - ss2

rules:
  - MATCH,ss1
```

Specifies that the current `proxies` entry establishes its network connection through `dialer-proxy`. The value can be the `name` of a [proxy group](../proxy-groups/index.md) / [outbound proxy](../proxies/index.md).

In the example above, ss1 establishes its connection through ss2.

When proxying through ss1, this forms a proxy chain: `core ---ss1--> ss2 wrapper ===ss2==> ss2 server ---ss1--> ss1 server --> target`

## Common Examples

### Relaying your own VPS exit through a subscription node

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... remaining node fields

proxy-providers:
  provider1:
    type: http
    url: "http://test.com"

proxy-groups:
- name: dialer
  type: select
  use:
  - provider1

rules:
  - MATCH,ss1
```

Here, put the subscription URL in provider1 and the node set up on your own VPS in ss1. When browsing, the IP shown is ss1's.

### Connecting to subscription nodes through a specific socks proxy

```{.yaml linenums="1"}
proxies:
- { name: "socks1", type: "socks5", server: server, port: 1080 }

proxy-providers:
  provider1:
    type: http
    url: "http://test.com"
    override:
      dialer-proxy: socks1

proxy-groups:
- name: select1
  type: select
  use:
  - provider1

rules:
  - MATCH,select1
```

This example applies when external network access is only possible through a specific socks proxy (such as an environment with internal/external network isolation). Put the socks configuration provided by the environment in socks1 and the subscription URL in provider1; when browsing, the IP shown is that of a node in the subscription.

## Multi-hop Chains

A multi-hop chain is formed by setting `dialer-proxy` on the later-hop node.

### A chain containing multiple select groups

To form a two-hop chain of "first via select1, then via select2", define the second-hop nodes in a proxy-provider. Use override to set `dialer-proxy` on all proxies in that provider, pointing to the first-hop group:

```{.yaml linenums="1"}
proxies:
  - { name: "proxy1", type: "socks5", server: server, port: 1080 }
  - { name: "proxy2", type: "socks5", server: server, port: 1080 }
proxy-groups:
  - { name: "select1", type: select, proxies: ["proxy1", "proxy2"] }
  - { name: "select2", type: select, use: ["provider1"] }
proxy-providers:
  provider1:
    type: inline
    override:
      dialer-proxy: select1
    payload:
      - { name: "proxy3", type: "socks5", server: server, port: 1080 }
      - { name: "proxy4", type: "socks5", server: server, port: 1080 }
rules:
  - MATCH,select2
```

!!! note
    A `hysteria2` node with `realm-opts` enabled cannot also have `dialer-proxy` set.
