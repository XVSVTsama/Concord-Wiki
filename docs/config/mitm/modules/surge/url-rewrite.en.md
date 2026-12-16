# <span class="concord-new-title">URL Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#url-rewrite-page}

Each section's lines follow the configuration's own lines in the corresponding list, in module order and then line order.

Omitting a section leaves the corresponding configuration list unchanged.

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

### <span class="concord-new-title">Action omitted</span>

```text
[URL Rewrite]
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

The action omitted is `header`.

### <span class="concord-new-title">Reject actions</span>

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

A reject action holds the replacement URL's place with `_`.

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.url-rewrite` after its own lines.

Only the first matching line runs.

### <span class="concord-new-title">After a `header` rewrite</span>

After a `header` rewrite, `[Map Local]` judges the new URL.

A rejection or redirect answers directly.

