---
description: "Concord MITM Loon 插件：[Argument] 参数、[Rewrite] 旧式与新式行、新式脚本行。"
---

# <span class="concord-new-title">Loon 插件</span> <span class="concord-new-badge">✦ Concord 新增</span> {#loon}

Loon 插件在 Surge 的段之外，另读下表中的段。Surge 共有的段与键见
[Surge 模块](surge.md)，本页只写 Loon 特有的部分与差异。

| 段 | 读什么 |
|---|---|
| `[Plugin]` | 只用于识别格式，其行不读 |
| `[Argument]` | 参数声明，见下 |
| `[General]` | Surge 的键，另认几个别名 |
| `[Rule]` | 同 Surge，另可省策略、可写规则集 URL 行 |
| `[Remote Rule]` | 远程规则集行 |
| `[Rewrite]` | 旧式行与新式行 |
| `[Script]` | 旧式行（同 Surge 形式）与新式行 |

元数据中 `#!tag` 在没有 `#!category` 时作分类展示。

```text
#!name=Example
[Argument]
enabled = switch,true,tag=启用
[Rewrite]
^https://ads\.example\.com/ reject
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

## <span class="concord-new-field">[Argument]</span> {#argument}

每行声明一个参数，用户可在模块设置中改其值：

```text
名 = 控件[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]
```

### 控件

| 控件 | 值 | 缺省值 | 说明 |
|---|---|---|---|
| `input` | 任意文本，可不给 | 首个值；不给则为空 | 文本输入 |
| `select` | 至少一个选项 | 首个选项 | 下拉选择；无选项的行不生效 |
| `switch` | 只取 `true` / `false` | 首个值；不给则 `false` | 开关；出现其他值的行不生效 |

### 命名项

| 名称 | 取值 | 缺省 | 说明 |
|---|---|---|---|
| `type` | `string` / `number` / `boolean` | 按控件 | `number` 只用于 `input`/`select`，值须都是数字；`boolean` 只用于 `switch`；`string` 只用于 `input`/`select`。搭配不对或类型不认识的行不生效 |
| `tag` | 文本，可含逗号 | 无 | 设置界面显示的标签 |
| `desc` | 文本，可含逗号 | 无 | 设置界面显示的说明 |

控件名不认识的行不生效。`tag`、`desc` 之后未命名的逗号片段并入其值，
所以值可含逗号，但也意味着命名项应写在值之后。

```text
host = input,api.example.com,tag=接口域名
level = select,1,2,3,type=number,tag=等级
enabled = switch,true,tag=启用,desc=关闭后整组规则不生效
```

### 参数值的使用

| 写法 | 用在 | 说明 |
|---|---|---|
| `{名}`、`${名}` | 旧式行、Surge 段的行 | 读行前替换为参数的文本值 |
| `{{{名}}}` | 同上 | 同 Surge，先于上面两种替换 |
| `${名}`（条件、双引号串中） | 新式行 | 按声明类型取值：`switch` 是布尔，`type=number` 是数字，其余是字符串 |
| `{${名}, ${名}}` | 新式脚本的参数 | 按名取多个参数并保留类型，见[新式脚本](#script-new) |
| `argument=[{名},{名}]`、`argument={名,名}` | 旧式脚本行 | 按名取参数并保留类型 |

未声明的占位符原样保留。`input`/`select` 无缺省值且用户未填时，
参数没有值：新式行中引用它会使整行不生效（脚本参数对象中记为 `null`，
`enable`/`timeout` 等选项另有处理，见下）。

## <span class="concord-new-field">[General]</span> 别名 {#general-aliases}

除 Surge 的键外，另认以下别名，含义与所指键相同：

| 别名 | 同 |
|---|---|
| `doh-server`、`doh3-server`、`doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

与 Surge 不同之处：

- 不带 `%INSERT%`/`%APPEND%` 标记的列表排在配置对应列表之后，不替换。
- `dns-server` 与加密 DNS 同时给出时合并为 `dns.nameserver`。
- DNS 服务器另可写 `h3://…`，按 HTTP/3 的 DoH 读。

未列出的键不生效。

## <span class="concord-new-field">[Rule]</span> 与 <span class="concord-new-field">[Remote Rule]</span> {#rule-remote-rule}

`[Rule]` 同 Surge，另有两种写法：

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- 省略策略：第三段是选项或为空时，策略按 `DIRECT`。
- 整行写 `<规则集 URL>,<策略>[,选项…]`，引用一个远程规则集。

`[Remote Rule]` 每行引用一个远程规则集：

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

