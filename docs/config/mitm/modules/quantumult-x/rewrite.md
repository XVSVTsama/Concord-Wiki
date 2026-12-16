# <span class="concord-new-title">重写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

重写改 URL 命中的请求或响应。两种行形：

```text
<URL 正则> url <类型> …
<URL 正则> <请求头正则> url-and-header <类型> …
```

### <span class="concord-new-title">类型大小写</span> {#type-case}

类型不分大小写。

### <span class="concord-new-title">URL 正则</span> {#url-regex}

URL 正则不含空格。命中完整 URL 中的任一段即命中本行。

### <span class="concord-new-title">正则大小写</span> {#regex-case}

正则默认区分大小写。`(?i)` 表示不区分大小写。

### <span class="concord-new-title">落入位置</span> {#rewrite-targets}

各类型分别落入：

- `mitm.url-rewrite`
- `mitm.header-rewrite`
- `mitm.body-rewrite`
- `mitm.map-local`
- `mitm.script`

### <span class="concord-new-title">请求处理顺序</span> {#request-order}

```text
请求头重写
URL 重写与 Map Local
请求体重写
请求脚本
```

处理顺序同配置自身的行。请求依次经过上列阶段。

### <span class="concord-new-title">响应处理顺序</span> {#response-order}

```text
响应头重写
响应体重写
响应脚本
```

响应依次经过上列阶段。

### <span class="concord-new-title">只执行第一条</span> {#first-only}

`url-rewrite` 与 `map-local` 只执行第一条命中的行。

### <span class="concord-new-title">全部执行</span> {#all-run}

`header-rewrite` 与 `body-rewrite` 按列表顺序全部执行。后面的行看到前面改过的内容。

## <span class="concord-new-title">`url`</span> {#url}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">位置</span> {#url-position}

取值是 URL 正则之后的字面 `url`。其后是类型与该类型的参数。

### <span class="concord-new-title">省略时</span> {#url-omitted}

无默认行形。带请求头条件时用 `url-and-header`。

### <span class="concord-new-title">命中判定</span> {#url-matching}

本行只按 URL 正则判定命中。

### <span class="concord-new-title">类型的作用</span> {#url-type}

`url` 之后的类型决定本行落入哪个列表与在哪个阶段执行。见各类型节。

## <span class="concord-new-title">`url-and-header`</span> {#url-and-header}

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### <span class="concord-new-title">位置</span> {#url-and-header-position}

取值是 URL 正则与请求头正则之后的字面 `url-and-header`。其后是类型与该类型的参数。

### <span class="concord-new-title">请求头正则</span> {#url-and-header-regex}

请求头正则可含空格。取 URL 正则之后、`url-and-header` 之前的全部文字。

### <span class="concord-new-title">省略时</span> {#url-and-header-omitted}

只按 URL 判定时用 `url` 行形。

### <span class="concord-new-title">命中判定</span> {#url-and-header-matching}

URL 与请求头文本两者都命中时，本行才执行。

### <span class="concord-new-title">请求头文本</span> {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

请求头文本第一行是请求行，其后每行一个 `名: 值`。行尾 CRLF，末尾一个空行。

### <span class="concord-new-title">请求行</span> {#url-and-header-request-line}

请求行只含方法、路径与版本。主机在紧随其后的 `Host:` 行。

### <span class="concord-new-title">适用类型</span> {#url-and-header-types}

本条件对全部类型都可带，包括响应类与脚本类。判定依据始终是请求头。

### <span class="concord-new-title">阶段内判定</span> {#url-and-header-stage}

同一阶段内，各行的头部条件按该阶段开始时的头部判定。

## <span class="concord-new-title">`reject`</span> {#reject}

```text
^https://ads\.example\.com/ url reject
```

### <span class="concord-new-title">参数</span> {#reject-params}

无参数。类型段无默认，必填。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#reject-response}

命中时以 404 空响应直接应答。不发往上游。

### <span class="concord-new-title">后续阶段</span> {#reject-later}

Map Local 与后续阶段不再执行。

### <span class="concord-new-title">第一条命中</span> {#reject-first}

`url-rewrite` 只执行第一条命中的行。

## <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### <span class="concord-new-title">参数</span> {#reject-200-params}

无参数。类型段无默认，必填。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-200-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#reject-200-response}

命中时以 200 空响应直接应答。不发往上游，其余同 `reject`。

## <span class="concord-new-title">`reject-img`</span> {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### <span class="concord-new-title">参数</span> {#reject-img-params}

无参数。类型段无默认，必填。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-img-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#reject-img-response}

命中时以 200 应答 1×1 GIF，`Content-Type: image/gif`。不发往上游，其余同 `reject`。

