# <span class="concord-new-title">Header Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#header-rewrite-page}

Each section's lines follow the configuration's own lines in the corresponding list, in module order and then line order.

Omitting a section leaves the corresponding configuration list unchanged.

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

### <span class="concord-new-title">Direction prefix omitted</span>

```text
[Header Rewrite]
^https://api\.example\.com/ header-add X-Client concord
```

The direction prefix omitted is `http-request`.

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.header-rewrite` after its own lines.

All matching lines run in order, later lines seeing the headers earlier lines changed.

### <span class="concord-new-title">Order with URL and body rewrite</span>

Request header rewrite comes before URL rewrite.

Response header rewrite comes before response body rewrite.

