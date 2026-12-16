# <span class="concord-new-title">复写（新版语法）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite-new}

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

## <span class="concord-new-field">条件</span> {#condition}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
request if ${url} ~= /api/ then reject(403)
```

### <span class="concord-new-title">组合</span>

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then reject(403)
request if ${url} ~= /api/ || ${url} ~= /cdn/ then reject(403)
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

`&&` 先于 `\|\|` 组合；`request` 行的条件对象不含响应状态与响应头，`\|\|` 与括号组内 URL 测试与头部测试分开、请求头测试与响应头测试分开，顶层 `&&` 可连接不同对象。

### <span class="concord-new-title">==</span> {#equals}

```text
request if ${request.method} == "POST" then request.header.set("X-Env", "prod")
```

变量与值相等时成立。

### <span class="concord-new-title">~=</span> {#regex-match}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= ${pattern} then reject(403)
```

正则标志为 `i`、`m`、`s`，写在正则之后；正则也可由字符串参数给出，如 `${url} ~= ${pattern}`。

### <span class="concord-new-title">${url}</span> {#url}

```text
request if ${url} ~= /^https:\/\/api\.example\.com\// then reject(403)
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${url}` 是请求 URL，`==` 的值是字符串、整串相等时成立，`~=` 的值是正则、正则在 URL 中命中时成立；`url.replace` 与 `redirect` 写在单个 URL 正则测试之后，该测试的捕获供目标串引用。

### <span class="concord-new-title">${request.method}</span> {#request-method}

```text
request if ${request.method} == "POST" && ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${request.method} == "POST" && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${request.method}` 是请求方法，`==` 的值是字符串（如 `"POST"`），`~=` 的值是正则、对方法文本判定；请求与响应行都可测请求方法。

### <span class="concord-new-title">${response.status}</span> {#response-status}

```text
response if ${response.status} == 200 && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.status}` 是响应状态码，只用于 `response` 行；`==` 的值是数字（如 `200`），`~=` 的值是正则、对状态码的数字文本判定。

### <span class="concord-new-title">${request.header['X-Env']}</span> {#request-header}

```text
request if ${request.header['X-Env']} == null && ${url} ~= /api/ then request.header.set("X-Env", "prod")
request if ${request.header['X-Env']} ~= /^prod$/ && ${url} ~= /api/ then reject(403)
```

`${request.header['<名>']}` 是名为 `<名>` 的请求头的值；`== null` 表示该头不存在，`~=` 的值是正则、对头部值判定，正则中的 `^`、`$` 是头部值的首尾。

### <span class="concord-new-title">${response.header['Content-Type']}</span> {#response-header}

```text
response if ${response.header['Content-Type']} ~= /^application\/json/ && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${response.header['<名>']}` 是名为 `<名>` 的响应头的值，只用于 `response` 行；`==`、`== null` 与 `~=` 的含义同请求头。

### <span class="concord-new-title">${enabled}</span> {#argument-name}

```text
response if ${enabled} == true && ${url} ~= /api/ then response.json.delete("data.ads")
```

`${参数名}` 是 `[Argument]` 已声明参数的值，类型是声明类型（`switch` 为布尔、`type=number` 为数字、其余为字符串）；`==` 的值与参数同类型，参数为字符串时 `~=` 的值是正则、对参数文本判定，参数测试在模块读取时按当前参数值判定、与其余测试以 `&&`、`\|\|` 组合。

## <span class="concord-new-field">捕获</span> {#capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

### <span class="concord-new-title">as m</span> {#as-capture}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

捕获名不同于参数名，各个捕获名互不相同。

### <span class="concord-new-title">${m.1}</span> {#capture-group}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${<名>.<组号>}` 用于 `url.replace` / `redirect` 的目标串；组号从 0 起，`0` 是整个命中、`1` 起是正则的捕获组，`(?:…)` 没有组号，命名组有组号。

