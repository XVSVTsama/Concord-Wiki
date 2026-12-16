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

The end result:

  * When the browser visits an IP lookup site, only ss1's IP is shown (i.e. the target site does not know ss2 exists)
  * To the outside, the core appears to be visiting only ss2 (i.e. your broadband ISP does not know ss1 exists)
  * Only ss2's server knows that ss1 is being visited (and ss2's server only knows that ss1 is being visited, not which target site is being accessed)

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

!!! note
    Unless there is a special need, do not choose any UDP-type protocol such as hy2/tuic/wg, or a protocol with TLS masquerading such as reality/shadowtls, for the node set up on your relayed VPS exit; your subscription node may not be able to pass these protocols correctly. The simplest ss AEAD or vmess protocol is recommended here.

### Connecting to subscription nodes through a specific socks proxy

```{.yaml linenums="1"}
proxies:
- { name: "socks1", type: "socks5" }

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

!!! note
    This only demonstrates the dialer-proxy configuration; you may need further configuration to ensure that processes such as subscription downloading and DNS resolution also go through that socks proxy.

## Writing a Multi-hop Chain

A proxy-group does not directly support dialer-proxy; a multi-hop chain is formed by setting `dialer-proxy` on the later-hop node.

### A chain containing multiple select groups

To form a two-hop chain of "first via select1, then via select2", define the second-hop nodes in a proxy-provider. Use override to set `dialer-proxy` on all proxies in that provider, pointing to the first-hop group:

```{.yaml linenums="1"}
proxies:
  - { name: "proxy1", type: "socks5" }
  - { name: "proxy2", type: "socks5" }
proxy-groups:
  - { name: "select1", type: select, proxies: ["proxy1", "proxy2"] }
  - { name: "select2", type: select, use: ["provider1"] }
proxy-providers:
  provider1:
    type: inline
    override:
      dialer-proxy: select1
    payload:
      - { name: "proxy3", type: "socks5" }
      - { name: "proxy4", type: "socks5" }
rules:
  - MATCH,select2
```

!!! note
    A `hysteria2` node with `realm-opts` enabled cannot also have `dialer-proxy` set; the UDP transport of `mieru` cannot have `dialer-proxy` set.
