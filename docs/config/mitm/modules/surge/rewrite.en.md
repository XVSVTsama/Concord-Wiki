# <span class="concord-new-title">`[URL Rewrite]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#url-rewrite}

The syntax is that of `url-rewrite` in
[Rewrite lines](../../rewrite.md#url-rewrite).

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

## `[Header Rewrite]` {#header-rewrite}

The syntax is that of `header-rewrite` in
[Rewrite lines](../../rewrite.md#header-rewrite).

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## `[Body Rewrite]` {#body-rewrite}

The syntax is that of `body-rewrite` in
[Rewrite lines](../../rewrite.md#body-rewrite).

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

## `[Map Local]` {#map-local}

The syntax is that of `map-local` in
[Rewrite lines](../../rewrite.md#map-local).

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
```

When the data is a file, its content comes from the URL (fetched
in the background) or from the file a relative path corresponds to
in `attachments`.
