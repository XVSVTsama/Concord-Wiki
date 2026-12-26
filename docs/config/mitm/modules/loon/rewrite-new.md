# 复写（新版语法） {#rewrite-new}

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

新版 `[Rewrite]` 行由阶段（`request` 或 `response`）、`if` 条件与 `then` 后的动作组成，作用于明文 HTTP 和经 MITM 解密的 HTTPS，并在规则匹配之前生效。同一行可以用 `|` 写出多个动作；这些动作分别进入各自类型的重写列表，同一列表内保持书写顺序。

`request` 阶段的条件只能查看 URL、请求方法、请求头和插件参数；`response` 阶段还可以查看响应状态码与响应头。带 `request.` 前缀的动作只允许用在 `request` 行，带 `response.` 的只允许用在 `response` 行。读取了响应的条件不能再执行发生在应答之前的动作；`response.body.mock(...)` 是能直接给出应答的特殊动作，限制见 [Mock Body](#body-mock)。

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

## 组合

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

组合时 `&&` 的优先级高于 `||`，括号可改变分组。顶层的 `&&` 可把 URL 测试与头部测试连在一起；但写在 `||` 或括号里的部分必须属于同一类对象：URL 测试不能与头部测试混用，请求头测试也不能与响应头测试混用。`request` 行没有可读取的响应状态和响应头。插件参数的测试会在读取模块时按当前参数值折叠，详见 `${enabled}` 一节。

## == {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

`==` 比较变量与给定值，二者相等时成立。右侧的写法随变量类型而定：URL、方法与头部值用字符串（头部还可用 `null` 表示缺失），响应状态码用数字，插件参数必须与声明的类型一致。

## ~= {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

`~=` 在值的文本中做正则查找。正则写在 `/…/` 中，可在末尾紧跟 `i`、`m`、`s` 标志，对应忽略大小写、多行与让 `.` 匹配换行；右侧也可以写字符串参数，此时该参数的文本被当作正则源码。

## ${url} {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${url}` 是请求的完整 URL。用 `==` 时右侧字符串必须与整串完全相同；用 `~=` 时正则在 URL 的任意位置命中即可。`url.replace` 与 `redirect` 要求条件里只有一个不被 `||` 或括号包起来的普通 URL 正则测试，目标串可以引用这个测试的捕获。

## ${request.method} {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${request.method}` 是请求方法文本。`==` 右侧写字符串（如 `"POST"`），`~=` 右侧写正则并对方法名查找，正则里的 `^`、`$` 指方法名的首尾。请求行和响应行都能测试请求方法。

## ${response.status} {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` 是响应状态码，只能在 `response` 行使用。`==` 右侧写数字（例如 `200`）；`~=` 右侧写正则，匹配状态码的十进制文本，其中 `^`、`$` 对应这段数字文本的首尾。

## ${request.header['X-Env']} {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

`${request.header['<名>']}` 读取指定名称的请求头值，头名查找不区分大小写。`== null` 判断头部缺失，`== "…"` 比较完整值，`~=` 对头部值做正则匹配。头部缺失与存在但值为空不同：前者得到 `null`，后者得到空字符串。正则中的 `^`、`$` 是头部值的开头和结尾。

## ${response.header['Content-Type']} {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<名>']}` 读取指定名称的响应头，只用于 `response` 行。它与请求头支持相同的比较写法：`== null` 判缺失、`==` 比较完整字符串、`~=` 做正则匹配，头名依然不区分大小写。

## ${enabled} {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${参数名}` 取 `[Argument]` 中已声明参数的值，值保留声明类型：`switch` 是布尔、`type=number` 是数字、其余是字符串。用 `==` 时右侧必须与参数同类型；字符串参数用 `~=` 时右侧是正则，按参数文本匹配。这类测试在读取模块时按当前参数值求值并折叠：为假的分支被去掉，整个条件为假时该行不启用。它可与其余测试用 `&&`、`||` 组合。

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

## as m {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`as m` 只能写在 `~=` 测试之后，为这个测试的匹配结果命名；能用于目标串的捕获来自 URL 正则。捕获名不能与已声明的参数重名，同一行里的多个捕获名也不能重复。

## ${m.1} {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

在 `url.replace` 与 `redirect` 的目标串中，`${<捕获名>.<组号>}` 引用 URL 正则的捕获。组号从 0 开始：0 代表整个匹配，1 起依次是各个捕获组；非捕获组 `(?:…)` 不占组号，命名组照常占一个组号。

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

同一行的多个动作按这种 `|` 写法分隔；`request.…` 动作只用于 `request` 行，`response.…` 只用于 `response` 行。

## request.…

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
```

以 `request.` 开头的动作操作请求，需要写在 `request` 行。

## response.…

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

以 `response.` 开头的动作操作响应，需要写在 `response` 行。

## 数组形式

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

同类编辑可以批量写成数组形式：所有参数都要是数组，各数组长度相同且不能为空，执行时按下标把对应位置的项组成一组，依次应用。这种写法只用于头部、正文与 JSON 编辑动作。

## JSON 值

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

JSON 编辑的值可以是字符串、数字、`true`/`false`、`null`，也可以写 `${名}` 引用参数并保留其声明类型（数字参数仍是数字，布尔参数仍是布尔）。字符串既可来自双引号模板，也可来自反引号原文。

## 键路径

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

键路径用点号分隔对象键、用 `[n]` 选数组元素，例如 `data.ads[0]`。路径开头的 `$.` 表示从正文根开始，解析时会把这个根标记去掉。

## url.replace {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`url.replace` 改写请求地址后继续发往上游，不向客户端发送重定向。目标串必须是双引号字符串：`${参数名}` 填入参数文本，`${<捕获名>.<组号>}` 填入 URL 正则捕获，普通字符 `$` 按字面保留。它要求条件中只有单个不被 `||` 或括号包住的 URL 正则测试，并且条件不能读取响应。

## redirect {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

`redirect` 直接返回重定向应答，状态码只接受 `302` 或 `307`，`Location` 由目标串得出。目标串对参数和捕获的引用方式以及条件限制都与 `url.replace` 相同，条件同样不能读取响应。

## reject {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

`reject(状态码[,正文])` 立即用给定状态码作答，不向上游发送请求。状态码必须在 200–599 之间；不写正文时正文为空，写了正文则作为文本正文发送。该动作的条件不能读取响应信息。

## reject_img {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

`reject_img(状态码)` 用给定状态码返回 1×1 GIF，状态码取 200–599；条件不能读取响应信息。

## reject_dict {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

`reject_dict(状态码)` 以该状态码返回 JSON 对象 `{}`，内容类型为 `application/json`；状态码取 200–599，条件不能读取响应信息。

## reject_array {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

`reject_array(状态码)` 以该状态码返回 JSON 数组 `[]`，内容类型为 `application/json`；状态码取 200–599，条件不能读取响应信息。

## reject_video {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

`reject_video(状态码)` 返回该状态码以及空的 `video/mp4` 正文；状态码取 200–599，条件不能读取响应信息。

## request.header.add {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

`request.header.add` 向请求追加一个头部值；同名头已有值时旧值继续保留，新值作为额外的值发送。写成数组时，每一行按对应位置的名称和值执行一次添加。

## response.header.add {#response-header-add}

```text
response if ${url} ~= /api/ then response.header.add("X-Env", "prod")
response if ${url} ~= /api/ then response.header.add(["X-A", "X-B"], ["1", "2"])
```

`response.header.add` 在响应头中追加一个值，同名头已存在的值不会被覆盖。

## request.header.set {#header-set}

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then request.header.set(["X-A", "X-B"], ["1", "2"])
```

`request.header.set` 先移除请求中所有同名头部，再写入给出的值，最终该名称只保留这一个值。

## response.header.set {#response-header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

`response.header.set` 先删除响应中已有的同名头部再添加新值，使该名称最终只剩一个值。

## request.header.del {#header-del}

```text
request if ${url} ~= /api/ then request.header.del("Server")
```

`request.header.del` 删除指定名称的请求头，不存在时不做改动。

## response.header.del {#response-header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

`response.header.del` 删除指定名称的响应头，不存在时不做改动。

## request.header.replace {#header-replace}

```text
request if ${url} ~= /api/ then request.header.replace("Server", /nginx/, "concord")
request if ${url} ~= /api/ then request.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

`request.header.replace` 用正则替换指定请求头的值，正则写在 `/…/` 中并可带标志，替换串里的 `$1` 等引用该正则的捕获组。头部不存在时不做改动。

## response.header.replace {#response-header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

`response.header.replace` 用正则替换指定响应头的值，替换串中的 `$1` 等引用捕获组；头部不存在时保持原样。

## request.body.replace {#body-replace}

```text
request if ${url} ~= /api/ then request.body.replace(/"ad":true/, "\"ad\":false")
request if ${url} ~= /api/ then request.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

`request.body.replace` 用正则改写请求正文，替换串里可用 `$1` 等引用当前正则的捕获组。传入多对正则和替换时，它们按顺序作用于同一份正文，后一对看到前一对的结果。

## response.body.replace {#response-body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

`response.body.replace` 对响应正文做正则替换，多对替换按顺序串行处理，后一对基于前一对改写后的正文。

## request.json.add {#json-add}

```text
request if ${url} ~= /api/ then request.json.add("data.vip", true)
request if ${url} ~= /api/ then request.json.add(["data.vip", "data.level"], [true, 3])
```

`request.json.add` 把值写到请求 JSON 的键路径：路径不存在会创建，已有值会被覆盖。数组形式按顺序执行各组编辑，作用于同一份正文。

## response.json.add {#response-json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

`response.json.add` 把值写到响应 JSON 的键路径，路径缺失时创建、已有值时覆盖；数组形式依次作用于同一份正文。

## request.json.replace {#json-replace}

```text
request if ${url} ~= /api/ then request.json.replace("data.vip", true)
request if ${url} ~= /api/ then request.json.replace(["data.vip", "data.level"], [true, 3])
```

`request.json.replace` 只在键路径已经存在且当前值不为 `null` 时写入新值；路径缺失或值为 `null` 的那组编辑被跳过，其他组照常执行。

## response.json.replace {#response-json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

`response.json.replace` 对响应 JSON 的键路径执行同样的条件写入：路径存在且当前值不为 `null` 才替换，否则保持原样。

## request.json.delete {#json-delete}

```text
request if ${url} ~= /api/ then request.json.delete("data.ads")
```

`request.json.delete` 从请求 JSON 中删除指定键路径。

## response.json.delete {#response-json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

`response.json.delete` 从响应 JSON 中删除指定键路径。

## request.json.jq {#json-jq}

```text
request if ${url} ~= /api/ then request.json.jq("del(.data.ads)")
```

`request.json.jq` 用 jq 表达式变换请求 JSON 正文。表达式为双引号字符串时，其中的 `${参数名}` 会替换为参数的文本值，方便把可配置项拼入过滤器。

## response.json.jq {#response-json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

`response.json.jq` 用 jq 表达式变换响应 JSON 正文；双引号表达式里的 `${参数名}` 同样按参数的文本值填入。

## request.json.jq_file {#json-jq-file}

```text
request if ${url} ~= /api/ then request.json.jq_file("clean.jq")
```

`request.json.jq_file` 从指定的资源文件读取 jq 表达式，再作用于请求 JSON 正文；文件路径按脚本路径的方式解析，可指向模块附件或远程地址。

## response.json.jq_file {#response-json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

`response.json.jq_file` 读取资源文件中的 jq 表达式来变换响应 JSON 正文，文件解析方式与请求方向相同。

## request.body.mock {#body-mock}

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
```

`request.body.mock(类型, 数据[, base64])` 命中后把请求体替换为给定数据，再发往上游。

类型参数使用与旧式 `data-type` 相同的一组取值（如 `json`、`text`、`png`），决定请求的 `Content-Type`。

请求方向的 mock 没有状态码参数。

末尾的布尔参数表示数据是否按 base64 编码：写 `true` 时第二个参数是 base64 文本，解码后的内容才作为请求体发送。

该动作的条件不能读取响应信息。

## response.body.mock {#response-body-mock}

```text
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

`response.body.mock(类型, 数据[, 状态码[, base64]])` 直接用给定数据作为响应，不访问上游。

类型参数沿用旧式 `data-type` 的可选值，用来设置响应的内容类型。

状态码可以省略，缺省为 200，取值必须在 200–599。

末尾的布尔参数为 `true` 时第二个参数按 base64 解码后再作为正文。

这一行只能单独写，或只与 `response.header.…` 动作联合书写；一行只能有一个响应 mock。响应 mock 的条件不能读取响应状态或响应头。

## request.body.mock_file {#body-mock-file}

```text
request if ${url} ~= /api\/config/ then request.body.mock_file("json", "config.json")
request if ${url} ~= /logo/ then request.body.mock_file("png", "logo.txt", 200, true)
```

`request.body.mock_file(类型, 文件路径[, base64])` 从指定资源文件读取数据替换请求体；末尾的布尔参数为 `true` 时，文件内容先按 base64 解码。

## response.body.mock_file {#response-body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

`response.body.mock_file(类型, 文件路径[, 状态码[, base64]])` 用资源文件的内容直接作答；状态码可省略（缺省 200），末尾布尔为 `true` 时文件内容按 base64 解码。它同样受响应 mock 的行内限制约束。

## "${host}\n" {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

双引号字符串里的 `${参数名}` 替换为参数的文本值，数字和布尔参数也转成文本写法；`\${` 得到字面的 `${`，不算参数引用。转义序列支持 `\n`、`\r`、`\t`，其他 `\x` 按字符 `x` 本身处理。

## `${host}` {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

反引号字符串按字面内容使用，不解析 `${…}` 参数引用；连续两个反引号表示一个反引号字符。脚本路径与 `tag`、`img_url` 的取值都是固定字符串，双引号串只要不含参数引用，效果就与反引号串相同。
