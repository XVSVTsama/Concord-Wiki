# <span class="concord-new-title">Map Local</span> <span class="concord-new-badge">✦ New in Concord</span> {#map-local-page}

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

Parameters: `data-type`, `data`, `status-code`, `header`.

An omitted `data-type` means `file`; an omitted `status-code` means 200.

For file data, a URL `data` takes its content from that URL fetched in the background; a relative-path `data` is the corresponding file in `attachments`.

Lines enter the configuration `mitm.map-local` after the configuration's own lines.

Modules in module order, lines in line order; the list is unchanged when this section is omitted.

Only the first matching line runs, and the request is not sent upstream.
