# DNS

The `dns` outbound hijacks requests to the internal [DNS](../dns/index.md) module, and all requests are handled internally.

```{.yaml linenums="1"}
proxies:
- name: "dns-out"
  type: dns
```

No `server`/`port` is needed. For the remaining fields, see [Common Fields](./index.md).
