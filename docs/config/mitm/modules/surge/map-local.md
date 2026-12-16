# <span class="concord-new-title">本地文件映射</span> <span class="concord-new-badge">✦ Concord 新增</span> {#map-local-page}

各段的行跟在配置对应列表的自身行之后，模块间按模块顺序，段内按行序。

省略的段对应的配置列表保持不变。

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

### <span class="concord-new-title">参数省略</span>

`data-type` 省略时为 `file`。

`status-code` 省略时为 200。

### <span class="concord-new-title">位置与执行</span>

行进入配置 `mitm.map-local`，跟在配置自身行之后。

只执行第一条命中的行，请求不发往上游。

### <span class="concord-new-title">文件数据的来源</span>

```text
[Map Local]
^https://cdn\.example\.com/lib\.js data=https://cdn.test/lib.js
^https://cdn\.example\.com/app\.js data=app.js
```

数据为文件时，`data` 为 URL 的，文件内容来自该 URL，在后台抓取。

`data` 为相对路径的，文件为 `attachments` 中对应的文件。
