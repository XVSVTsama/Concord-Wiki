# 本地文件映射 {#map-local}

`[Map Local]` 段定义的规则一旦匹配请求 URL，就直接在本地构造 HTTP 响应返回，不再把请求转发给上游。

```text
[Map Local]
^http://surgetest\.com/json data-type=text data="{}" status-code=500
^http://surgetest\.com/gif data-type=tiny-gif
^http://surgetest\.com/file data-type=file data="data/map-local.json" header="a:b|foo:bar"
^http://surgetest\.com/base64 data="dGVzdA==" data-type=base64
```

每行以匹配完整 URL 的正则开头，其后是用空白分隔的若干个参数。只有经过 HTTP 引擎的请求才会套用这些规则；对于 HTTPS，还要先为相应主机打开 MITM 解密。

## 参数 {#parameters}

| 参数 | 说明 |
| --- | --- |
| `data-type` | 响应正文的类型，可选 `file`（默认）、`text`、`json`、`tiny-gif` 或 `base64` |
| `data` | 文件路径/URL、要返回的文本或 Base64 内容；`tiny-gif` 下忽略此参数 |
| `header` | 附加的响应头，多个 `字段:值` 之间用 `|` 分隔 |
| `status-code` | 返回的 HTTP 状态码，默认 `200`，可写范围为 200–999 |

当 `data-type=json` 时，响应正文按 JSON 文本发送，`Content-Type` 为 `application/json`。`file` 类型的 `data` 如果写的是 URL，会下载并缓存该文件；其余写法必须对应本模块 `attachments` 中存在的附件键，找不到附件会导致整行被忽略。`update-interval` 参数不会被解析，填了也不起作用。若没有通过 `header` 指定内容类型，`Content-Type` 将依据数据类型或文件后缀推断。