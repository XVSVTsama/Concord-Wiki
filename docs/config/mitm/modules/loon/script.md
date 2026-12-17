# <span class="concord-new-title">脚本（新版语法）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script-new}

```text
request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
response if <条件> then script("<路径>"[, <参数>]) [with <选项…>]
cron "<表达式>" then script("<路径>"[, <参数>]) [with <选项…>]
generic then script("<路径>"[, <参数>]) [with <选项…>]
network-changed then script("<路径>"[, <参数>]) [with <选项…>]
```

新版 Script 统一了 Request、Response、Cron、Network Changed 和 Generic 的配置格式；插件 `[Script]`、主配置和远程脚本使用同一套语法，插件脚本还可以引用当前插件的 `[Argument]`。脚本中的 JavaScript API 不因配置语法改变。

`script(...)` 的第一个参数是非空固定脚本路径，可以是本地文件、相对路径或远程 URL；不能使用变量或模板。第二个参数可省略，也可以是字符串、反引号原始字符串或插件参数对象；它分别作为脚本的 `$argument`、字符串或对象传入。每条规则只能有一个 `script(...)`，不支持 Rewrite 的 `|` Action 管道。条件写法同[复写新版语法](rewrite-new.md)，但 Script 的 URL 正则不支持 `as` 命名捕获。

### <span class="concord-new-title">request</span> {#request}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then script("clean.js")
request if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

条件对象是 URL、请求方法、请求头与参数。

### <span class="concord-new-title">response</span> {#response}

```text
response if ${url} ~= /^https:\/\/api\.example\.com\// && ${response.status} == 200 then script("clean.js")
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

条件对象除 URL、请求方法、请求头与参数外，还有响应状态与响应头；条件中含 URL 测试。

### <span class="concord-new-title">cron</span> {#cron}

```text
cron "0 9 * * *" then script("daily.js")
cron ${schedule} then script("daily.js")
```

按五段或六段 cron 表达式定时运行脚本：五段为分、时、日、月、周，六段为秒、分、时、日、月、周。插件可以用字符串类型参数提供动态表达式；到期任务按现有调度规则执行。

### <span class="concord-new-title">generic</span> {#generic}

```text
generic then script("tool.js")
```

由 App 或现有入口手动运行，不按条件或时间自动运行。

### <span class="concord-new-title">network-changed</span> {#network-changed}

```text
network-changed then script("on-network.js")
```

`network-changed` 在网络变化判定成立时运行；同一次网络变化事件会执行所有已启用的此类脚本。

### <span class="concord-new-title">script</span> {#script}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
```

### <span class="concord-new-title">"daily.js"</span> {#script-path}

```text
cron "0 9 * * *" then script("daily.js")
```

脚本路径必须是非空固定字符串，内容按字面值使用；不能写变量或模板。

### <span class="concord-new-title">{${host}, ${enabled}}</span> {#script-argument}

```text
cron "0 9 * * *" then script("daily.js", {${host}, ${enabled}})
generic then script("tool.js", "arg")
cron "0 9 * * *" then script("daily.js")
```

已声明参数按名对应、类型保留，无值的参数为 `null`；省略参数时 `$argument` 为 `null`。字符串参数与插件对象参数互斥；本地脚本和普通远程脚本没有插件参数作用域，不能使用对象参数。

### enable {#enable}

```text
cron "0 9 * * *" then script("daily.js") with enable=${enabled}, tag="Daily"
cron "0 9 * * *" then script("daily.js") with tag="Daily", enable=${enabled}
```

`enable` 取 `true`/`false` 或开关参数 `${名}`，缺省 `true`，为假时该行不启用、脚本不进入脚本列表；开关参数无值时按 `true`，与其余选项的先后不限。

### <span class="concord-new-title">debug</span> {#debug}

```text
generic then script("tool.js") with debug=true
```

`debug` 取 `true`/`false` 或开关参数 `${名}`，缺省 `false`，开关参数无值时按 `false`；该值在 Concord 中无效果。

### <span class="concord-new-title">tag</span> {#tag}

```text
cron "0 9 * * *" then script("daily.js") with tag="Daily"
```

`tag` 是脚本名称，内容按字面值使用，省略时名称是脚本路径的文件名部分。

### <span class="concord-new-title">img_url</span> {#img-url}

```text
generic then script("tool.js") with img_url="icon.png"
```

`img_url` 的内容按字面值读取，省略时无；该值在 Concord 中无效果。

### <span class="concord-new-title">timeout</span> {#timeout}

```text
request if ${url} ~= /api/ then script("clean.js") with timeout=10
cron "0 9 * * *" then script("daily.js") with timeout=300
```

`timeout` 是超时秒数，取正数，或数字参数、数字字符串参数 `${名}`；缺省按触发分，HTTP 脚本（`request`、`response`）20 秒，任务脚本（`cron`、`generic`、`network-changed`）300 秒，参数无值时保留缺省。

### <span class="concord-new-title">requires_body</span> {#requires-body}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true
```

`requires_body` 取 `true`/`false`，缺省 `false`，只用于 HTTP 脚本；`true` 表示等待完整正文，再将正文随请求或响应交给脚本。

### <span class="concord-new-title">binary_body_mode</span> {#binary-body-mode}

```text
response if ${url} ~= /api/ then script("clean.js") with requires_body=true, binary_body_mode=true
```

`binary_body_mode` 取 `true`/`false`，缺省 `false`，只用于 HTTP 脚本；它只决定正文的二进制表示，不会自动开启 `requires_body`。Cron、Network Changed 和 Generic 没有 HTTP Body，不能设置这两个选项。

### <span class="concord-new-title">旧式脚本行</span>

旧式脚本行同[脚本](../../script.md)的 Loon 旧式行。

### <span class="concord-new-title">argument=[{host},{enabled}] / argument={host,enabled}</span>

```text
argument=[{host},{enabled}]
argument={host,enabled}
```

参数按名对应、类型保留，无值的参数为 `null`。

## <span class="concord-new-title">匹配与执行</span> {#matching}

Request 与 Response 脚本各自最多选择一条，按配置顺序使用第一条完整命中的规则；Cron、Network Changed 和 Generic 不使用 HTTP 脚本的首条命中规则。Response Script 必须包含作为必要条件的 URL 正则测试，且不能使用 `as` 命名捕获。

HTTP 条件支持 `==`（类型一致的精确比较）、`~=`（正则查找匹配）、`&&`、`||` 和括号，优先级为比较 > `&&` > `||`。可用变量包括 `${url}`、`${request.method}`、`${request.header['name']}`、`${response.status}`、`${response.header['name']}` 和插件参数；请求阶段不能读取响应变量，Header 名称查找不区分大小写，不存在的 Header 是 `null`，存在但为空是 `""`。

条件不能读取 Request 或 Response Body；需要读取正文时使用 `requires_body`，再在 JavaScript 中处理 `$request.body` 或 `$response.body`。

## <span class="concord-new-title">旧式语法</span> {#legacy}

旧式 Script 行继续兼容，新建或保存的配置使用新版格式。常见转换关系如下：

```text
# 旧式
http-request ^https?:\/\/api\.example\.com script-path=request.js,requires-body=true,timeout=20,tag=Request
# 新式
request if ${url} ~= /^https?:\/\/api\.example\.com/i then script("request.js") with tag="Request", timeout=20, requires_body=true
```
