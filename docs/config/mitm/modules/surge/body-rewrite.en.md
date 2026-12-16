# <span class="concord-new-title">Body Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#body-rewrite-page}

Each section's lines follow the configuration's own lines in the corresponding list, in module order and then line order.

Omitting a section leaves the corresponding configuration list unchanged.

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

The direction prefix is required.

### <span class="concord-new-title">Regular-expression form</span>

```text
[Body Rewrite]
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-title">jq form</span>

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.body-rewrite` after its own lines.

All matching lines run in order, later lines seeing the body earlier lines changed.

