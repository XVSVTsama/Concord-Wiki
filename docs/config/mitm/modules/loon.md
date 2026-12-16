---
description: "Concord MITM Loon 插件：[Argument] 参数、[Rewrite] 旧式与新式行、新式脚本行。"
---

# <span class="concord-new-title">Loon 插件</span> <span class="concord-new-badge">✦ Concord 新增</span> {#loon}

Loon 插件与 Surge 模块共用一部分段，另外有可调参数、远程规则集，
以及 `[Rewrite]` 的旧式行与新式行、`[Script]` 的新式行。

```text
#!name=Example
[Argument]
enabled = switch,true,tag=启用
host = input,api.example.com,tag=接口域名
[Rule]
DOMAIN-SUFFIX,example.com
[Rewrite]
^https://ads\.example\.com/ reject
^https://api\.example\.com/ header-add X-Host {host}
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
[MITM]
hostname = api.example.com, ads.example.com
```

- `[Argument]` 声明开关 `enabled` 与文本 `host`，其值可在模块设置中更改。
- `[Rule]` 行未写策略，策略为 `DIRECT`。
- `[Rewrite]` 前两行是旧式行：拒绝请求、添加请求头，
  `{host}` 替换为参数 `host` 的值。第三行是新式行：
  开关为真且 URL 命中时，删除响应 JSON 中的 `data.ads`。
- `[Script]` 是新式脚本行，运行时间为每天 9 点。
- `[MITM]` 的 `hostname` 列出 `api.example.com` 与 `ads.example.com`。

`[General]` 的 Surge 键、`[Rule]` 的基本写法与 `[Script]` 的旧式行
在 [Surge 模块](surge.md) 中。元数据中没有 `#!category` 时，
`#!tag` 是分类展示文字。

## <span class="concord-new-field">[Argument]</span> {#argument}

一行声明一个参数，参数值可在模块设置中更改：

```text
名 = 控件[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]
```

### 控件

| 控件 | 值 | 缺省值 |
|---|---|---|
| `input` | 任意文本，可不给 | 首个值；不给则为空 |
| `select` | 至少一个选项 | 首个选项 |
| `switch` | 只取 `true` / `false` | 首个值；不给则 `false` |

### 命名项

值之后是命名项：

| 名称 | 取值 | 缺省 | 说明 |
|---|---|---|---|
| `type` | `string` / `number` / `boolean` | 按控件 | 声明参数的类型 |
| `tag` | 文本，可含逗号 | 无 | 设置界面显示的标签 |
| `desc` | 文本，可含逗号 | 无 | 设置界面显示的说明 |

`type=number`、`type=string` 与 `input`/`select` 搭配，
`type=number` 的值是数字；`type=boolean` 与 `switch` 搭配。
`tag`、`desc` 的值可含逗号。

```text
host = input,api.example.com,tag=接口域名
level = select,1,2,3,type=number,tag=等级
enabled = switch,true,tag=启用,desc=示例说明
```

### 参数值的使用

