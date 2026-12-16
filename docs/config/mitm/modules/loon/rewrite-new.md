# <span class="concord-new-title">复写（新版语法）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite-new}

新式行的顺序为阶段、条件、`then`、动作，动作以 `|` 连接，
按书写顺序依次执行：

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

`request` 行在请求阶段执行，`response` 行在响应阶段执行；
条件成立时执行 `then` 之后的动作。

## <span class="concord-new-field">条件</span> {#condition}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

单个测试写 `${变量} == <值>`（相等），或
`${变量} ~= /<正则>/[ims]`（正则命中）。

### <span class="concord-new-title">组合</span>

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
```

测试以 `&&`、`\|\|` 与括号组合。`&&` 先于 `\|\|` 组
合。

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

### <span class="concord-new-title">第一行</span>

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
```

第一行的条件为请求方法 `POST` 与 URL 命中，动作为设置请求头
`X-Env`。

### <span class="concord-new-title">第二行</span>

```text
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

第二行的条件为状态码 200 与响应头 `Content-Type` 命中
JSON 正则，动作为删除 `data.ads`。

### <span class="concord-new-title">==</span> {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

单个测试写 `${变量} == <值>`，变量与值相等时成立。

### <span class="concord-new-title">~=</span> {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

单个测试写 `${变量} ~=
/<正则>/[ims]`，正则命中时成立。正则标志为
`i`、`m`、`s`，写在正则之后；正则也可由字符串参数给出，如
`${url} ~= ${pattern}`。

`request` 行的条件对象不含响应状态与响应头。`\|\|`
与括号组内，URL 测试与头部测试分开，请求头测试与响应头测试分开；顶层
`&&` 可连接不同对象。

### <span class="concord-new-title">${url}</span> {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
```

`${url}` 是请求 URL。`==` 的值是字符串，整串相等时成立。
`~=` 的值是正则，正则在 URL 中命中时成立。

#### <span class="concord-new-title">url.replace / redirect</span>

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace` 与 `redirect` 写在单个 URL 正则
测试之后， 该测试的捕获供目标串引用。

### <span class="concord-new-title">${request.method}</span> {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`${request.method}` 是请求方法。`==` 的值是字符串，
如 `"POST"`。`~=` 的值是正则，对方法文本判定。

#### <span class="concord-new-title">请求行与响应行</span>

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

请求与响应行都可测请求方法。

### <span class="concord-new-title">${response.status}</span> {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` 是响应状态码，只用于 `response`
行。`==` 的值是数字，如 `200`；`~=` 的值是正则，
对状态码的数字文本判定。

### <span class="concord-new-title">${request.header['X-Env']}</span> {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`${request.header['<名>']}` 是名为 `<名>` 的
请求头的值。

#### <span class="concord-new-title">== null</span>

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

`==` 的值是字符串，整串相等时成立。`== null` 表示该头不存在。

#### <span class="concord-new-title">~=</span>

```text
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

`~=` 的值是正则，对头部值判定， 正则中的 `^`、`$` 是头部值的首
尾。

### <span class="concord-new-title">${response.header['Content-Type']}</span> {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<名>']}` 是名为
`<名>` 的响应头的值，
只用于 `response` 行。`==`、`== null` 与 `~=` 的含义
同请求头。

### <span class="concord-new-title">${enabled}</span> {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${参数名}` 是 `[Argument]` 已声明参数的值，类型是声明类
型：`switch` 为布尔，`type=number` 为数字，其余为字符
串。

#### <span class="concord-new-title">== / ~=</span>

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`==` 的值与参数同类型。参数为字符串时 `~=` 的值是正则，对参数文本
判定。

#### <span class="concord-new-title">判定与组合</span>

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

参数测试在模块读取时按当前参数值判定，与其余测试以 `&&`、`\|\|`
组合。

## <span class="concord-new-field">捕获</span> {#capture}

`~=` 之后写 `as <名>`，捕获正则分组：

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${m.1}` 是正则第一个捕获组，即旧 URL 的路径部分。

### <span class="concord-new-title">as m</span> {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

捕获写在单个 URL 正则测试之后。捕获名不同于参数名，各个捕获名互不相同。

### <span class="concord-new-title">${m.1}</span> {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${<名>.<组号>}` 用于 `url.replace` /
`redirect` 的目标串。组号从 0 起：`0`
是整个命中，`1` 起是正则的捕获组；`(?:…)`
没有组号，命名组有组号。

