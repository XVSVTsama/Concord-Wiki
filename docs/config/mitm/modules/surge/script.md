# <span class="concord-new-title">`[Script]`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script}

语法同[脚本](../../script.md)。

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

类型：

| 类型 | 说明 |
|---|---|
| `http-request`、`http-response` | 请求发出前、响应返回后，`pattern` 命中时运行 |
| `cron` | 按 `cronexp` 定时运行 |
| `event` | 事件发生时运行 |
| `generic` | 由宿主手动运行 |
| `rule` | 被 `SCRIPT` 规则引用时回答是否命中 |
| `dns` | 被 `[Host]` 的 `script:` 引用时回答解析结果 |

`event` 的值为 `network-changed`、`engine-started`、`profile-reloaded`。
`enable=false`、`enabled=false` 时脚本不运行。

`script-path` 为 URL 时脚本文件在后台抓取；
为相对路径时，脚本文件为 `attachments` 中对应的文件。
