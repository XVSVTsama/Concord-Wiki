# Fallback

```{.yaml linenums="1"}
proxy-groups:
- name: "fallback"
  type: fallback
  proxies:
  - ss
  - vmess
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  # lazy: true
```

Selects the first member, in member order, that passes the health check. When all members are unavailable, the first member is used.

After a member is selected manually, that member is pinned and the dashboard shows it as `fixed`. When that member becomes unavailable, selection by order resumes.

## Common Fields

See [Common Fields](./index.md).