| 写法 | 用在 | 说明 |
|---|---|---|
| `{名}`、`${名}` | 旧式行、Surge 段的行 | 该写法对应参数的文本值 |
| `{{{名}}}` | 同上 | 同 Surge |
| `${名}`（条件、双引号串中） | 新式行 | 值是声明类型：`switch` 为布尔，`type=number` 为数字，其余为字符串 |
| `{${名}, ${名}}` | 新式脚本的参数 | 多个参数按名对应，类型保留，[新式脚本](#script-new) |
| `argument=[{名},{名}]`、`argument={名,名}` | 旧式脚本行 | 参数按名对应，类型保留 |

`input`/`select` 没有缺省值且未填值时，参数没有值；
脚本参数对象中记为 `null`。`enable`、`timeout` 选项中无值参数的
生效值见 [新式脚本](#script-new) 的对应选项。

## <span class="concord-new-field">[General]</span> 别名与差异 {#general-aliases}

`[General]` 的键同 Surge，另有以下别名，别名与所指键含义相同：

| 别名 | 同 |
|---|---|
| `doh-server`、`doh3-server`、`doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

与 Surge 的差异为：

- 未带 `%INSERT%`/`%APPEND%` 标记的列表位于配置对应列表之后。
- `dns-server` 与加密 DNS 同时给出时，两者都在 `dns.nameserver` 中。
- `h3://…` 是 HTTP/3 的 DoH 服务器写法。

## <span class="concord-new-field">[Rule]</span> 与 <span class="concord-new-field">[Remote Rule]</span> {#rule-remote-rule}

`[Rule]` 的基本写法同 Surge。Loon 的另外两种写法为：

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt,Proxy
```

- 第三段写选项或留空的行，策略为 `DIRECT`。
- 整行写 `<规则集 URL>,<策略>[,选项…]`，引用一个远程规则集。

`[Remote Rule]` 一行一个远程规则集：

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

| 部分 | 取值 | 缺省 |
|---|---|---|
| URL | 规则集地址，必填，写在行首 | — |
| 策略 | 策略名，可写位置参数或 `policy=<策略>` | `DIRECT` |
| `tag` | 文本，名称 | 无 |
| `enabled` | `false` | 启用 |

`enabled=false` 的行不启用。

## <span class="concord-new-field">[Rewrite]</span> 旧式行 {#rewrite-legacy}

旧式行的顺序为 URL 正则、动作、值，字段之间以空格或制表符分隔：

```text
<URL 正则> [-|_] <动作> <值…>
```

- 双引号括起的内容是一个字段，其中的 `\"` 表示字面引号。
- 字段开头或等号后的单引号括起内容；其余位置的单引号是普通字符。
- 正则与动作之间的 `-` 或 `_` 是可选分隔符。
- 动作名不区分大小写。

### 拒绝类动作

拒绝类动作无值，命中即应答，不再向上游发送：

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
| `<正则> <目标>` | 只写目标，效果同 `header` |
| `<正则> url …` | 写法与效果同[重写行](../rewrite.md#url-rewrite)的 `url` 形式 |

### 头部动作

头部动作为 `header-add`、`header-del`、`header-replace`、
`header-replace-regex`。可带 `request-`/`response-` 前缀；
不带前缀时改请求头。一行可写多组：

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

### 正文动作

正文动作可带 `request-`/`response-` 前缀；不带前缀时改请求正文：

| 动作 | 写法 | 说明 |
|---|---|---|
| `body-replace-regex` | `<正则> <替换> …` | 成对给出，可多对 |
| `body-json-jq` | `<jq 表达式>` | 表达式是行尾余下文本；首尾成对引号不属于表达式 |
| `body-json-add` | `<键路径> <值> …` | 成对给出；路径不存在也写入 |
| `body-json-replace` | `<键路径> <值> …` | 成对给出；路径不存在或为 `null` 时不写入 |
| `body-json-del` | `<键路径> …` | 删除这些路径 |

键路径点分写，`[n]` 是数组项，可带 `$` 前缀，
如 `data.ads[0]`、`$.data.ads`。值是 JSON 值（数字、布尔、`null`、
对象、数组、引号字符串）；非 JSON 文本是字符串值。
字符串中的 `\x20` 表示空格。

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
^https://api\.example\.com/ response-body-json-replace data.vip true
```

### mock 正文

`mock-request-body` 把数据作为请求体发往上游，
`mock-response-body` 直接以数据应答。动作之后是 `键=值` 参数：

| 参数 | 取值 | 缺省 |
|---|---|---|
| `data-type` | 正文内容类型 | `text` |
| `data` | 正文数据 | 空 |
| `data-path` | 文件路径 | 无 |
| `mock-data-is-base64` | `true` | 否 |
| `status-code` | 200–599 | 200 |

- `data-type` 是正文的内容类型，不区分大小写。
- 给出 `data-path` 时，正文是该文件的内容。
- `mock-data-is-base64=true` 时，`data`（或文件内容）是 base64 编码的
  正文；其他值与否对应。
- `status-code` 用于 `mock-response-body`。

参数名不区分大小写，重复时后者生效。

`data-type` 可选值为 `json`、`text`、`text/event-stream`、`css`、`html`、
`javascript`、`plain`、`png`、`gif`、`jpeg`、`tiff`、`svg`、`mp4`、
`form-data`。

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

## <span class="concord-new-field">[Rewrite]</span> 新式行 {#rewrite-new}

新式行的顺序为阶段、条件、`then`、动作，动作以 `|` 连接：

```text
request if <条件> then <动作>[ | <动作>…]
response if <条件> then <动作>[ | <动作>…]
```

`request` 行在请求阶段执行，`response` 行在响应阶段执行；
条件成立时执行 `then` 之后的动作。

### 条件 {#condition}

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

### 捕获 {#capture}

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

### 动作 {#new-actions}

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

### 字符串 {#strings}

| 写法 | 说明 |
|---|---|
| `"<文本>"` | `${参数名}` 对应参数值；`\n`、`\r`、`\t` 是转义写法，其他 `\x` 表示 `x`；`\${` 表示字面 `${` |
| `` `<文本>` `` | 内容按字面值使用，`${}` 不是参数引用；两个反引号表示一个反引号 |

## <span class="concord-new-field">[Script]</span> 新式行 {#script-new}

新式脚本行的顺序为触发、`script(…)`、`with` 选项：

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
| `response if <条件>` | 响应命中条件时运行 |
| `cron "<表达式>"` | 按 cron 表达式定时运行 |
| `generic` | 通用脚本，由界面手动运行 |
| `network-changed` | 网络变化时运行 |

条件写法同[新式重写行](#condition)。

- 路径是固定字符串，双引号串或反引号串，内容按字面值使用。
- 参数写字符串，或 `{${名}, ${名}}`，已声明参数按名对应、类型保留；
  无值的参数为 `null`。

`with` 之后是逗号分隔的选项：

| 选项 | 取值 | 缺省 |
|---|---|---|
| `enable` | `true`/`false` 或开关参数 `${名}` | `true` |
| `debug` | `true`/`false` 或开关参数 | `false` |
| `tag` | 固定字符串 | 脚本文件名 |
| `img_url` | 固定字符串 | 无 |
| `timeout` | 正数秒，或数字/数字字符串参数 | HTTP 脚本 20，任务脚本 300 |
| `requires_body` | `true`/`false` | `false` |
| `binary_body_mode` | `true`/`false` | `false` |

- `enable` 为假时，该行不启用；开关参数无值时按 `true`。
- `tag` 是脚本名称。
- `timeout` 是超时秒数；参数无值时保留缺省。
- `requires_body` 用于 HTTP 脚本，表示脚本需要正文；
  `binary_body_mode` 用于 HTTP 脚本，表示正文按二进制传递。

旧式脚本行同[脚本](../script.md)的 Loon 旧式行；
其 `argument=[{名},{名}]` 或 `argument={名,名}` 中参数按名对应、
类型保留，无值的参数为 `null`。
