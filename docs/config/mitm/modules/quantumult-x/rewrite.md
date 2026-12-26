# 重写 {#rewrite}

Quantumult X 的重写行由 URL 正则、`url` 或 `url-and-header` 条件以及动作类型组成。类型决定这一行进入哪个重写列表、在哪个阶段执行；具体类型见文末的分类链接。

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

### 类型大小写 {#type-case}

类型名不区分大小写，例如 `reject-dict` 与 `REJECT-DICT` 作用相同。

### URL 正则 {#url-regex}

URL 正则取行首的空白分隔段，因此本身不能包含空格；它在完整 URL 的任意位置匹配成功就算命中本行。

### 正则大小写 {#regex-case}

正则默认区分大小写；`(?i)` 等内联标志使匹配忽略大小写。

### 落入位置 {#rewrite-targets}

不同类型分别进入 `mitm.url-rewrite`、`mitm.header-rewrite`、`mitm.body-rewrite`、`mitm.map-local`、`mitm.script` 五个列表，并按固定阶段执行：

请求方向依次处理请求头重写，再处理 URL 重写与 Map Local，然后处理请求体重写，最后运行请求脚本。

响应方向先处理响应头重写，再处理响应体重写，最后运行响应脚本。

模块中的行排在配置自身同类行之后，但遵循同样的阶段顺序。

### 只执行第一条 {#first-only}

`url-rewrite` 与 `map-local` 各自只执行第一条命中的行。

### 全部执行 {#all-run}

`header-rewrite` 与 `body-rewrite` 中所有命中的行按列表顺序执行，正文改写后面的行基于前面改写后的正文继续处理；各行的 URL 与头部条件则按该阶段开始时的内容判定，不受本阶段前面改写的影响。

- [URL 条件](rewrite-url.md)

- [拒绝动作](rewrite-reject.md)

- [重定向](rewrite-redirect.md)

- [头部重写](rewrite-header.md)

- [正文重写](rewrite-body.md)

- [`echo-response`](rewrite-echo-response.md)

- [脚本类型](rewrite-script.md)