## <span class="concord-new-field">动作</span> {#new-actions}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod") | response.json.delete("data.ads")
```

按书写顺序依次执行；`request.…` 动作用于 `request` 行，`response.…` 用于 `response` 行。

### <span class="concord-new-title">request.… / response.…</span>

```text
request if ${url} ~= /api/ then request.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
```

### <span class="concord-new-title">数组形式</span>

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

每个参数均为数组，长度相同且非空，各组按数组顺序对应、依次作用。

### <span class="concord-new-title">JSON 值</span>

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add("data.level", ${level})
```

值取字符串、数字、`true` / `false` / `null`，或参数 `${名}`（保留类型）。

### <span class="concord-new-title">键路径</span>

```text
response if ${url} ~= /api/ then response.json.add("data.ads[0]", true)
response if ${url} ~= /api/ then response.json.add("$.data.level", 3)
```

### <span class="concord-new-title">url.replace</span> {#url-replace}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

改写请求 URL 后继续发送；目标串中 `${参数名}` 是参数值的文本、`${<捕获名>.<组号>}` 是捕获组，写在单个 URL 正则测试之后，条件对象不含响应。

### <span class="concord-new-title">redirect</span> {#redirect}

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then redirect(302, "https://new.example.com${m.1}")
```

以该状态码重定向到目标串，捕获与参数的引用同 `url.replace`；写在单个 URL 正则测试之后，条件对象不含响应。

### <span class="concord-new-title">reject</span> {#reject}

```text
request if ${url} ~= /ads/ then reject(403, "blocked")
```

以该状态码应答，正文省略时为空，状态码取 200–599；条件对象不含响应，命中即应答，不向上游发送。

### <span class="concord-new-title">reject_img</span> {#reject-img}

```text
request if ${url} ~= /ads/ then reject_img(200)
```

以该状态码应答 1×1 GIF，状态码取 200–599，条件对象不含响应。

### <span class="concord-new-title">reject_dict</span> {#reject-dict}

```text
request if ${url} ~= /ads/ then reject_dict(200)
```

以该状态码应答 `{}`，状态码取 200–599，条件对象不含响应。

### <span class="concord-new-title">reject_array</span> {#reject-array}

```text
request if ${url} ~= /ads/ then reject_array(200)
```

以该状态码应答 `[]`，状态码取 200–599，条件对象不含响应。

### <span class="concord-new-title">reject_video</span> {#reject-video}

```text
request if ${url} ~= /ads/ then reject_video(200)
```

以该状态码应答空的 `video/mp4` 正文，状态码取 200–599，条件对象不含响应。

### <span class="concord-new-title">request.header.add / response.header.add</span> {#header-add}

```text
request if ${url} ~= /api/ then request.header.add("X-Env", "prod")
request if ${url} ~= /api/ then request.header.add(["X-A", "X-B"], ["1", "2"])
```

向请求头或响应头添加头部，同名头部已存在时新值与原值并存。

### <span class="concord-new-title">request.header.set / response.header.set</span> {#header-set}

```text
response if ${url} ~= /api/ then response.header.set("X-Env", "prod")
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

删除同名头部后添加，结果是该名头部只有一个给出的值。

### <span class="concord-new-title">request.header.del / response.header.del</span> {#header-del}

```text
response if ${url} ~= /api/ then response.header.del("Server")
```

删除该名请求头或响应头。

### <span class="concord-new-title">request.header.replace / response.header.replace</span> {#header-replace}

```text
response if ${url} ~= /api/ then response.header.replace("Server", /nginx/, "concord")
response if ${url} ~= /api/ then response.header.replace(["Server", "X-Env"], [/nginx/, /prod/], ["concord", "dev"])
```

对请求头或响应头的值做正则替换，替换串中的 `$1` 等是该正则的捕获组。

### <span class="concord-new-title">request.body.replace / response.body.replace</span> {#body-replace}

```text
response if ${url} ~= /api/ then response.body.replace(/"ad":true/, "\"ad\":false")
response if ${url} ~= /api/ then response.body.replace([/"ad":true/, /"banner":true/], ["\"ad\":false", "\"banner\":false"])
```

