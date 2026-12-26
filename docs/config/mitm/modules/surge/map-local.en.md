# Map Local {#map-local}

Once a rule defined in the `[Map Local]` section matches the request URL, it directly constructs an HTTP response locally and returns it, no longer forwarding the request upstream.

```text
[Map Local]
^http://surgetest\.com/json data-type=text data="{}" status-code=500
^http://surgetest\.com/gif data-type=tiny-gif
^http://surgetest\.com/file data-type=file data="data/map-local.json" header="a:b|foo:bar"
^http://surgetest\.com/base64 data="dGVzdA==" data-type=base64
```

Each line begins with a regex matching the full URL, followed by several whitespace-separated parameters. Only requests passing through the HTTP engine are subject to these rules; for HTTPS, MITM decryption must first be enabled for the corresponding host.

## Parameters {#parameters}

| Parameter | Description |
| --- | --- |
| `data-type` | Type of the response body; available values are `file` (default), `text`, `json`, `tiny-gif` or `base64` |
| `data` | File path/URL, text to return or Base64 content; ignored for `tiny-gif` |
| `header` | Additional response headers, with multiple `field:value` items separated by `|` |
| `status-code` | HTTP status code to return, default `200`, allowed range 200–999 |

When `data-type=json`, the response body is sent as JSON text, with `Content-Type` set to `application/json`. If `data` of type `file` is written as a URL, the file is downloaded and cached; other forms must correspond to an attachment key present in this module's `attachments`, and a missing attachment causes the entire line to be ignored. The `update-interval` parameter is not parsed and has no effect even if supplied. If the content type is not specified through `header`, `Content-Type` is inferred from the data type or file extension.