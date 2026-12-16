# <span class="concord-new-title">Map Local</span> <span class="concord-new-badge">✦ New in Concord</span> {#map-local-page}

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

Parameters: `data-type`, `data`, `status-code`, `header`; an omitted `data-type` means `file` and an omitted `status-code` means 200, and for file data a URL `data` takes its content from that URL fetched in the background while a relative-path `data` is the corresponding file in `attachments`; lines enter the configuration `mitm.map-local` after the configuration's own lines (modules in module order, lines in line order, the list unchanged when this section is omitted), only the first matching line runs, and the request is not sent upstream.
