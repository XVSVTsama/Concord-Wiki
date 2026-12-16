# <span class="concord-new-title">[Rewrite]</span> 旧式行 <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite-legacy}

旧式行的顺序为 URL 正则、动作、值，字段之间以空格或制表符分隔：

```text
<URL 正则> [-|_] <动作> <值…>
```

- 双引号括起的内容是一个字段，其中的 `\"` 表示字面引号。
- 字段开头或等号后的单引号括起内容；其余位置的单引号是普通字符。
- 正则与动作之间的 `-` 或 `_` 是可选分隔符。
- 动作名不区分大小写。

## 拒绝类动作

拒绝类动作无值，命中即应答，不再向上游发送：

| 动作 | 应答 |
|---|---|
| `reject`、`reject-drop`、`reject-no-drop` | 拒绝请求 |
| `reject-200` | 200 空响应 |
| `reject-img`、`reject-tinygif` | 1×1 GIF |
| `reject-dict` | `{}` |
| `reject-array` | `[]` |
| `reject-video` | 200，空的 `video/mp4` 正文 |

## 改写 URL

| 写法 | 说明 |
|---|---|
| `<正则> 302 <目标>`、`<正则> 307 <目标>` | 以该状态码重定向到目标 |
| `<正则> header <目标>` | 改写请求 URL 后继续发送 |
| `<正则> <目标> 302\|307\|header` | 动作写在目标之后，含义相同 |
| `<正则> <目标>` | 只写目标，效果同 `header` |
| `<正则> url …` | 写法与效果同[重写行](../../rewrite.md#url-rewrite)的 `url` 形式 |

## 头部动作

头部动作为 `header-add`、`header-del`、`header-replace`、
`header-replace-regex`。可带 `request-`/`response-` 前缀；
不带前缀时改请求头。一行可写多组：

| 动作 | 每组写法 | 说明 |
|---|---|---|
| `header-add` | `<名> <值>` | 添加头部 |
| `header-replace` | `<名> <值>` | 替换头部值 |
| `header-del` | `<名>` | 删除头部 |
| `header-replace-regex` | `<名> <正则> <替换>` | 对头部值做正则替换 |

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
^https://api\.example\.com/ response-header-del Server
```

## 正文动作

正文动作可带 `request-`/`response-` 前缀；不带前缀时改请求正文：

| 动作 | 写法 | 说明 |
|---|---|---|
| `body-replace-regex` | `<正则> <替换> …` | 成对给出，可多对 |
| `body-json-jq` | `<jq 表达式>` | 表达式是行尾余下文本；首尾成对引号不属于表达式 |
| `body-json-add` | `<键路径> <值> …` | 成对给出；路径不存在也写入 |
| `body-json-replace` | `<键路径> <值> …` | 成对给出；路径不存在或为 `null` 时不写入 |
| `body-json-del` | `<键路径> …` | 删除这些路径 |

键路径点分写，`[n]` 是数组项，可带 `$` 前缀，
如 `data.ads[0]`、`$.data.ads`。值是 JSON 值（数字、布尔、`null`、
对象、数组、引号字符串）；非 JSON 文本是字符串值。
字符串中的 `\x20` 表示空格。

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
^https://api\.example\.com/ response-body-json-replace data.vip true
```

## mock 正文

`mock-request-body` 把数据作为请求体发往上游，
`mock-response-body` 直接以数据应答。动作之后是 `键=值` 参数：

| 参数 | 取值 | 缺省 |
|---|---|---|
| `data-type` | 正文内容类型 | `text` |
| `data` | 正文数据 | 空 |
| `data-path` | 文件路径 | 无 |
| `mock-data-is-base64` | `true` | 否 |
| `status-code` | 200–599 | 200 |

- `data-type` 是正文的内容类型，不区分大小写。
- 给出 `data-path` 时，正文是该文件的内容。
- `mock-data-is-base64=true` 时，`data`（或文件内容）是 base64 编码的
  正文；其他值与否对应。
- `status-code` 用于 `mock-response-body`。

参数名不区分大小写，重复时后者生效。

`data-type` 可选值为 `json`、`text`、`text/event-stream`、`css`、`html`、
`javascript`、`plain`、`png`、`gif`、`jpeg`、`tiff`、`svg`、`mp4`、
`form-data`。

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```
