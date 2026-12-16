# <span class="concord-new-title">重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

### <span class="concord-new-title">类型大小写</span> {#type-case}

类型不分大小写。

### <span class="concord-new-title">URL 正则</span> {#url-regex}

URL 正则不含空格，命中完整 URL 中的任一段即命中本行。

### <span class="concord-new-title">正则大小写</span> {#regex-case}

正则默认区分大小写，`(?i)` 表示不区分大小写。

### <span class="concord-new-title">落入位置</span> {#rewrite-targets}

各类型落入 `mitm.url-rewrite`、`mitm.header-rewrite`、`mitm.body-rewrite`、`mitm.map-local`、`mitm.script`。

**请求头重写 → URL 重写与 Map Local → 请求体重写 → 请求脚本**

**响应头重写 → 响应体重写 → 响应脚本**

处理顺序同配置自身的行。

### <span class="concord-new-title">只执行第一条</span> {#first-only}

`url-rewrite` 与 `map-local` 只执行第一条命中的行。

### <span class="concord-new-title">全部执行</span> {#all-run}

`header-rewrite` 与 `body-rewrite` 按列表顺序全部执行，后面的行看到前面改过的内容。

- [`url` / `url-and-header`](rewrite-url.md)
- [`reject` / `reject-200` / `reject-img` / `reject-dict` / `reject-array`](rewrite-reject.md)
- [`302` / `307`](rewrite-redirect.md)
- [`request-header` / `response-header`](rewrite-header.md)
- [`request-body` / `response-body` / `jsonjq-request-body` / `jsonjq-response-body`](rewrite-body.md)
- [`echo-response`](rewrite-echo-response.md)
- [`script-request-header` / `script-request-body` / `script-response-header` / `script-response-body` / `script-echo-response` / `script-analyze-echo-response`](rewrite-script.md)