| 部分 | 取值 | 缺省 | 说明 |
|---|---|---|---|
| URL | 规则集地址 | — | 必填，写在行首 |
| 策略 | 策略名，可写位置参数或 `policy=<策略>` | `DIRECT` | 命中规则走的策略 |
| `tag` | 文本 | 无 | 名称，只作展示 |
| `enabled` | `false` | 启用 | `enabled=false` 的行不生效 |

其余参数忽略。

## <span class="concord-new-field">[Rewrite]</span> 旧式行 {#rewrite-legacy}

旧式行以空格（或制表符）分字段：

```text
<URL 正则> [-|_] <动作> <值…>
```

- 双引号括起的片段是一个字段，`\"` 是字面引号。
- 单引号只在字段开头或等号后括起片段；其余位置的单引号是普通字符。
- 正则与动作之间的 `-` 或 `_` 是可选分隔符。
- 动作名不区分大小写。引号未闭合或动作不认识的行不生效。

### 拒绝类动作

不需要值，命中即应答，不再向上游发送：

| 动作 | 应答 |
|---|---|
| `reject`、`reject-drop`、`reject-no-drop` | 拒绝请求 |
| `reject-200` | 200 空响应 |
| `reject-img`、`reject-tinygif` | 1×1 GIF |
| `reject-dict` | `{}` |
| `reject-array` | `[]` |
| `reject-video` | 200，空的 `video/mp4` 正文 |

### 改写 URL

