# <span class="concord-new-title">URL、头部与正文重写及本地文件映射</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

各段的行跟在配置对应列表的自身行之后，模块间按模块顺序，段内按行序。

省略的段对应的配置列表保持不变。

## <span class="concord-new-title">`[URL Rewrite]`</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

### <span class="concord-new-title">动作省略</span>

```text
[URL Rewrite]
^https://api\.example\.com/v1/ https://api.example.com/v2/
```

动作省略时为 `header`。

### <span class="concord-new-title">拒绝类动作</span>

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

拒绝类动作以 `_` 占替换 URL 的位置。

### <span class="concord-new-title">位置与执行</span>

行进入配置 `mitm.url-rewrite`，跟在配置自身行之后。

只执行第一条命中的行。

### <span class="concord-new-title">`header` 改写之后</span>

`header` 改写后的新 URL 再由 `[Map Local]` 判定命中。

拒绝与重定向直接应答。

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

### <span class="concord-new-title">方向前缀省略</span>

```text
[Header Rewrite]
^https://api\.example\.com/ header-add X-Client concord
```

方向前缀省略时为 `http-request`。

### <span class="concord-new-title">位置与执行</span>

行进入配置 `mitm.header-rewrite`，跟在配置自身行之后。

命中的行全部按顺序执行，后面的行看到前面改过的头部。

### <span class="concord-new-title">与 URL、正文重写的先后</span>

请求头重写在 URL 重写之前。

响应头重写在响应正文重写之前。

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

方向前缀必填。

### <span class="concord-new-title">正则形式</span>

```text
[Body Rewrite]
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-title">jq 形式</span>

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

### <span class="concord-new-title">位置与执行</span>

行进入配置 `mitm.body-rewrite`，跟在配置自身行之后。

命中的行全部按顺序执行，后面的行看到前面改过的正文。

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
