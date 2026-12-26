# DIRECT

No proxy protocol is used; both TCP and UDP are sent directly.

```{.yaml linenums="1"}
proxies:
- name: "direct"
  type: direct
  ip-version: ipv4
  interface-name: eth0
  routing-mark: 1234
```

[Common Fields](./index.md)

This type does not accept `server` or `port`; which IP version is used when resolving destination domain names is controlled by `ip-version`.
