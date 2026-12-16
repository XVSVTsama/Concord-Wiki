# <span class="concord-new-title">URL、头部与正文重写及本地文件映射</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

本页的四个段各为一类重写行，语法同[重写行](../../rewrite.md)。
各段的行跟在配置对应列表的自身行之后，
模块间按模块顺序，段内按行序。省略的段
对应的配置列表保持不变。

| 段 | 配置列表 | 命中行 |
|---|---|---|
| `[URL Rewrite]` | `mitm.url-rewrite` | 第一条 |
| `[Header Rewrite]` | `mitm.header-rewrite` | 全部，按顺序 |
| `[Body Rewrite]` | `mitm.body-rewrite` | 全部，按顺序 |
| `[Map Local]` | `mitm.map-local` | 第一条 |

## <span class="concord-new-field">URL 重写段（[URL Rewrite]）</span> {#url-rewrite}

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

每行语法同[重写行](../../rewrite.md#url-rewrite)的
`url-rewrite`：URL 正则、替换 URL 与动作，
动作省略时为 `header`，拒绝类动作以 `_`
占替换 URL 的位置。行进入配置 `mitm.url-rewrite`，
跟在配置自身行之后；只执行第一条命中的行。
`header` 改写后的新 URL 再由 `[Map Local]`
判定命中，拒绝与重定向直接应答。

## <span class="concord-new-field">头部重写段（[Header Rewrite]）</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

每行语法同[重写行](../../rewrite.md#header-rewrite)的
`header-rewrite`：方向前缀、URL 正则与头部动作，
方向前缀省略时为 `http-request`。行进入配置
`mitm.header-rewrite`，跟在配置自身行之后；
命中的行全部按顺序执行，后面的行看到前面
改过的头部。请求头重写在 URL 重写之前，
响应头重写在响应正文重写之前。

## <span class="concord-new-field">正文重写段（[Body Rewrite]）</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

每行语法同[重写行](../../rewrite.md#body-rewrite)的
`body-rewrite`，方向前缀必填：正则形式为
正文正则与替换成对出现，jq 形式为方向前缀
带 `-jq` 后跟 jq 表达式。行进入配置
`mitm.body-rewrite`，跟在配置自身行之后；
命中的行全部按顺序执行，后面的行看到前面
改过的正文。

## <span class="concord-new-field">本地文件映射段（[Map Local]）</span> {#map-local}

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
^https://cdn\.example\.com/app\.js data=app.js
```

每行语法同[重写行](../../rewrite.md#map-local)的
`map-local`：URL 正则与 `data-type`、`data`、
`status-code`、`header` 参数，`data-type`
省略时为 `file`，`status-code` 省略时为 200。
行进入配置 `mitm.map-local`，跟在配置自身行
之后；只执行第一条命中的行，请求不发往上游。

数据为文件时，`data` 为 URL 的，文件内容
来自该 URL（后台抓取）；`data` 为相对路径的，
文件为 `attachments` 中对应的文件。
