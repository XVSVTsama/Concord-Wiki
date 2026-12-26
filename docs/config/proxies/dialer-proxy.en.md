# dialer-proxy

```{.yaml linenums="1"}
proxies:
- name: "ss1"
  dialer-proxy: dialer
  # ... 其余节点字段

- name: "ss2"
  # ... 其余节点字段

proxy-groups:
- name: dialer
  type: select
  proxies:
  - ss2

rules:
  - MATCH,ss1
```

`dialer-proxy` specifies which egress a node uses when establishing its underlying connection; the value is the `name` of a [proxy group](../proxy-groups/index.md) or [outbound proxy](../proxies/index.md). Nodes in a proxy provider can have it set uniformly through `override.dialer-proxy`; see [Proxy Providers](../proxy-providers/index.md).

In the example, the actual connection of `ss1` is first carried by `ss2`.

When traffic is forwarded through ss1, the chain is linked as follows: the core first generates the encapsulation for ss1's destination, then hands it to the ss2 wrapper to deliver via ss2 to the ss2 server, which forwards it to the ss1 server and finally to the destination.

## Multi-hop Chains

In a multi-hop chain, a later node points to the previous hop's outbound through `dialer-proxy`.

### Chain with Multiple select Groups

When a chain passes through multiple `select` groups, the next-hop nodes have `dialer-proxy` set uniformly through the `proxy-provider`'s `override`, pointing to the proxy group that contains the previous hop:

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

When `hysteria2` has `realm-opts` enabled, `dialer-proxy` cannot be configured at the same time.
