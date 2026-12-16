# Profile

## profile

Both options accept `true/false`.

```{.yaml linenums="1"}
profile:
  store-selected: true
  # Store the API's proxy group selections for use at the next start. Default true
  store-fake-ip: false
  # Store the fake-ip mapping table; when a domain connects again, reuse its mapped address. Default false
```

### profile.store-selected

When running standalone, `store-selected` selections are written to `selected.bin` in the home directory. The write completes synchronously before the control API replies.

On start or reload, selections are restored by group name, and only if the selected node is still a member. When set to `false`, selection records are neither read nor written.

### profile.store-fake-ip

`store-fake-ip` mappings are kept in `fake-ip.cache` / `fake-ip6.cache` in the home directory.