## <span class="concord-new-field">动作</span> {#new-actions}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

动作以 `|` 连接，按书写顺序依次执行。

### <span class="concord-new-title">request.… / response.…</span>

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

`request.…` 动作用于 `request` 行，
`response.…` 用于 `response` 行。

### <span class="concord-new-title">数组形式</span>

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

头部、JSON、正文替换动作的参数可写等长数组，一次写多组。每个参数均为数组，
长度相同且非空，各组按数组顺序对应：。

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

### <span class="concord-new-title">JSON 值</span>

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

JSON 动作的值可写：

- 字符串
- 数字
- `true` / `false` / `null`
- 参数 `${名}`（保留类型）

### <span class="concord-new-title">字符串</span>

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

字符串写双引号串或反引号串， 反引号串的内容是字面字符串。

### <span class="concord-new-title">键路径</span>

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

键路径点分写，`[n]` 是数组项，可带 `$` 前缀， 如
`data.ads[0]`、`$.data.ads`。

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

### <span class="concord-new-title">url.replace</span> {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace("<目标>")` 改写请求 URL 后继续发送。

#### <span class="concord-new-title">目标串</span>

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

目标是双引号串，`${参数名}` 是参数值的文本，
`${<捕获名>.<组号>}` 是捕获组。

#### <span class="concord-new-title">位置</span>

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

写在单个 URL 正则测试之后，条件对象不含响应。

### <span class="concord-new-title">redirect</span> {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

`redirect(302|307, "<目标>")` 以该状态码重定向到
目标串，捕获与参数的引用同 `url.replace`。写在单个
URL 正则测试之后，条件对象不含响应。

### <span class="concord-new-title">reject</span> {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

`reject(<状态码>[, "<正文>"])` 以该状态码应答， 正文省
略时为空。状态码取 200–599。

#### <span class="concord-new-title">作用对象</span>

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

条件对象不含响应， 命中即应答，不向上游发送。

### <span class="concord-new-title">reject_img</span> {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

`reject_img(<状态码>)` 以该状态码应答 1×1 GIF，
状态码取 200–599，只取状态码一个参数。
条件对象不含响应。

### <span class="concord-new-title">reject_dict</span> {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

`reject_dict(<状态码>)` 以该状态码应答 `{}`，
状态码取 200–599，只取状态码一个参数。
条件对象不含响应。

### <span class="concord-new-title">reject_array</span> {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

`reject_array(<状态码>)` 以该状态码应答 `[]`，
状态码取 200–599，只取状态码一个参数。
条件对象不含响应。

### <span class="concord-new-title">reject_video</span> {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

`reject_video(<状态码>)` 以该状态码应答空的
`video/mp4` 正文，状态码取 200–599，只取状态码
一个参数。条件对象不含响应。

### <span class="concord-new-title">request.header.add / response.header.add</span> {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
```

`request.header.add("<名>", "<值>")` 向请求
头添加头部，
`response.header.add("<名>", "<值>")` 向响
应头添加。同名头部已存在时，新值与原值并存。

#### <span class="concord-new-title">数组形式</span>

```text
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

参数可写等长数组一次添加多组。

### <span class="concord-new-title">request.header.set / response.header.set</span> {#header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

`request.header.set("<名>", "<值>")` 删除同
名请求头后添加，
`response.header.set("<名>", "<值>")` 对响
应头同理。结果是该名头部只有一个给出的值。

#### <span class="concord-new-title">数组形式</span>

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

参数可写等长数组一次设置多组。

### <span class="concord-new-title">request.header.del / response.header.del</span> {#header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

`request.header.del("<名>")` 删除该名请求头，
`response.header.del("<名>")` 删除该名响应头。
参数可写数组一次删除多个名。

### <span class="concord-new-title">request.header.replace / response.header.replace</span> {#header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
```

`request.header.replace("<名>", /<正则>/, "<替换>")`
对请求头的值做正则替换，`response.header.replace`
对响应头同理。替换串中的 `$1` 等是该正则的捕获组。

#### <span class="concord-new-title">数组形式</span>

```text
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

