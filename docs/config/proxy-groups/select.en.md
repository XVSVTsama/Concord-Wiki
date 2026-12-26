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

This is a manual selection group: connections go out through the currently selected member, and the selection can be switched from a dashboard or the API.

When no manual selection has been made, `default-selected` is used; when that value is not set, the first member of the group is used.

## Common Fields

See [Common Fields](./index.md) for the other common options.

## default-selected

Specifies the member to use when no manual selection has been made. If the value is empty, or the written name is not among the current members, it falls back to the first member of the group.

Once a manual selection occurs, the manual selection takes precedence.