对请求或响应正文做正则替换，替换串中的 `$1` 等是该正则的捕获组，多对依次作用于同一正文。

### <span class="concord-new-title">request.json.add / response.json.add</span> {#json-add}

```text
response if ${url} ~= /api/ then response.json.add("data.vip", true)
response if ${url} ~= /api/ then response.json.add(["data.vip", "data.level"], [true, 3])
```

把值写入请求或响应 JSON 的键路径，路径不存在也写入，已有值被新值覆盖，数组形式依次作用于同一正文。

### <span class="concord-new-title">request.json.replace / response.json.replace</span> {#json-replace}

```text
response if ${url} ~= /api/ then response.json.replace("data.vip", true)
response if ${url} ~= /api/ then response.json.replace(["data.vip", "data.level"], [true, 3])
```

把值写入请求或响应 JSON 的键路径；路径不存在或当前值为 `null` 时不写入。

### <span class="concord-new-title">request.json.delete / response.json.delete</span> {#json-delete}

```text
response if ${url} ~= /api/ then response.json.delete("data.ads")
```

删除请求或响应 JSON 的该路径。

### <span class="concord-new-title">request.json.jq / response.json.jq</span> {#json-jq}

```text
response if ${url} ~= /api/ then response.json.jq("del(.data.ads)")
```

以 jq 表达式变换请求或响应 JSON 正文，`${参数名}` 在其中是参数值的文本。

### <span class="concord-new-title">request.json.jq_file / response.json.jq_file</span> {#json-jq-file}

```text
response if ${url} ~= /api/ then response.json.jq_file("clean.jq")
```

表达式是该文件的内容，作用于请求或响应 JSON 正文。

### <span class="concord-new-title">request.body.mock / response.body.mock</span> {#body-mock}

```text
request if ${url} ~= /api\/submit/ then request.body.mock("json", "{\"ok\":true}")
response if ${url} ~= /api\/config/ then response.body.mock("json", "{\"ads\":false}", 200)
response if ${url} ~= /logo/ then response.body.mock("png", "iVBORw0KGgo=", 200, true)
response if ${url} ~= /api\/config/ then response.header.set("X-Env", "prod") | response.body.mock("json", "{\"ads\":false}", 200)
```

`request.body.mock` 以数据代替请求体发往上游，`response.body.mock` 直接以数据应答；内容类型同旧式 `data-type` 的可选值，响应 mock 的状态码缺省 200、取 200–599，请求 mock 不带状态码，最后的布尔是 base64 标记、`true` 时数据是 base64 编码的数据；响应 mock 单独一行或与 `response.header.…` 同行，一行一个响应 mock，条件对象不含响应。

### <span class="concord-new-title">request.body.mock_file / response.body.mock_file</span> {#body-mock-file}

```text
response if ${url} ~= /api\/config/ then response.body.mock_file("json", "config.json")
response if ${url} ~= /logo/ then response.body.mock_file("png", "logo.txt", 200, true)
```

数据是该文件的内容；base64 标记为 `true` 时，文件内容是 base64 编码的数据。

## <span class="concord-new-field">字符串</span> {#strings}

### <span class="concord-new-title">"${host}\n"</span> {#double-quoted-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", "${host}\n")
```

双引号串中 `${参数名}` 所在位置是参数值的文本，数字与布尔参数也是其文本写法，`\${` 是字面 `${`、不作参数引用；`\n`、`\r`、`\t` 是转义写法，其他 `\x` 表示 `x`。

### <span class="concord-new-title">`${host}`</span> {#backtick-string}

```text
response if ${url} ~= /api/ then response.header.set("X-Host", `${host}`)
response if ${url} ~= /api/ then response.header.set("X-Env", `prod`)
```

反引号串的内容按字面值使用，`${}` 不是参数引用，两个反引号表示一个反引号；脚本路径与 `tag`、`img_url` 的值是固定字符串，双引号串中不含参数引用时与反引号串相同。
