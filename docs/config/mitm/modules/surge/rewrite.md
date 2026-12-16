# <span class="concord-new-title">`[URL Rewrite]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#url-rewrite}

语法同[重写行](../../rewrite.md#url-rewrite)的 `url-rewrite`。

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

## `[Header Rewrite]` {#header-rewrite}

语法同[重写行](../../rewrite.md#header-rewrite)的 `header-rewrite`。

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## `[Body Rewrite]` {#body-rewrite}

语法同[重写行](../../rewrite.md#body-rewrite)的 `body-rewrite`。

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

## `[Map Local]` {#map-local}

语法同[重写行](../../rewrite.md#map-local)的 `map-local`。

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
```

数据为文件时，文件内容来自 URL（后台抓取），
或相对路径在 `attachments` 中对应的文件。
