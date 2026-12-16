# <span class="concord-new-title">脚本（新版语法）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script-new}

新式脚本行的顺序为触发、`script(…)`、`with` 选项：

```text
request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
response if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
cron "<表达式>" then script("<路径>"[, <参数>]) [with <选项…>]
generic then script("<路径>"[, <参数>]) [with <选项…>]
network-changed then script("<路径>"[, <参数>]) [with <选项…>]
```

条件写法同[复写新版语法](rewrite-new.md#condition)。

### <span class="concord-new-title">request</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

`request if <条件>` 是请求阶段的 HTTP 脚本触发： 请求
命中条件时运行脚本。

#### <span class="concord-new-title">条件对象</span>

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
```

条件对象是 URL、请求方法、 请求头与参数。

#### <span class="concord-new-title">requires_body / binary_body_mode</span>

```text
request if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`with` 选项中 `requires_body` 与
`binary_body_mode` 用于这类脚本。

### <span class="concord-new-title">response</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

`response if <条件>` 是响应阶段的 HTTP 脚本触发： 响
应命中条件时运行脚本。

#### <span class="concord-new-title">条件对象</span>

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
```

条件对象除 URL、请求方法、 请求头与参数外，还有响应状态与响应头。条件中
含 URL 测试。

#### <span class="concord-new-title">requires_body / binary_body_mode</span>

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`requires_body` 与 `binary_body_mode` 用
于这类脚本。

### <span class="concord-new-title">cron</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
```

`cron "<表达式>"` 按 cron 表达式定时运行脚本， 表达式是双
引号串或反引号串。

#### <span class="concord-new-title">${schedule}</span>

```text
cron ${schedule} then script("daily.js")
```

表达式也可由字符串参数给出，如
`cron ${schedule} then script("daily.js")`。

#### <span class="concord-new-title">任务脚本</span>

```text
cron "0 9 * * *" then script("daily.js")
```

这类脚本是任务脚本，`timeout` 缺省为 300 秒。

### <span class="concord-new-title">generic</span> {#generic}

```text
generic then script("tool.js")
```

`generic` 是通用脚本触发，由界面手动运行，不按条件
或时间自动运行。这类脚本是任务脚本，`timeout` 缺省
为 300 秒。

### <span class="concord-new-title">network-changed</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` 在网络变化时运行脚本。这类脚本是
任务脚本，`timeout` 缺省为 300 秒。

### <span class="concord-new-title">script</span> {#script}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

`script(…)` 写脚本路径与参数，位于触发之后、`with` 选项之前。

### <span class="concord-new-title">"daily.js"</span> {#script-path}

```text
cron "0 9 * * *" then script("daily.js")
```

`script(…)`
的第一个参数是脚本路径。路径是固定字符串，双引号串或反引号串，内容按字面值使用。

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
generic then script("tool.js", "arg")
```

`script(…)` 的第二个参数是传给脚本的参数。参数写字符串，或
`{${名}, ${名}}`，已声明参数按名对应、类型保留。无值的参数为
`null`。

#### <span class="concord-new-title">缺省</span>

```text
cron "0 9 * * *" then script("daily.js")
```

省略参数时脚本没有参数。

`with` 之后是逗号分隔的选项，每项写 `选项=值`，
同一选项在一行中写一次。

### <span class="concord-new-title">enable</span> {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

`enable` 取 `true`/`false` 或开关参数 `${名}`，
缺省 `true`。为假时该行不启用，脚本不进入脚本列表。

#### <span class="concord-new-title">开关参数无值</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}
```

开关参数无值时按 `true`。

#### <span class="concord-new-title">位置</span>

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}, tag="Daily"
cron "0 9 * * *" then script("daily.js") with tag="Daily", enable=${enabled}
```

`enable` 位于 `with` 选项中， 与其余选项的先后不限。

### <span class="concord-new-title">debug</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` 取 `true`/`false` 或开关参数 `${名}`，
缺省 `false`。开关参数无值时按 `false`。

### <span class="concord-new-title">tag</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` 是脚本名称，值是固定字符串，双引号串或反引号串，
内容按字面值使用。省略时名称是脚本路径的文件名部分。

### <span class="concord-new-title">img_url</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

`img_url` 的值是固定字符串，双引号串或反引号串，
内容按字面值使用，省略时无。

### <span class="concord-new-title">timeout</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

`timeout` 是超时秒数，取正数，或数字参数、数字字符串参数
`${名}`。

#### <span class="concord-new-title">缺省</span>

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=20
response if ${url} ~= /api/ then script("clean.js") with timeout=20
cron "0 9 * * *" then script("daily.js") with timeout=300
generic then script("tool.js") with timeout=300
network-changed then script("on-network.js") with timeout=300
```

缺省按触发分：HTTP 脚本（`request`、 `response`）2
0 秒，任务脚本（`cron`、`generic`、
`network-changed`）300 秒。

#### <span class="concord-new-title">参数无值</span>

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
```

参数无值时保留缺省。

### <span class="concord-new-title">requires_body</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` 取 `true`/`false`，缺省 `false`，
用于 HTTP 脚本。`true` 表示脚本需要正文，正文随
请求或响应一同交给脚本。

### <span class="concord-new-title">binary_body_mode</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` 取
`true`/`false`，缺省 `false`，
用于 HTTP 脚本。`true` 表示正文按二进制传递；
与 `requires_body` 同写时，正文以二进制形式交给脚本。

#### <span class="concord-new-title">旧式脚本行</span>

旧式脚本行同[脚本](../../script.md)的 Loon 旧式行。

#### <span class="concord-new-title">argument=[{host},{enabled}] / argument={host,enabled}</span>

```text
argument=[{host},{enabled}]
argument={host,enabled}
```

其 `argument=[{名},{名}]` 或
`argument={名,名}` 中参数按名对应、类型保留。无值的参数为
`null`。
