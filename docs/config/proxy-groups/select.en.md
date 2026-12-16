# Select

```{.yaml linenums="1"}
proxy-groups:
- name: Proxy
  type: select
  proxies:
  - ss
  - vmess
  - auto
  # default-selected: ss
  # disable-udp: true
```

Manual selection of a member. Connections go out through the currently selected member, and the selection can be switched via the API or a dashboard.

When nothing has been selected manually, `default-selected` is used. When that is not set, the first member is used.

## Common Fields

See [Common Fields](./index.md).

## default-selected

The name of the member selected by default. When it is empty or the given name is not in the group, the first member of the group is selected by default.

After a manual selection, the manual selection takes precedence.