## <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">参数</span> {#reject-dict-params}

无参数。类型段无默认，必填。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-dict-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#reject-dict-response}

命中时以 200 应答 `{}`，`Content-Type: application/json`。不发往上游，其余同 `reject`。

## <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### <span class="concord-new-title">参数</span> {#reject-array-params}

无参数。类型段无默认，必填。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#reject-array-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#reject-array-response}

命中时以 200 应答 `[]`，`Content-Type: application/json`。不发往上游，其余同 `reject`。

## <span class="concord-new-title">`302`</span> {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### <span class="concord-new-title">目标</span> {#302-target-value}

取值是一个目标，不含空格。目标必填，无默认目标。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#302-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#302-response}

命中时以 302 应答，空正文。

### <span class="concord-new-title">`Location`</span> {#302-location}

`Location` 为目标替换 URL 正则命中段之后的结果。未命中的前后部分保留。

### <span class="concord-new-title">捕获组</span> {#302-capture}

目标可引用捕获组，如上例的 `$1`。

### <span class="concord-new-title">后续阶段</span> {#302-later}

请求不发往上游。Map Local 与后续阶段不再执行。

## <span class="concord-new-title">`307`</span> {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### <span class="concord-new-title">目标</span> {#307-target-value}

取值是一个目标，不含空格。目标必填，无默认目标。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#307-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#307-response}

命中时以 307 应答。其余同 `302`。

## <span class="concord-new-title">`request-header`</span> {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### <span class="concord-new-title">形式</span> {#request-header-form}

取值是 `<正则> request-header <替换>`。类型在正则与替换之间重复出现。

### <span class="concord-new-title">空格</span> {#request-header-spaces}

正则与替换都可含空格。正则以第一个 `request-header ` 分隔点之前为准。

### <span class="concord-new-title">省略时</span> {#request-header-omitted}

正则必填。替换可为空，此时命中的文字被删去。

### <span class="concord-new-title">`mitm.header-rewrite` 请求方向</span> {#request-header-target}

落入 `mitm.header-rewrite` 的请求方向。在请求头重写阶段执行，早于 URL 重写。

### <span class="concord-new-title">替换范围</span> {#request-header-scope}

正则对整个请求头文本做替换，请求行与全部头部都在内。全部命中都换，替换可引用捕获组。

### <span class="concord-new-title">可改内容</span> {#request-header-changes}

由此可改方法、路径与头部。目标主机仍为原主机。

### <span class="concord-new-title">执行顺序</span> {#request-header-order}

命中的行按列表顺序全部执行。后面的行看到前面改过的头部。

## <span class="concord-new-title">`response-header`</span> {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### <span class="concord-new-title">形式</span> {#response-header-form}

取值是 `<正则> response-header <替换>`。类型在正则与替换之间重复出现。

### <span class="concord-new-title">空格</span> {#response-header-spaces}

正则与替换都可含空格。

### <span class="concord-new-title">省略时</span> {#response-header-omitted}

正则必填。替换可为空，此时命中的文字被删去。

### <span class="concord-new-title">`mitm.header-rewrite` 响应方向</span> {#response-header-target}

落入 `mitm.header-rewrite` 的响应方向。在响应头重写阶段执行，早于响应体重写。

### <span class="concord-new-title">替换范围</span> {#response-header-scope}

正则对整个响应头文本做替换，状态行与全部头部都在内。全部命中都换，替换可引用捕获组。

### <span class="concord-new-title">可改内容</span> {#response-header-changes}

由此可改状态码与头部。

### <span class="concord-new-title">执行顺序</span> {#response-header-order}

命中的行按列表顺序全部执行。

## <span class="concord-new-title">`request-body`</span> {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### <span class="concord-new-title">形式</span> {#request-body-form}

取值是 `<正则> request-body <替换>`。类型在正则与替换之间重复出现。

### <span class="concord-new-title">空格</span> {#request-body-spaces}

正则与替换都可含空格。

### <span class="concord-new-title">省略时</span> {#request-body-omitted}

正则必填。替换可为空，此时命中的文字被删去。

### <span class="concord-new-title">`mitm.body-rewrite` 请求方向</span> {#request-body-target}

落入 `mitm.body-rewrite` 的请求方向。在请求体重写阶段执行。

### <span class="concord-new-title">阶段位置</span> {#request-body-stage}

位于 URL 重写与 Map Local 之后。位于请求脚本之前。

### <span class="concord-new-title">替换范围</span> {#request-body-scope}

正则对请求体做替换。全部命中都换，替换可引用捕获组。

### <span class="concord-new-title">`^`、`$` 与 `.`</span> {#request-body-anchors}

