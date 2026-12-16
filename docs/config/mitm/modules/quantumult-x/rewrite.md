# <span class="concord-new-title">重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

重写改 URL 命中的请求或响应。两种行形：

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

类型不分大小写。URL 正则不含空格，命中完整 URL 中的任一段
即命中本行；正则默认区分大小写，`(?i)` 表示不区分大小写。
各类型分别落入 `mitm.url-rewrite`、`mitm.header-rewrite`、
`mitm.body-rewrite`、`mitm.map-local` 与 `mitm.script`，
处理顺序同配置自身的行：请求依次经过请求头重写、URL 重写与
Map Local、请求体重写、请求脚本；响应依次经过响应头重写、
响应体重写、响应脚本。`url-rewrite` 与 `map-local` 只执行
第一条命中的行；`header-rewrite` 与 `body-rewrite` 按列表
顺序全部执行，后面的行看到前面改过的内容。

| 类型 | 参数 | 落入 |
|---|---|---|
| `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array` | 无 | `url-rewrite` |
| `302`、`307` | 一个目标 | `url-rewrite` |
| `request-header`、`response-header` | `<正则> <类型> <替换>` | `header-rewrite` |
| `request-body`、`response-body` | `<正则> <类型> <替换>` | `body-rewrite` |
| `jsonjq-request-body`、`jsonjq-response-body` | jq 表达式 | `body-rewrite` |
| `echo-response` | `<Content-Type>[\r\n<名>: <值>…] echo-response <文件>` | `map-local` |
| `script-request-header`、`script-request-body`、`script-response-header`、`script-response-body`、`script-echo-response`、`script-analyze-echo-response` | 脚本路径 | `script` |

## <span class="concord-new-title">仅按 URL 匹配（url）</span> {#url}

取值：URL 正则之后的字面 `url`，其后是类型与该类型的参数。省略时：无默认行形；带请求头条件时用 `url-and-header`。

```text
^https://ads\.example\.com/ url reject-dict
```

本行只按 URL 正则判定命中。`url` 之后的类型决定本行落入
哪个列表与在哪个阶段执行，见各类型节。

## <span class="concord-new-title">URL 与请求头匹配（url-and-header）</span> {#url-and-header}

取值：URL 正则与请求头正则之后的字面 `url-and-header`，其后是类型与该类型的参数。请求头正则可含空格，取 URL正则之后、`url-and-header` 之前的全部文字。省略时：只按 URL 判定时用 `url` 行形。

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

URL 与请求头文本两者都命中时本行才执行。请求头文本第一行是
请求行，其后每行一个 `名: 值`，行尾 CRLF，末尾一个空行；
请求行只含方法、路径与版本，主机在紧随其后的 `Host:` 行。
本条件对全部类型都可带，包括响应类与脚本类：判定依据始终是
请求头。同一阶段内，各行的头部条件按该阶段开始时的头部
判定。

## <span class="concord-new-title">404 空响应拒绝（reject）</span> {#reject}

取值：无参数。省略时：类型段无默认，必填。

```text
^https://ads\.example\.com/ url reject
```

落入 `mitm.url-rewrite`。命中时以 404 空响应直接应答，
不发往上游；Map Local 与后续阶段不再执行。`url-rewrite`
只执行第一条命中的行。

## <span class="concord-new-title">200 空响应（reject-200）</span> {#reject-200}

取值：无参数。省略时：类型段无默认，必填。

```text
^https://ads\.example\.com/ url reject-200
```

落入 `mitm.url-rewrite`。命中时以 200 空响应直接应答，
不发往上游；其余同 `reject`。

## <span class="concord-new-title">返回 1×1 GIF（reject-img）</span> {#reject-img}

取值：无参数。省略时：类型段无默认，必填。

```text
^https://ads\.example\.com/banner url reject-img
```

落入 `mitm.url-rewrite`。命中时以 200 应答 1×1 GIF，
`Content-Type: image/gif`，不发往上游；其余同 `reject`。

## <span class="concord-new-title">返回空 JSON 对象（reject-dict）</span> {#reject-dict}

取值：无参数。省略时：类型段无默认，必填。

```text
^https://ads\.example\.com/ url reject-dict
```

