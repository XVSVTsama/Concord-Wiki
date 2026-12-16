---
description: "Concord MITM 重写行：url-rewrite、header-rewrite、body-rewrite、map-local 与 request-body-mock 语法。"
---

# <span class="concord-new-title">重写行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

行内以空格分字段，双引号括起的片段是一个字段。URL 模式与各正则均为正则表达式。

请求依次经过请求头重写、URL 重写与 Map Local、请求体 mock、请求体重写、请求脚本。
响应依次经过响应头重写、响应体重写、响应脚本。

`header-rewrite`、`body-rewrite`、`map-local` 与 HTTP 脚本可在 URL 后带头部条件
`request-head <正则>`，响应类规则还可带 `response-head <正则>`。
条件匹配整个头部文本：请求行或状态行在前，其后每行一个 `Name: value`，行尾为 CRLF。
各阶段的规则在阶段开始时选定，阶段内的重写不改变条件所见内容。

## <span class="concord-new-field">url-rewrite</span>

```text
<URL 正则> <替换 URL> [header|302|307]
<URL 正则> [替换 URL] <reject 类动作>
<URL 正则> <reject 类动作> _
<URL 正则> url <动作> [替换 URL]
<URL 正则> <头部正则> url-and-header <动作> [替换 URL]
```

`header`、`302`、`307` 必须给出替换 URL。reject 类动作不需要替换 URL，
写 `_` 占位也可以。替换 URL 可引用捕获组：`$1`、`${name}`、`$&`（整个命中）、
`$$`（字面 `$`）。

- ***`header`*** 缺省动作，改写请求 URL 后继续发送
- ***`302`***、***`307`*** 以该状态码重定向到替换 URL
- ***`reject`*** 拒绝请求
- ***`reject-200`*** 以 200 空响应应答
- ***`reject-img`***（或 `reject-tinygif`）应答 1×1 GIF
- ***`reject-dict`*** 应答 `{}`
- ***`reject-array`*** 应答 `[]`
- ***`url-and-header`*** URL 命中后再以头部正则匹配请求头，两者都命中才执行

## <span class="concord-new-field">header-rewrite</span>

```text
[http-request|http-response] <URL 正则> [request-head <正则>] [response-head <正则>] <动作> …
```

缺省为 `http-request`。动作：

- ***`header-add <名> <值>`*** 添加头部
- ***`header-replace <名> <值>`*** 替换头部值
- ***`header-del <名>`*** 删除头部
- ***`header-replace-regex <名> <正则> <替换>`*** 对头部值做正则替换
- ***`header-text-replace <正则> <替换>`*** 对整个头部文本做正则替换，
  可改方法、路径、状态与头部。请求目标主机、`Content-Length`、`Transfer-Encoding`
  不可改。替换结果不是合法头部时保持原样

`Content-Length` 与 `Transfer-Encoding` 不能用单头部动作重写。
`header-add` 与 `header-replace` 的值取行尾余下全部文本，可含空格。
动作名与 `http-request`/`http-response` 不区分大小写。

## <span class="concord-new-field">body-rewrite</span>

```text
http-request|http-response <URL 正则> [头部条件…] <正文正则> <替换> [<正文正则> <替换> …]
http-request-jq|http-response-jq <URL 正则> [头部条件…] <jq 表达式>
```

正则形式按多行匹配，成对给出模式与替换。jq 形式以 jq 表达式变换 JSON 正文。
表达式超时（5 秒）或输出嵌套达 128 层时，正文原样通过。

## <span class="concord-new-field">map-local 与 request-body-mock</span> {#map-local}

```text
<URL 正则> [request-head <正则>] data-type=<类型> data=<数据> [status-code=<码>] [header=<头部>]
```

`data-type` 可选值 `text/json/base64/tiny-gif/file`：

- ***`text`*** 文本正文，缺省 `Content-Type` 为 `text/plain; charset=utf-8`
- ***`json`*** 文本正文，缺省 `Content-Type` 为 `application/json`
- ***`base64`*** base64 编码的正文，缺省 `Content-Type` 为 `application/octet-stream`
- ***`tiny-gif`*** 1×1 GIF，`data` 不用，缺省 `Content-Type` 为 `image/gif`
- ***`file`*** 缺省值，资源目录中的文件名。`Content-Type` 按扩展名推断，
  未知为 `application/octet-stream`

不写 `data-type` 时按 `file` 读。`status-code` 缺省 200，可选值 200–999。
`header` 给出应答头部：含 `:` 时以 `|` 分隔多条
`Name: value`，否则按 base64 解码后以换行分隔。
头部未给出 `Content-Type` 时用上面的缺省值。

`request-body-mock` 取相同参数，但不带 `status-code`。
第一条命中的行把其数据作为请求体发往上游，原本无请求体的请求也一样。
`header` 覆盖到请求头上。其后的请求体重写与请求脚本看到的是替换后的正文。