| 写法 | 说明 |
|---|---|
| `<正则> 302 <目标>`、`<正则> 307 <目标>` | 以该状态码重定向到目标 |
| `<正则> header <目标>` | 改写请求 URL 后继续发送 |
| `<正则> <目标> 302\|307\|header` | 动作写在目标之后，含义相同 |
| `<正则> <目标>` | 只写目标，按 `header` 读 |
| `<正则> url …` | 按[重写行](../rewrite.md#url-rewrite)的 `url` 形式读 |

### 头部动作

`header-add`、`header-del`、`header-replace`、`header-replace-regex`
可带 `request-`/`response-` 前缀；不带前缀为请求头。
一行可写多组，组数不对的行不生效：

| 动作 | 每组写法 | 说明 |
|---|---|---|
| `header-add` | `<名> <值>` | 添加头部 |
| `header-replace` | `<名> <值>` | 替换头部值 |
| `header-del` | `<名>` | 删除头部 |
| `header-replace-regex` | `<名> <正则> <替换>` | 对头部值做正则替换 |

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
^https://api\.example\.com/ response-header-del Server
```

`Content-Length` 与 `Transfer-Encoding` 不能这样重写，写了整行不生效。

### 正文动作

可带 `request-`/`response-` 前缀；不带前缀为请求正文：

| 动作 | 写法 | 说明 |
|---|---|---|
| `body-replace-regex` | `<正则> <替换> …` | 成对给出，可多对 |
| `body-json-jq` | `<jq 表达式>` | 取行尾余下文本为表达式；首尾成对引号会去掉 |
| `body-json-add` | `<键路径> <值> …` | 成对给出；路径不存在也写入 |
| `body-json-replace` | `<键路径> <值> …` | 成对给出；路径不存在或为 `null` 时不写入 |
| `body-json-del` | `<键路径> …` | 删除这些路径 |

键路径点分写，`[n]` 取数组项，可带 `$` 前缀，如 `data.ads[0]`、`$.data.ads`。
值按 JSON 读（数字、布尔、`null`、对象、数组、引号字符串），
读不懂按字符串；字符串中 `\x20` 读作空格。

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
^https://api\.example\.com/ response-body-json-replace data.vip true
```

### mock 正文

`mock-request-body` 把数据作为请求体发往上游，
`mock-response-body` 直接以数据应答、不向上游发送。
其后是 `键=值` 参数：

| 参数 | 取值 | 缺省 | 说明 |
|---|---|---|---|
| `data-type` | 见下表 | `text` | 正文的内容类型，不区分大小写 |
| `data` | 文本 | 空 | 正文数据 |
| `data-path` | 文件路径 | 无 | 从文件读正文；给了它则不用 `data` |
| `mock-data-is-base64` | `true` | 否 | `data`（或文件内容）按 base64 解码；其他值按否读 |
| `status-code` | 200–599 | 200 | 只用于 `mock-response-body`；请求 mock 写了忽略 |

参数名不区分大小写，重复时后者生效；未列出的参数忽略；
不是 `键=值` 形式的值使整行不生效。

`data-type` 可选值：`json`、`text`、`text/event-stream`、`css`、`html`、
`javascript`、`plain`、`png`、`gif`、`jpeg`、`tiff`、`svg`、`mp4`、
`form-data`。不认识的类型使整行不生效。

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

## <span class="concord-new-field">[Rewrite]</span> 新式行 {#rewrite-new}

新式行先写条件、再写动作，动作可用 `|` 连接多个：

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

`request` 行在请求阶段执行，`response` 行在响应阶段执行。

### 条件 {#condition}

单个测试写 `${变量} == <值>` 或 `${变量} ~= /<正则>/[ims]`，
用 `&&`、`\|\|` 与括号组合；`&&` 结合更紧。

| 变量 | `==` 的值 | `~=` 的值 | 说明 |
|---|---|---|---|
| `${url}` | 字符串（整串相等） | 正则 | 请求 URL |
| `${request.method}` | 字符串 | 正则 | 请求方法 |
| `${response.status}` | 数字 | 正则 | 响应状态码，只用于 `response` 行 |
| `${request.header['<名>']}` | 字符串或 `null` | 正则 | 请求头；`== null` 表示该头不存在 |
| `${response.header['<名>']}` | 字符串或 `null` | 正则 | 响应头，只用于 `response` 行；`== null` 同上 |
| `${参数名}` | 同类型的值 | 正则（参数须为字符串） | 已声明参数，加载时判定 |

- `~=` 的正则也可由字符串参数给出：`${url} ~= ${pattern}`。
  正则标志只读 `i`、`m`、`s`。
- 参数条件在加载时判定：不成立则整行不生效；
  与参数类型不同的比较（如开关与字符串比）使整行不生效。
- `request` 行不得测响应（状态、响应头），写了整行不生效。
- `\|\|` 或括号组内混写 URL 与头部、或混写请求头与响应头，整行不生效；
  顶层 `&&` 连接不同对象可以。

```text
request if ${request.method} == "POST" && ${url} ~= /^https:\/\/api\.example\.com\// then request.header.set("X-Env", "prod")
response if ${response.status} == 200 && ${response.header['Content-Type']} ~= /^application\/json/ then response.json.delete("data.ads")
```

### 捕获 {#capture}

`~=` 后可写 `as <名>` 捕获正则的分组：

```text
request if ${url} ~= /^https:\/\/old\.example\.com(\/.*)$/ as m then url.replace("https://new.example.com${m.1}")
```

- `${<名>.<组号>}` 只可用于 `url.replace` / `redirect` 的目标串。
- 组号从 0 起：`0` 是整个命中，`1` 起是正则的捕获组；
  组号不得超过正则的捕获组数，超了整行不生效。
  非捕获组 `(?:…)` 不计数，命名组计数。
- 条件须是单个 URL 正则测试（每种命中都经过它）；
  多个 URL 测试、或捕获写在 `\|\|` / 括号组内时，捕获不可用。
- 捕获名不得与参数名相同，也不得重复。
- 目标串中写 `${url}`、`${request.…}`、`${response.…}`，
  或在其他动作的参数中写捕获，整行不生效。
- 脚本行的条件不得捕获。

### 动作 {#new-actions}

| 动作 | 参数 | 说明 |
|---|---|---|
| `url.replace` | `("<目标>")` | 改写请求 URL 后继续发送 |
| `redirect` | `(302\|307, "<目标>")` | 以该状态码重定向 |
| `reject` | `(<状态码>[, "<正文>"])` | 以该状态码与正文应答 |
| `reject_img` | `(<状态码>)` | 以该状态码应答 1×1 GIF |
| `reject_dict` | `(<状态码>)` | 以该状态码应答 `{}` |
| `reject_array` | `(<状态码>)` | 以该状态码应答 `[]` |
| `reject_video` | `(<状态码>)` | 以该状态码应答空的 `video/mp4` 正文 |
| `request.header.add` / `response.header.add` | `("<名>", "<值>")` | 添加头部 |
| `request.header.set` / `response.header.set` | `("<名>", "<值>")` | 删除同名头部后添加 |
| `request.header.del` / `response.header.del` | `("<名>")` | 删除头部 |
| `request.header.replace` / `response.header.replace` | `("<名>", /<正则>/, "<替换>")` | 对头部值做正则替换 |
| `request.body.replace` / `response.body.replace` | `(/<正则>/, "<替换>")` | 对正文做正则替换 |
| `request.json.add` / `response.json.add` | `("<键路径>", <值>)` | 路径不存在也写入 |
| `request.json.replace` / `response.json.replace` | `("<键路径>", <值>)` | 路径不存在或为 `null` 时不写入 |
| `request.json.delete` / `response.json.delete` | `("<键路径>")` | 删除路径 |
| `request.json.jq` / `response.json.jq` | `("<jq 表达式>")` | 以 jq 表达式变换 JSON 正文 |
| `request.json.jq_file` / `response.json.jq_file` | `("<jq 文件>")` | 表达式从文件读 |
| `request.body.mock` / `response.body.mock` | 见下 | 以数据代替请求体 / 直接应答 |
| `request.body.mock_file` / `response.body.mock_file` | 见下 | 数据从文件读 |

限制：

- `request.…` 动作只用于 `request` 行，`response.…` 只用于 `response` 行。
- `url.replace`、`redirect` 的条件须是单个 URL 正则测试，
  且不得测响应；`reject…` 的条件也不得测响应。
- `reject…` 状态码取 200–599；`reject` 可另带正文，其余四个只取状态码。
- 响应 mock 只能单独出现，或与 `response.header.…` 同行；
  一行至多一个，且条件不得测响应。
- `Content-Length` 与 `Transfer-Encoding` 不能用头部动作重写。

mock 的参数顺序固定：

```text
response.body.mock("<内容类型>", "<数据>"[, <状态码>[, true|false]])
request.body.mock("<内容类型>", "<数据>"[, true|false])
```

内容类型同旧式 `data-type` 的可选值。状态码缺省 200，取 200–599；
最后的布尔是 base64 标记，`true` 时数据（或文件内容）按 base64 解码。
请求 mock 不带状态码。

JSON 动作的值可写字符串、数字、`true`/`false`/`null`、
反引号括起的 JSON（如 `` `{"a":1}` ``），或参数 `${名}`（保留类型）。
键路径同旧式。

头部、JSON、正文替换动作的参数可写等长数组，一次写多组；
每个参数都须是数组且长度相同、非空：

```text
response if ${url} ~= /api/ then response.header.set(["X-A", "X-B"], ["1", "2"])
```

### 字符串 {#strings}

| 写法 | 说明 |
|---|---|
| `"<文本>"` | `${参数名}` 填入参数值；`\n`、`\r`、`\t` 按转义读，其他 `\x` 读作 `x`；`\${` 是字面 `${` |
| `` `<文本>` `` | 原样取，不填参数、不处理转义；两个反引号读作一个 |

## <span class="concord-new-field">[Script]</span> 新式行 {#script-new}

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
| `response if <条件>` | 响应命中条件时运行；条件在每种命中下都须测 URL，且不得捕获 |
| `cron "<表达式>"` | 按 cron 表达式定时运行 |
| `generic` | 通用脚本，由界面手动运行 |
| `network-changed` | 网络变化时运行 |

条件写法同[新式重写行](#condition)。

- 路径是固定字符串，不填参数；可写双引号串或反引号串。
- 参数写字符串，或 `{${名}, ${名}}` 按名取已声明参数并保留类型；
  无值的参数为 `null`；同名重复或未声明使整行不生效。

`with` 选项以逗号分隔，每项写一次，重复使整行不生效：

| 选项 | 取值 | 缺省 | 说明 |
|---|---|---|---|
| `enable` | `true`/`false` 或开关参数 `${名}` | `true` | 为假时整行不生效；开关参数无值时按 `true` |
| `debug` | `true`/`false` 或开关参数 | `false` | 读后无效果 |
| `tag` | 固定字符串 | 脚本文件名 | 脚本名称 |
| `img_url` | 固定字符串 | 无 | 读后无效果 |
| `timeout` | 正数秒，或数字/数字字符串参数 | HTTP 脚本 20，任务脚本 300 | 超时秒数；参数无值时保留缺省；非正数使整行不生效 |
| `requires_body` | `true`/`false` | `false` | 只用于 HTTP 脚本：脚本需要正文 |
| `binary_body_mode` | `true`/`false` | `false` | 只用于 HTTP 脚本：正文按二进制传递 |

未列出的选项使整行不生效；任务脚本（`cron`/`generic`/`network-changed`）
写 `requires_body` 或 `binary_body_mode` 同样不生效。

旧式脚本行同[脚本](../script.md)的 Loon 旧式行；
其 `argument=[{名},{名}]` 或 `argument={名,名}` 按名取参数并保留类型，
无值的参数为 `null`。

## 不读的段与键 {#unread}

- `[Plugin]` 的行不读，只用于识别格式。
- 不读的段与键同 Surge，见 [Surge 模块](surge.md)。
- `[General]`、`[MITM]` 未列出的键不生效。
- 旧式 mock 未列出的参数忽略；新式脚本未列出的 `with` 选项使整行不生效。
