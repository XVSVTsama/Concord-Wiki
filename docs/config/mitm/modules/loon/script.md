# <span class="concord-new-title">脚本（新版语法）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script-new}

新式脚本行的顺序为触发、`script(…)`、`with` 选项：

```text
request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
response if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
cron "<表达式>" then script("<路径>"[, <参数>]) [with <选项…>]
generic then script("<路径>"[, <参数>]) [with <选项…>]
network-changed then script("<路径>"[, <参数>]) [with <选项…>]
```

| 触发 | 说明 |
|---|---|
| `request if <条件>` | 请求命中条件时运行 |
| `response if <条件>` | 响应命中条件时运行 |
| `cron "<表达式>"` | 按 cron 表达式定时运行 |
| `generic` | 通用脚本，由界面手动运行 |
| `network-changed` | 网络变化时运行 |

条件写法同[复写新版语法](rewrite-new.md#condition)。

### <span class="concord-new-title">请求阶段触发（request）</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

`request if <条件>` 是请求阶段的 HTTP 脚本触发：
请求命中条件时运行脚本。条件对象是 URL、请求方法、
请求头与参数。`with` 选项中 `requires_body` 与
`binary_body_mode` 用于这类脚本。

### <span class="concord-new-title">响应阶段触发（response）</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

`response if <条件>` 是响应阶段的 HTTP 脚本触发：
响应命中条件时运行脚本。条件对象除 URL、请求方法、
请求头与参数外，还有响应状态与响应头；条件中含
URL 测试。`requires_body` 与 `binary_body_mode`
用于这类脚本。

### <span class="concord-new-title">定时触发（cron）</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
```

`cron "<表达式>"` 按 cron 表达式定时运行脚本，
表达式是双引号串或反引号串。表达式也可由字符串参数
给出，如 `cron ${schedule} then script("daily.js")`。
这类脚本是任务脚本，`timeout` 缺省为 300 秒。

### <span class="concord-new-title">通用脚本触发（generic）</span> {#generic}

```text
generic then script("tool.js")
```

`generic` 是通用脚本触发，由界面手动运行，不按条件
或时间自动运行。这类脚本是任务脚本，`timeout` 缺省
为 300 秒。

### <span class="concord-new-title">网络变化触发（network-changed）</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` 在网络变化时运行脚本。这类脚本是
任务脚本，`timeout` 缺省为 300 秒。

`script(…)` 的第一个参数是脚本路径，第二个参数是传给脚本的参数。
路径是固定字符串，双引号串或反引号串，内容按字面值使用。

参数写字符串，或 `{${名}, ${名}}`，已声明参数按名对应、类型保留；
无值的参数为 `null`。省略参数时脚本没有参数。

`with` 之后是逗号分隔的选项，每项写 `选项=值`，
同一选项在一行中写一次：

| 选项 | 取值 | 缺省 |
|---|---|---|
| `enable` | `true`/`false` 或开关参数 `${名}` | `true` |
| `debug` | `true`/`false` 或开关参数 | `false` |
| `tag` | 固定字符串 | 脚本文件名 |
| `img_url` | 固定字符串 | 无 |
| `timeout` | 正数秒，或数字/数字字符串参数 | HTTP 脚本 20，任务脚本 300 |
| `requires_body` | `true`/`false` | `false` |
| `binary_body_mode` | `true`/`false` | `false` |

### <span class="concord-new-title">是否启用（enable）</span> {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

`enable` 取 `true`/`false` 或开关参数 `${名}`，
缺省 `true`。为假时该行不启用，脚本不进入脚本列表。
开关参数无值时按 `true`。`enable` 位于 `with` 选项中，
与其余选项的先后不限。

### <span class="concord-new-title">调试开关（debug）</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` 取 `true`/`false` 或开关参数 `${名}`，
缺省 `false`。开关参数无值时按 `false`。

### <span class="concord-new-title">脚本名称（tag）</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` 是脚本名称，值是固定字符串，双引号串或反引号串，
内容按字面值使用。省略时名称是脚本路径的文件名部分。

### <span class="concord-new-title">图标地址（img_url）</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

`img_url` 的值是固定字符串，双引号串或反引号串，
内容按字面值使用，省略时无。

### <span class="concord-new-title">超时秒数（timeout）</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

`timeout` 是超时秒数，取正数，或数字参数、数字字符串
参数 `${名}`。缺省按触发分：HTTP 脚本（`request`、
`response`）20 秒，任务脚本（`cron`、`generic`、
`network-changed`）300 秒。参数无值时保留缺省。

### <span class="concord-new-title">需要正文（requires_body）</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` 取 `true`/`false`，缺省 `false`，
用于 HTTP 脚本。`true` 表示脚本需要正文，正文随
请求或响应一同交给脚本。

### <span class="concord-new-title">二进制正文模式（binary_body_mode）</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` 取 `true`/`false`，缺省 `false`，
用于 HTTP 脚本。`true` 表示正文按二进制传递；
与 `requires_body` 同写时，正文以二进制形式交给脚本。

旧式脚本行同[脚本](../../script.md)的 Loon 旧式行；
其 `argument=[{名},{名}]` 或 `argument={名,名}` 中参数按名对应、
类型保留，无值的参数为 `null`。
