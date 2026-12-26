# DNS

When `dns` is selected as an outbound, traffic is handed over to the built-in [DNS](../dns/index.md) module, and the entire process stays inside the core.

```{.yaml linenums="1"}
proxies:
- name: "dns-out"
  type: dns
```

This type does not read `server` or `port`; see [Common Fields](./index.md) for the other options.
