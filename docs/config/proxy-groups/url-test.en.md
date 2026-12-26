# Url-test

```{.yaml linenums="1"}
proxy-groups:
- name: "自动选择"
  type: url-test
  proxies:
  - ss
  - vmess
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  # tolerance: 50
  # lazy: true
```

Automatically selects a route based on health-check latency: among available members it takes the one with the lowest latency; if no member is available, it uses the first member.

After a member is pinned manually, it is used preferentially, and dashboards show this state as `fixed`. When that member is temporarily unavailable, the group first selects another member automatically but does not revoke the pin; once it becomes available again, the group returns to that pinned member. A `fallback` group, by contrast, revokes the pin immediately when the pinned member becomes unavailable.

## Common Fields

See [Common Fields](./index.md) for the other common options.

## tolerance

The latency difference allowed when switching members, in milliseconds. The default is `0` and the maximum is `65535`; values above the maximum are treated as `65535`.

When the currently selected member is still available and its latency is no higher than the lowest latency plus the tolerance, it does not switch to another member, reducing back-and-forth switching between members with similar latency.