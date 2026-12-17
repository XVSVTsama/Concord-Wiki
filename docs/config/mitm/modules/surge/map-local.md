# <span class="concord-new-title">本地文件映射</span> {#map-local}

`[Map Local]` 在 URL 命中时直接生成 HTTP 响应，不向上游发送请求。

```text
[Map Local]
^http://surgetest\.com/json data-type=text data="{}" status-code=500
^http://surgetest\.com/gif data-type=tiny-gif
^http://surgetest\.com/file data-type=file data="data/map-local.json" header="a:b|foo:bar"
^http://surgetest\.com/base64 data="dGVzdA==" data-type=base64
```

每行第一个参数是匹配完整 URL 的正则，后面是空格分隔的参数。仅经过 HTTP 引擎的请求适用；HTTPS 必须先启用对应主机的 MITM。

## 参数
#parameters

| 参数 | 说明 |
| --- | --- |
| `data-type` | `file`（默认）、`text`、`tiny-gif` 或 `base64` |
| `data` | 文件路径/URL、文本内容或 Base64 数据；`tiny-gif` 忽略 |
| `header` | 返回头部，多个 `字段:值` 用 `|` 分隔 |
| `status-code` | 返回状态码，默认 200，范围 200–999 |
| `update-interval` | `file` 类型远程 URL 的重新下载间隔，默认 86400 秒；负数停用自动更新 |

相对文件路径相对于配置文件目录；远程文件会下载并缓存。未提供 `header` 时，Surge 会根据数据类型或文件扩展名推断 `Content-Type`。