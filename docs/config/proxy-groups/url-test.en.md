# Url-test

```{.yaml linenums="1"}
proxy-groups:
- name: "auto-select"
  type: url-test
  proxies:
  - ss
  - vmess
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  # tolerance: 50
  # lazy: true
```

Automatically selects a member by health check latency, using the available member with the lowest latency; when all members are unavailable, the first member is used.

After a member is selected manually, that member is pinned and the dashboard shows it as `fixed`. When that member becomes unavailable, selection is automatic for the time being but the pin is kept, and the member is pinned again once it recovers; unlike `fallback`, where unavailability revokes the pin.

## Common Fields

See [Common Fields](./index.md).

## tolerance

The tolerance for switching nodes, in milliseconds. The default is `0` and the maximum is `65535`; values above that are treated as `65535`.

While the current member is still available and its latency does not exceed the lowest latency plus the tolerance, no switch occurs. This avoids frequent hopping between members with similar latency.
