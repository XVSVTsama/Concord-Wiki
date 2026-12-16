# <span class="concord-new-title">本地文件映射</span> <span class="concord-new-badge">✦ Concord 新增</span> {#map-local-page}

## <span class="concord-new-title">`[Map Local]`</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
```

参数：`data-type`、`data`、`status-code`、`header`。

`data-type` 省略时为 `file`，`status-code` 省略时为 200。

数据为文件时，`data` 为 URL 的文件内容来自该 URL 并在后台抓取；为相对路径的文件为 `attachments` 中对应的文件。

行进入配置 `mitm.map-local`，跟在配置自身行之后。

模块间按模块顺序，段内按行序；省略本段时该列表保持不变。

只执行第一条命中的行，请求不发往上游。