`^`、`$` 分别命中每行行首与行尾。`.` 不跨行。

### <span class="concord-new-title">压缩正文</span> {#request-body-compressed}

压缩正文以解码后的文本参与判定与改写。改写后的正文为 UTF-8 文本，不带 `Content-Encoding`。

### <span class="concord-new-title">执行顺序</span> {#request-body-order}

命中的行按列表顺序全部执行。后面的行看到前面改过的正文。

## <span class="concord-new-title">`response-body`</span> {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### <span class="concord-new-title">形式</span> {#response-body-form}

取值是 `<正则> response-body <替换>`。类型在正则与替换之间重复出现。

### <span class="concord-new-title">空格</span> {#response-body-spaces}

正则与替换都可含空格。

### <span class="concord-new-title">省略时</span> {#response-body-omitted}

正则必填。替换可为空，此时命中的文字被删去。

### <span class="concord-new-title">`mitm.body-rewrite` 响应方向</span> {#response-body-target}

落入 `mitm.body-rewrite` 的响应方向。在响应体重写阶段执行。

### <span class="concord-new-title">阶段位置</span> {#response-body-stage}

位于响应头重写之后。位于响应脚本之前。

### <span class="concord-new-title">替换范围</span> {#response-body-scope}

正则对响应体做替换。其余同 `request-body`。

## <span class="concord-new-title">`jsonjq-request-body`</span> {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### <span class="concord-new-title">jq 表达式</span> {#jsonjq-request-body-expr}

取值是一个 jq 表达式，取类型之后全部文字，可含空格。整体被一对单引号或双引号括起时，引号去掉。

### <span class="concord-new-title">省略时</span> {#jsonjq-request-body-omitted}

表达式必填。无默认表达式。

### <span class="concord-new-title">`mitm.body-rewrite` 请求方向 jq 形式</span> {#jsonjq-request-body-target}

落入 `mitm.body-rewrite` 的请求方向 jq 形式。在请求体重写阶段执行。

### <span class="concord-new-title">正文</span> {#jsonjq-request-body-body}

请求体为单个 JSON 值。表达式给出的第一个值成为新正文。

### <span class="concord-new-title">无输出时</span> {#jsonjq-request-body-no-output}

表达式无输出时，正文保持原样。

### <span class="concord-new-title">执行顺序</span> {#jsonjq-request-body-order}

命中的行按列表顺序全部执行。

## <span class="concord-new-title">`jsonjq-response-body`</span> {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### <span class="concord-new-title">jq 表达式</span> {#jsonjq-response-body-expr}

取值是一个 jq 表达式，取类型之后全部文字，可含空格。整体被一对单引号或双引号括起时，引号去掉。

### <span class="concord-new-title">省略时</span> {#jsonjq-response-body-omitted}

表达式必填。无默认表达式。

### <span class="concord-new-title">`mitm.body-rewrite` 响应方向 jq 形式</span> {#jsonjq-response-body-target}

落入 `mitm.body-rewrite` 的响应方向 jq 形式。在响应体重写阶段执行。

### <span class="concord-new-title">正文</span> {#jsonjq-response-body-body}

响应体为单个 JSON 值。表达式给出的第一个值成为新正文。

### <span class="concord-new-title">无输出时</span> {#jsonjq-response-body-no-output}

表达式无输出时，正文保持原样。

### <span class="concord-new-title">执行顺序</span> {#jsonjq-response-body-order}

命中的行按列表顺序全部执行。

## <span class="concord-new-title">`echo-response`</span> {#echo-response}

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### <span class="concord-new-title">形式</span> {#echo-response-form}

取值是 `<Content-Type>[\r\n<名>: <值>…] echo-response <文件>`。类型在应答头与文件之间重复出现。

### <span class="concord-new-title">应答头第一段</span> {#echo-response-first}

应答头第一段是 Content-Type。

### <span class="concord-new-title">其余应答头段</span> {#echo-response-rest}

其后每段以字面的 `\r\n` 分隔，写 `<名>: <值>`。同名头部可写多段，应答中全部保留。

### <span class="concord-new-title">文件</span> {#echo-response-file}

文件是相对路径（模块附件）或 URL。

### <span class="concord-new-title">省略时</span> {#echo-response-omitted}

Content-Type 段与文件必填。其余应答头可省略。

### <span class="concord-new-title">`mitm.map-local`</span> {#echo-response-target}

落入 `mitm.map-local`。

### <span class="concord-new-title">应答</span> {#echo-response-response}

命中时以该文件为正文直接应答，状态码 200。请求不发往上游。

### <span class="concord-new-title">`Content-Type`</span> {#echo-response-content-type}