参数可写等长数组一次写多组。

### <span class="concord-new-title">request.body.replace / response.body.replace</span> {#body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
```

`request.body.replace(/<正则>/, "<替换>")`
对请求正文做正则替换，`response.body.replace` 对响应
正文同理。替换串中的 `$1` 等是该正则的捕获组。

#### <span class="concord-new-title">数组形式</span>

```text
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

参数可写等长数组，多对依次作用于同一正文。

### <span class="concord-new-title">request.json.add / response.json.add</span> {#json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
```

`request.json.add("<键路径>", <值>)` 把值写入请
求 JSON 的键路径，`response.json.add` 对响应 JS
ON 同理。路径不存在也写入，已有值被新值覆盖。

#### <span class="concord-new-title">数组形式</span>

```text
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

参数可写等长数组一次写多组，依次作用于同一正文。

### <span class="concord-new-title">request.json.replace / response.json.replace</span> {#json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
```

`request.json.replace("<键路径>", <值>)` 把
值写入请求 JSON 的键路径，
`response.json.replace` 对响应 JSON 同理。路径
不存在或当前值为 `null` 时不写入。

#### <span class="concord-new-title">数组形式</span>

```text
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

参数可写等长数组一次写多组。

### <span class="concord-new-title">request.json.delete / response.json.delete</span> {#json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

`request.json.delete("<键路径>")` 删除请求 JSON 的
该路径，`response.json.delete` 对响应 JSON 同理。
参数可写数组一次删除多个路径。

### <span class="concord-new-title">request.json.jq / response.json.jq</span> {#json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

`request.json.jq("<jq 表达式>")` 以 jq 表达式变换
请求 JSON 正文，`response.json.jq` 对响应 JSON 同理。
表达式是字符串，`${参数名}` 在其中是参数值的文本。

### <span class="concord-new-title">request.json.jq_file / response.json.jq_file</span> {#json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

`request.json.jq_file("<jq 文件>")` 的表达式是该文件
的内容，作用于请求 JSON 正文；`response.json.jq_file`
对响应 JSON 同理。文件路径是字符串。

### <span class="concord-new-title">request.body.mock / response.body.mock</span> {#body-mock}

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
```

#### <span class="concord-new-title">request.body.mock</span>

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
```

`request.body.mock("<内容类型>", "<数据>"[, true|false])`
以数据代替请求体发往上游。

#### <span class="concord-new-title">response.body.mock</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
```

`response.body.mock("<内容类型>", "<数据>"[, <状态码>[, true|false]])`
直接以数据应答。

#### <span class="concord-new-title">内容类型</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
```

内容类型同旧式 `data-type` 的可选值。

#### <span class="concord-new-title">状态码</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 201)
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
```

响应 mock 的状态码缺省 200，取 200–599。请求 mock 不
带状态码。

#### <span class="concord-new-title">base64 标记</span>

```text
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
```

最后的布尔是 base64 标记，`true` 时数据是 base64 编码
的数据。

#### <span class="concord-new-title">响应 mock 的行</span>

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

响应 mock 单独一行，或与 `response.header.…` 同行。
一行一个响应 mock， 条件对象不含响应。

### <span class="concord-new-title">request.body.mock_file / response.body.mock_file</span> {#body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
```

`request.body.mock_file(…)` 与
`response.body.mock_file(…)` 的参数顺序同
`body.mock`，第二个参数是文件路径，数据是该文件的内容。

#### <span class="concord-new-title">base64 标记</span>

```text
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

base64 标记为 `true` 时，文件内容是 base64 编码的数据。

## <span class="concord-new-field">字符串</span> {#strings}

### <span class="concord-new-title">"${host}\n"</span> {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

双引号串中，`${参数名}`
所在位置是参数值的文本，数字与布尔参数也是其文本写法；`\${` 是字面
`${`，不作参数引用。`\n`、`\r`、`\t` 是转义写法，其他
`\x` 表示 `x`。

### <span class="concord-new-title">`${host}`</span> {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
```

反引号串的内容按字面值使用，`${}`
不是参数引用，两个反引号表示一个反引号。脚本路径与
`tag`、`img_url`
的值是固定字符串，双引号串中不含参数引用时与反引号串相同。
