# 脚本（新版语法） {#script-new}

```text
request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
response if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
cron "<表达式>" then script("<路径>"[, <参数>]) [with <选项…>]
generic then script("<路径>"[, <参数>]) [with <选项…>]
network-changed then script("<路径>"[, <参数>]) [with <选项…>]
```

新版 Script 把 Request、Response、Cron、Network Changed 与 Generic 的脚本行统一成同一套触发器与 `then script(...)` 结构。它只在读取模块文件时按新语法解析；顶层配置的 `mitm.script` 仍使用配置自身的脚本行语法。模块里的脚本行还可以读取当前插件的 `[Argument]`，而脚本内部的 JavaScript API 不随配置写法改变。

`script(...)` 的第一个参数是非空的固定脚本路径，可指向模块 `attachments` 中的附件键或远程 URL，不能写变量或可替换模板。第二个参数可省略，也可给字符串、反引号原文或插件参数对象，分别作为脚本的 `$argument` 传入。每条脚本行只包含一个 `script(...)`，不支持 Rewrite 的 `|` 动作管道。条件的写法同[复写新版语法](rewrite-new.md)，但 Script 的 URL 正则不能带 `as` 命名捕获。

### request {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
request if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

请求阶段的条件只能读取 URL、请求方法、请求头以及插件参数；读取响应状态或响应头会失败。命中后脚本在请求发出前运行。

### response {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

响应阶段的条件除 URL、请求方法、请求头与参数外，还能读取响应状态码和响应头。要成为可用的响应脚本，条件中必须包含 URL 测试，否则该行会被拒绝。

### cron {#cron}

```text
cron "0 9 * * *" then script("daily.js")
cron ${schedule} then script("daily.js")
```

按五段或六段 cron 表达式定时运行：五段依次是分、时、日、月、周，六段在最前面多一个秒。表达式可以由字符串类型的插件参数提供（如 `cron ${schedule}`），到点后的执行沿用现有任务调度规则。

### generic {#generic}

```text
generic then script("tool.js")
```

`generic` 不按条件或时间自动运行，只能从 App 或现用的手动入口触发。

### network-changed {#network-changed}

```text
network-changed then script("on-network.js")
```

当网络变化事件成立时运行；同一次网络变化会触发所有已启用的此类脚本。

### script {#script}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

`script(...)` 指定要运行的脚本路径，并可附带传给脚本的参数；后续小节分别说明路径、参数与 `with` 选项。

### "daily.js" {#script-path}

```text
cron "0 9 * * *" then script("daily.js")
```

脚本路径必须是非空固定字符串，按字面值使用：可用双引号字符串（其中不能出现 `${…}` 参数引用）或反引号字符串，不能写变量或可替换模板。

### {${host}, ${enabled}} {#script-argument}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
generic then script("tool.js", "arg")
cron "0 9 * * *" then script("daily.js")
```

参数对象列出的 `[Argument]` 参数按名字传入并保留声明类型，无值的参数记为 `null`；也可以只传一个字符串。省略第二个参数时，脚本中没有 `$argument`。字符串参数与参数对象只能二选一。

### enable {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}, tag="Daily"
cron "0 9 * * *" then script("daily.js") with tag="Daily", enable=${enabled}
```

`enable` 只接受 `true`/`false` 或开关类型的参数引用 `${名}`，缺省为 `true`；值为假时整行不启用，脚本不进入脚本列表。开关参数没有值时按 `true` 处理；该选项与其余选项的先后顺序不限，同一选项不能重复。

### debug {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` 接受 `true`/`false` 或开关参数引用，缺省 `false`，开关参数无值时按 `false` 处理；该值在 Concord 中不产生任何效果。

### tag {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` 是脚本名称，只接受固定字符串，省略时取脚本路径的文件名部分；空名称也会回落到文件名。

### img_url {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

`img_url` 按固定字符串读取，可省略；该值在 Concord 中不产生效果。

### timeout {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
cron "0 9 * * *" then script("daily.js") with timeout=300
```

`timeout` 是正的超时秒数，可写数字，也可引用数字参数或数字字符串参数 `${名}`。未设置时 HTTP 脚本（`request`、`response`）为 20 秒，任务脚本（`cron`、`generic`、`network-changed`）为 300 秒；参数没有值时保留这个缺省。

### requires_body {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` 只用于 HTTP 脚本，取 `true` 或 `false`，缺省 `false`。为 `true` 时先等请求或响应正文读完，再把正文通过 `$request.body` 或 `$response.body` 交给脚本。

### binary_body_mode {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` 只用于 HTTP 脚本，取 `true` 或 `false`，缺省 `false`，用于决定正文以何种二进制形式交给脚本；它不会自动启用 `requires_body`。Cron、Network Changed 与 Generic 没有 HTTP 正文，不能设置 `requires_body` 或 `binary_body_mode`。

### 旧式脚本行

旧式 `[Script]` 行的写法与[脚本](../../script.md)中的 Loon 旧式行一致，仍可继续使用。

### argument=[{host},{enabled}] {#legacy-argument-array}

```text
argument=[{host},{enabled}]
```

这一旧式参数写法列出要传入脚本的参数名，按名对应并保留声明类型；没有值的参数为 `null`。

### argument={host,enabled} {#legacy-argument-object}

```text
argument={host,enabled}
```

花括号写法与数组写法等价，同样按名对应参数并保留类型，无值的参数为 `null`。

## 匹配与执行 {#matching}

Request 与 Response 脚本在各自阶段最多选中一条：按配置顺序取第一条 URL 与条件都完整命中的行。Cron、Network Changed 与 Generic 属于任务脚本，不受 HTTP 脚本的首条命中规则约束。Response Script 的条件必须包含作为必要条件的 URL 正则测试，并且不能用 `as` 命名捕获。

HTTP 条件支持 `==`（同类型精确相等）、`~=`（正则查找）、`&&`、`||` 和括号，优先级为比较运算、`&&`、`||`。可用变量有 `${url}`、`${request.method}`、`${request.header['name']}`、`${response.status}`、`${response.header['name']}` 以及插件参数。请求阶段读取响应变量会报错；头名匹配不分大小写，缺失的头是 `null`，存在但值为空则是空字符串。

条件不能读取请求或响应正文；启用 `requires_body` 后脚本会等待正文，并可在 JavaScript 中读取 `$request.body` 或 `$response.body`。

## 旧式语法 {#legacy}

旧式 Script 行同样会被读取，因此两种写法可以共存。下面给出常见写法在新旧语法之间的对应关系：

```text
# 旧式
http-request ^https?:\/\/api\.example\.com script-path=request.js,requires-body=true,timeout=20,tag=Request
# 新式
request if ${url} ~= /^https?:\/\/api\.example\.com/i then script("request.js") with tag="Request", timeout=20, requires_body=true
```