应答的 `Content-Type` 为行中写明的值。

### <span class="concord-new-title">第一条命中</span> {#echo-response-first-match}

`map-local` 只执行第一条命中的行。

## <span class="concord-new-field">脚本重写</span> {#rewrite-script}

### <span class="concord-new-title">脚本路径</span> {#rewrite-script-path}

脚本类类型的参数首个字段是脚本路径：远程 URL，或相对路径（模块附件）。

### <span class="concord-new-title">脚本名</span> {#rewrite-script-name}

脚本名是路径的文件名部分。路径中的 `?`、`#` 之后部分不计入名字。

### <span class="concord-new-title">`mitm.script`</span> {#rewrite-script-target}

脚本落入 `mitm.script`。

### <span class="concord-new-title">同一阶段内</span> {#rewrite-script-stage}

同一阶段内 `pattern` 与头部条件都命中的第一条运行。其余不运行。

### <span class="concord-new-title">`body` 与 `bodyBytes`</span> {#rewrite-script-body}

脚本中 `body` 是字符串，非 UTF-8 时为字节。另有 `bodyBytes`。

### <span class="concord-new-title">运行超时</span> {#rewrite-script-timeout}

运行超时默认 5 秒。

## <span class="concord-new-title">`script-request-header`</span> {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### <span class="concord-new-title">脚本路径</span> {#script-request-header-path}

取值是脚本路径，必填。不等完整正文。

### <span class="concord-new-title">运行时机</span> {#script-request-header-when}

请求发出前、请求头到达时运行。`$request.body` 不出现。

### <span class="concord-new-title">`$done` 结果</span> {#script-request-header-done}

`$done` 的结果可改 URL 与请求头。也可直接给出响应或中止请求。

## <span class="concord-new-title">`script-request-body`</span> {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### <span class="concord-new-title">脚本路径</span> {#script-request-body-path}

取值是脚本路径，必填。等完整请求体到达后运行。

### <span class="concord-new-title">运行时机</span> {#script-request-body-when}

请求发出前运行。完整请求体在 `$request.body`，正文为空时该属性不出现。

### <span class="concord-new-title">`$done` 结果</span> {#script-request-body-done}

`$done` 的结果可改 URL、请求头与请求体。也可直接给出响应或中止请求。

## <span class="concord-new-title">`script-response-header`</span> {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### <span class="concord-new-title">脚本路径</span> {#script-response-header-path}

取值是脚本路径，必填。不等完整正文。

### <span class="concord-new-title">运行时机</span> {#script-response-header-when}

响应返回后、响应头到达时运行。`$response.body` 不出现。

### <span class="concord-new-title">`$request` 与 `$response`</span> {#script-response-header-vars}

脚本中同时有 `$request` 与 `$response`。`$request` 是原请求，无正文。

### <span class="concord-new-title">`$done` 结果</span> {#script-response-header-done}

`$done` 的结果可改状态码与响应头。也可中止响应。

## <span class="concord-new-title">`script-response-body`</span> {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### <span class="concord-new-title">脚本路径</span> {#script-response-body-path}

取值是脚本路径，必填。等完整响应体到达后运行。

### <span class="concord-new-title">运行时机</span> {#script-response-body-when}

响应返回后、交给客户端前运行。完整响应体在 `$response.body`，正文为空时该属性不出现。

### <span class="concord-new-title">`$request` 与 `$response`</span> {#script-response-body-vars}

脚本中同时有 `$request` 与 `$response`。`$request` 是原请求，无正文。

### <span class="concord-new-title">`$done` 结果</span> {#script-response-body-done}

`$done` 的结果可改状态码、响应头与响应体。也可中止响应。

## <span class="concord-new-title">`script-echo-response`</span> {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">脚本路径</span> {#script-echo-response-path}

取值是脚本路径，必填。不等完整正文。

### <span class="concord-new-title">运行时机</span> {#script-echo-response-when}

在请求阶段、请求头到达时运行。由脚本生成应答，请求不发往上游。

### <span class="concord-new-title">`$request.body`</span> {#script-echo-response-body}

`$request.body` 不出现。

## <span class="concord-new-title">`script-analyze-echo-response`</span> {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">脚本路径</span> {#script-analyze-echo-response-path}

取值是脚本路径，必填。等完整请求体到达后运行。

### <span class="concord-new-title">运行时机</span> {#script-analyze-echo-response-when}

在请求阶段运行，由脚本生成应答。请求不发往上游。

### <span class="concord-new-title">与 `script-echo-response` 的区别</span> {#script-analyze-echo-response-diff}

区别是等完整请求体。请求体在 `$request.body`，正文为空时该属性不出现。
