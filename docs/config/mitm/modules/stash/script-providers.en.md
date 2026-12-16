# <span class="concord-new-title">Script management</span> <span class="concord-new-badge">✦ New in Concord</span> {#script-providers}

`script-providers` gives script code by name, its keys matching the `name` of `http.script` and `cron.script` items, and one item may be referenced from several places under the same `name`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

The code comes from the item's `url`, `path` or `payload`, in that priority order.

## <span class="concord-new-field">url</span> {#url}

```yaml
    url: https://cdn.test/clean.js
```

Type: string. Omitted, the item's `path` is used, and failing that its `payload`.

## <span class="concord-new-field">path</span> {#path}

```yaml
    path: clean.js
```

Type: string. Omitted, the item's `payload` is used; when `url` is given, `url` wins.

## <span class="concord-new-field">payload</span> {#payload}

```yaml
    payload: |
      $done();
```

Type: string, the full script text. Omitted, the code comes from the item's `url` or `path`.