落入 `mitm.url-rewrite`。命中时以 200 应答 `{}`，
`Content-Type: application/json`，不发往上游；其余同
`reject`。

## <span class="concord-new-title">返回空 JSON 数组（reject-array）</span> {#reject-array}

取值：无参数。省略时：类型段无默认，必填。

```text
^https://ads\.example\.com/list url reject-array
```

落入 `mitm.url-rewrite`。命中时以 200 应答 `[]`，
`Content-Type: application/json`，不发往上游；其余同
`reject`。

## <span class="concord-new-title">302 重定向（302）</span> {#302}

取值：一个目标，不含空格。省略时：目标必填，无默认目标。

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

落入 `mitm.url-rewrite`。命中时以 302 应答，空正文，
`Location` 为目标替换 URL 正则命中段之后的结果，未命中的
前后部分保留；目标可引用捕获组，如上例的 `$1`。请求不
发往上游，Map Local 与后续阶段不再执行。

## <span class="concord-new-title">307 重定向（307）</span> {#307}

取值：一个目标，不含空格。省略时：目标必填，无默认目标。

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

落入 `mitm.url-rewrite`。命中时以 307 应答，其余同 `302`。

## <span class="concord-new-title">请求头重写（request-header）</span> {#request-header}

取值：`<正则> request-header <替换>`，类型在正则与替换之间重复出现；正则与替换都可含空格，正则以第一个`request-header ` 分隔点之前为准。省略时：正则必填；替换可为空，此时命中的文字被删去。

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

落入 `mitm.header-rewrite` 的请求方向，在请求头重写阶段
执行，早于 URL 重写。正则对整个请求头文本（请求行与全部
头部）做替换，全部命中都换，替换可引用捕获组；由此可改
方法、路径与头部，目标主机仍为原主机。命中的行按列表顺序
全部执行，后面的行看到前面改过的头部。

## <span class="concord-new-title">响应头重写（response-header）</span> {#response-header}

取值：`<正则> response-header <替换>`，类型在正则与替换之间重复出现；正则与替换都可含空格。省略时：正则必填；替换可为空，此时命中的文字被删去。

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

落入 `mitm.header-rewrite` 的响应方向，在响应头重写阶段
执行，早于响应体重写。正则对整个响应头文本（状态行与全部
头部）做替换，全部命中都换，替换可引用捕获组；由此可改
状态码与头部。命中的行按列表顺序全部执行。

## <span class="concord-new-title">请求体重写（request-body）</span> {#request-body}

取值：`<正则> request-body <替换>`，类型在正则与替换之间重复出现；正则与替换都可含空格。省略时：正则必填；替换可为空，此时命中的文字被删去。

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

落入 `mitm.body-rewrite` 的请求方向，在请求体重写阶段
执行，位于 URL 重写与 Map Local 之后、请求脚本之前。正则
对请求体做替换，全部命中都换，替换可引用捕获组；`^`、`$`
分别命中每行行首与行尾，`.` 不跨行。压缩正文以解码后的
文本参与判定与改写，改写后的正文为 UTF-8 文本，不带
`Content-Encoding`。命中的行按列表顺序全部执行，后面的行
看到前面改过的正文。

## <span class="concord-new-title">响应体重写（response-body）</span> {#response-body}

取值：`<正则> response-body <替换>`，类型在正则与替换之间重复出现；正则与替换都可含空格。省略时：正则必填；替换可为空，此时命中的文字被删去。

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

落入 `mitm.body-rewrite` 的响应方向，在响应体重写阶段
执行，位于响应头重写之后、响应脚本之前。正则对响应体做
替换，其余同 `request-body`。

## <span class="concord-new-title">jq 请求体重写（jsonjq-request-body）</span> {#jsonjq-request-body}

取值：一个 jq 表达式，取类型之后全部文字，可含空格；整体被一对单引号或双引号括起时，引号去掉。省略时：表达式必填，无默认表达式。

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

落入 `mitm.body-rewrite` 的请求方向 jq 形式，在请求体重写
阶段执行。请求体为单个 JSON 值；表达式给出的第一个值成为
新正文，表达式无输出时正文保持原样。命中的行按列表顺序
全部执行。

## <span class="concord-new-title">jq 响应体重写（jsonjq-response-body）</span> {#jsonjq-response-body}

