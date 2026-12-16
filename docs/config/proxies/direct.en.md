# DIRECT

Direct connection, supporting TCP and UDP.

```{.yaml linenums="1"}
proxies:
- name: "direct"
  type: direct
  ip-version: ipv4
  interface-name: eth0
  routing-mark: 1234
```

[Common Fields](./index.md)

No `server`/`port` is needed. `ip-version` determines the IP version used to resolve target domain names.
