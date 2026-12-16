# <span class="concord-new-title">URL Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#url-rewrite-page}

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

An omitted action means `header`, and `reject` and similar actions put `_` in place of the replacement URL; lines enter the configuration `mitm.url-rewrite` after the configuration's own lines (modules in module order, lines in line order, the list unchanged when this section is omitted), only the first matching line runs, the new URL after a `header` rewrite is then matched against `[Map Local]`, and rejects and redirects are answered directly.
