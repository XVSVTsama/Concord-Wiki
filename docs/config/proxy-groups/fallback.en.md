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

Selects the first member in list order that passes the health check; if all members are unavailable, it uses the first member.

After a member is selected manually, it is pinned and used, and dashboards likewise show it as `fixed`. Once that member is no longer available, the pin is revoked and selection by order resumes.

## Common Fields

See [Common Fields](./index.md) for the other common options.