取值：一个 jq 表达式，取类型之后全部文字，可含空格；整体被一对单引号或双引号括起时，引号去掉。省略时：表达式必填，无默认表达式。

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

落入 `mitm.body-rewrite` 的响应方向 jq 形式，在响应体重写
阶段执行。响应体为单个 JSON 值；表达式给出的第一个值成为
新正文，表达式无输出时正文保持原样。命中的行按列表顺序
全部执行。

## <span class="concord-new-title">以文件内容应答（echo-response）</span> {#echo-response}

取值：`<Content-Type>[\r\n<名>: <值>…] echo-response <文件>`，类型在应答头与文件之间重复出现。应答头第一段是Content-Type，其后每段以字面的 `\r\n` 分隔，写`<名>: <值>`；同名头部可写多段，应答中全部保留。文件是相对路径（模块附件）或 URL。省略时：Content-Type 段与文件必填；其余应答头可省略。

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

落入 `mitm.map-local`。命中时以该文件为正文直接应答，
状态码 200，请求不发往上游；应答的 `Content-Type` 为行中
写明的值。`map-local` 只执行第一条命中的行。

## <span class="concord-new-field">脚本重写</span> {#rewrite-script}

脚本类类型的参数首个字段是脚本路径：远程 URL，或相对路径
（模块附件）。脚本名是路径的文件名部分，路径中的 `?`、`#`
之后部分不计入名字。脚本落入 `mitm.script`；同一阶段内
`pattern` 与头部条件都命中的第一条运行，其余不运行。脚本
中 `body` 是字符串（非 UTF-8 时为字节），另有 `bodyBytes`。
运行超时默认 5 秒。

| 类型 | 阶段 | 等完整正文 |
|---|---|---|
| `script-request-header` | 请求 | 否 |
| `script-request-body` | 请求 | 是 |
| `script-response-header` | 响应 | 否 |
| `script-response-body` | 响应 | 是 |
| `script-echo-response` | 请求 | 否 |
| `script-analyze-echo-response` | 请求 | 是 |

## <span class="concord-new-title">请求头脚本（script-request-header）</span> {#script-request-header}

取值：脚本路径。省略时：脚本路径必填；不等完整正文。

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

请求发出前、请求头到达时运行，`$request.body` 不出现。
`$done` 的结果可改 URL 与请求头，也可直接给出响应或中止
请求。

## <span class="concord-new-title">请求体脚本（script-request-body）</span> {#script-request-body}

取值：脚本路径。省略时：脚本路径必填；等完整请求体到达后运行。

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

请求发出前运行，完整请求体在 `$request.body`（正文为空时
该属性不出现）。`$done` 的结果可改 URL、请求头与请求体，
也可直接给出响应或中止请求。

## <span class="concord-new-title">响应头脚本（script-response-header）</span> {#script-response-header}

取值：脚本路径。省略时：脚本路径必填；不等完整正文。

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

响应返回后、响应头到达时运行，`$response.body` 不出现；
脚本中同时有 `$request`（原请求，无正文）与 `$response`。
`$done` 的结果可改状态码与响应头，也可中止响应。

## <span class="concord-new-title">响应体脚本（script-response-body）</span> {#script-response-body}

取值：脚本路径。省略时：脚本路径必填；等完整响应体到达后运行。

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

响应返回后、交给客户端前运行，完整响应体在
`$response.body`（正文为空时该属性不出现）；脚本中同时有
`$request`（原请求，无正文）与 `$response`。`$done` 的
结果可改状态码、响应头与响应体，也可中止响应。

## <span class="concord-new-title">脚本生成应答（script-echo-response）</span> {#script-echo-response}

取值：脚本路径。省略时：脚本路径必填；不等完整正文。

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

在请求阶段、请求头到达时运行，由脚本生成应答，请求不
发往上游。`$request.body` 不出现。

## <span class="concord-new-title">读取请求体后脚本应答（script-analyze-echo-response）</span> {#script-analyze-echo-response}

取值：脚本路径。省略时：脚本路径必填；等完整请求体到达后运行。

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

在请求阶段运行，由脚本生成应答，请求不发往上游；与
`script-echo-response` 的区别是等完整请求体，请求体在
`$request.body`（正文为空时该属性不出现）。
