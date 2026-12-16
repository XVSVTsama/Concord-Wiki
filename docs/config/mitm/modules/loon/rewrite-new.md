# <span class="concord-new-title">[Rewrite]</span> 新式行 <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite-new}

新式行的顺序为阶段、条件、`then`、动作，动作以 `|` 连接：

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

`request` 行在请求阶段执行，`response` 行在响应阶段执行；
条件成立时执行 `then` 之后的动作。

## 条件 {#condition}

单个测试写 `${变量} == <值>`（相等）或 `${变量} ~= /<正则>/[ims]`（正则命中），
以 `&&`、`\|\|` 与括号组合；`&&` 先于 `\|\|` 组合。

| 变量 | `==` 的值 | `~=` 的值 | 说明 |
|---|---|---|---|
| `${url}` | 字符串（整串相等） | 正则 | 请求 URL |
| `${request.method}` | 字符串 | 正则 | 请求方法 |
| `${response.status}` | 数字 | 正则 | 响应状态码，只用于 `response` 行 |
| `${request.header['<名>']}` | 字符串或 `null` | 正则 | 请求头；`== null` 表示该头不存在 |
| `${response.header['<名>']}` | 字符串或 `null` | 正则 | 响应头，只用于 `response` 行；`== null` 同上 |
| `${参数名}` | 同类型的值 | 正则（参数为字符串） | 已声明参数 |

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

第一行的条件为请求方法 `POST` 与 URL 命中，动作为设置请求头 `X-Env`；
第二行的条件为状态码 200 与响应头 `Content-Type` 命中 JSON 正则，
动作为删除 `data.ads`。

- `~=` 的正则也可由字符串参数给出：`${url} ~= ${pattern}`。
  正则标志为 `i`、`m`、`s`。
- `request` 行的条件对象不含响应状态与响应头。
- `\|\|` 与括号组内，URL 测试与头部测试分开，请求头测试与响应头
  测试分开；顶层 `&&` 可连接不同对象。

## 捕获 {#capture}

`~=` 之后写 `as <名>`，捕获正则分组：

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

`${m.1}` 是正则第一个捕获组，即旧 URL 的路径部分。

- `${<名>.<组号>}` 用于 `url.replace` / `redirect` 的目标串。
- 组号从 0 起：`0` 是整个命中，`1` 起是正则的捕获组；
  `(?:…)` 没有组号，命名组有组号。
- 捕获写在单个 URL 正则测试之后。
- 捕获名不同于参数名，各个捕获名互不相同。

## 动作 {#new-actions}

- `url.replace("<目标>")`：改写请求 URL 后继续发送。
- `redirect(302|307, "<目标>")`：以该状态码重定向。
- `reject(<状态码>[, "<正文>"])`：以该状态码与正文应答。
- `reject_img(<状态码>)`：以该状态码应答 1×1 GIF。
- `reject_dict(<状态码>)`：以该状态码应答 `{}`。
- `reject_array(<状态码>)`：以该状态码应答 `[]`。
- `reject_video(<状态码>)`：以该状态码应答空的 `video/mp4` 正文。

- `request.header.add("<名>", "<值>")` /
  `response.header.add("<名>", "<值>")`：添加头部。
- `request.header.set("<名>", "<值>")` /
  `response.header.set("<名>", "<值>")`：删除同名头部后添加。
- `request.header.del("<名>")` /
  `response.header.del("<名>")`：删除头部。
- `request.header.replace("<名>", /<正则>/, "<替换>")` /
  `response.header.replace("<名>", /<正则>/, "<替换>")`：
  对头部值做正则替换。

- `request.body.replace(/<正则>/, "<替换>")` /
  `response.body.replace(/<正则>/, "<替换>")`：对正文做正则替换。
- `request.json.add("<键路径>", <值>)` /
  `response.json.add("<键路径>", <值>")`：路径不存在也写入。
- `request.json.replace("<键路径>", <值>)` /
  `response.json.replace("<键路径>", <值>")`：
  路径不存在或为 `null` 时不写入。
- `request.json.delete("<键路径>")` /
  `response.json.delete("<键路径>")`：删除路径。
- `request.json.jq("<jq 表达式>")` /
  `response.json.jq("<jq 表达式>")`：以 jq 表达式变换 JSON 正文。
- `request.json.jq_file("<jq 文件>")` /
  `response.json.jq_file("<jq 文件>")`：表达式是该文件的内容。

- `request.body.mock(…)` / `response.body.mock(…)`：
  以数据代替请求体 / 直接应答。
- `request.body.mock_file(…)` / `response.body.mock_file(…)`：
  数据是文件的内容。

mock 的参数顺序为：

```text
response.body.mock("<内容类型>", "<数据>"[, <状态码>[, true|false]])
request.body.mock("<内容类型>", "<数据>"[, true|false])
```

内容类型同旧式 `data-type` 的可选值。状态码缺省 200，取 200–599；
最后的布尔是 base64 标记，`true` 时数据（或文件内容）是 base64 编码的数据。
请求 mock 不带状态码。

JSON 动作的值可写字符串、数字、`true`/`false`/`null`、
反引号括起的 JSON（如 `` `{"a":1}` ``），或参数 `${名}`（保留类型）。
键路径同旧式。

头部、JSON、正文替换动作的参数可写等长数组，一次写多组；
每个参数均为数组，长度相同且非空：

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

- `request.…` 动作用于 `request` 行，`response.…` 用于 `response` 行。
- `url.replace`、`redirect` 写在单个 URL 正则测试之后，条件对象不含
  响应；`reject…` 的条件对象不含响应。
- `reject…` 状态码取 200–599；`reject` 可另带正文，
  其余四个只取状态码。
- 响应 mock 单独一行，或与 `response.header.…` 同行；
  一行一个响应 mock，条件对象不含响应。

## 字符串 {#strings}

| 写法 | 说明 |
|---|---|
| `"<文本>"` | `${参数名}` 对应参数值；`\n`、`\r`、`\t` 是转义写法，其他 `\x` 表示 `x`；`\${` 表示字面 `${` |
| `` `<文本>` `` | 内容按字面值使用，`${}` 不是参数引用；两个反引号表示一个反引号 |
