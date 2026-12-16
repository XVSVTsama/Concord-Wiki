# <span class="concord-new-title">重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

重写改 URL 命中的请求或响应。两种行形：

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

`url-and-header` 额外要求请求头匹配第二个正则；
请求头正则可含空格，URL 正则不含空格。类型不分大小写。

下面几行依次是拒绝、重定向、改响应体、用 jq 改响应体，
以及直接用本地文件应答：

```text
^https://ads\.example\.com/ url reject-dict
^http://example\.com/ url 302 https://example.com/
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
^https://api\.example\.com/ping url text/plain\r\nX-From: snippet echo-response ping.txt
```

| 类型 | 参数 |
|---|---|
| `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array` | 无 |
| `302`、`307` | 一个目标 |
| `request-header`、`response-header` | `<正则> <类型> <替换>` |
| `request-body`、`response-body` | `<正则> <类型> <替换>` |
| `jsonjq-request-body`、`jsonjq-response-body` | jq 表达式 |
| `echo-response` | `<Content-Type>[\r\n<名>: <值>…] echo-response <文件>` |

- 五种 `reject` 类直接拒绝应答，五种应答形态不同。
- `302`、`307` 重定向到目标，目标不含空格。
- `request-header`、`response-header` 对请求头 / 响应头文本
  做正则替换；`request-body`、`response-body` 对请求体 /
  响应体做正则替换。
- `jsonjq-request-body`、`jsonjq-response-body` 对请求体 /
  响应体跑 jq；表达式必填，可加引号。
- `echo-response` 以该文件为正文直接应答，状态码 200。

`request-header` 等四类的行形中，类型在正则与替换之间重复
出现；正则与替换都可含空格。`echo-response` 的行形中，类型在
应答头与文件之间重复出现；应答头第一段是 Content-Type，其后
每段以字面的 `\r\n` 分隔，写 `<名>: <值>`。

## 脚本重写 {#rewrite-script}

参数的首个字段是脚本路径，脚本名是路径的文件名部分。

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

| 类型 | 阶段 | 等完整正文 |
|---|---|---|
| `script-request-header` | 请求 | 否 |
| `script-request-body` | 请求 | 是 |
| `script-response-header` | 响应 | 否 |
| `script-response-body` | 响应 | 是 |
| `script-echo-response` | 请求 | 否 |
| `script-analyze-echo-response` | 请求 | 是 |

`echo` 两类在请求阶段运行，由脚本生成应答。
