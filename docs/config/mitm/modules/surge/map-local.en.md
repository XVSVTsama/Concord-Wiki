# <span class="concord-new-title">Map Local</span> <span class="concord-new-badge">✦ New in Concord</span> {#map-local-page}

Each section's lines follow the configuration's own lines in the corresponding list, in module order and then line order.

Omitting a section leaves the corresponding configuration list unchanged.

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

- `data-type`
- `data`
- `status-code`
- `header`

### <span class="concord-new-title">Parameters omitted</span>

`data-type` omitted is `file`.

`status-code` omitted is 200.

### <span class="concord-new-title">Position and execution</span>

The lines enter the configuration's `mitm.map-local` after its own lines.

Only the first matching line runs; the request does not go upstream.

### <span class="concord-new-title">Source of file data</span>

```text
[Map Local]
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
^https://cdn\.example\.com/app\.js data=app.js
```

When the data is a file, a `data` written as a URL takes its content from that URL, fetched in the background.

A `data` written as a relative path takes the corresponding file in `attachments`.
