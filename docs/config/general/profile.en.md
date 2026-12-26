# Cache

## profile

Both options accept `true` or `false`.

```{.yaml linenums="1"}
profile:
  store-selected: true
  # Store the API's proxy group selections for use on the next start; default true
  store-fake-ip: false
  # Store the fake-ip mapping table; when a domain connects again, reuse its original mapped address; default false
```

### profile.store-selected

`profile.store-selected` defaults to `true`. In standalone mode, proxy group selections modified or cleared through the control API are synchronously written to `selected.bin` in the home directory, and the write completes before the API returns its response; a failed write is logged, but the selection still takes effect.

On startup or reload, saved selections are restored by proxy group name, provided the originally selected node is still in the member list; external providers are checked against their first available list. New manual selections or clear operations take precedence over old records. When set to `false`, this selection file is neither read nor written.

### profile.store-fake-ip

`profile.store-fake-ip` defaults to `false`. When enabled, fake-ip mappings are stored in `fake-ip.cache` and `fake-ip6.cache` in the home directory; each address pool retains at most 65,536 entries, and while unsaved changes exist, the whole file is written back every 5 minutes from the first change, and immediately on graceful exit or configuration reload. If the process is forcibly terminated, the parts not yet written back may be lost.
