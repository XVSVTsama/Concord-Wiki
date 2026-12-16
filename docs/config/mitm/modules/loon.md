---
description: "Concord MITM Loon 插件：[Rewrite] 旧式行、新式行与参数声明。"
---

# <span class="concord-new-title">Loon 插件</span> <span class="concord-new-badge">✦ Concord 新增</span> {#loon}

在 Surge 的段之外另读 `[Rewrite]`、`[Argument]`、`[Remote Rule]`；
`[Plugin]` 只用于识别格式，其行不读。`#!tag` 在没有 `#!category` 时
作分类展示。

`[Argument]` 每行声明一个参数：
`名 = input|select|switch[,值…][,type=string|number|boolean][,tag=<标签>][,desc=<说明>]`。
`select` 的首个值是缺省值，`input` 的首个值也是缺省值，
`switch` 只取 `true`/`false`、无值时缺省 `false`。
`type=number` 只用于 `input`/`select`，`type=boolean` 只用于 `switch`；
`tag`、`desc` 的值可含逗号。控件或类型读不懂的行不生效。
旧式行与 Surge 段的行中，`{名}` 与 `${名}` 在读行前替换为参数值
（`{{{名}}}` 同 Surge 先替换）；未声明的占位符原样保留。

`[General]` 另认别名：`doh-server`、`doh3-server`、`doq-server`
同 `encrypted-dns-server`，`bypass-tun` 同 `tun-excluded-routes`，
`include-tun` 同 `tun-included-routes`，`real-ip` 同 `always-real-ip`。
不带标记的列表排在配置对应列表之后，不替换；
`dns-server` 与加密 DNS 同时给出时合并为 `dns.nameserver`。
DNS 服务器另可写 `h3://…`，按 HTTP/3 的 DoH 读。
`[Rule]` 可省策略（第三段是选项或为空时按 `DIRECT`），
也可整行写 `<规则集 URL>,<策略>[,选项…]`。
`[Remote Rule]` 每行 `<URL>[,<策略>][,policy=<策略>][,tag=<名>][,enabled=false]`，
无策略按 `DIRECT`，`enabled=false` 不生效，其余参数忽略。

`[Rewrite]` 旧式行以空格分字段，双引号或行首/等号后的单引号括起的片段
是一个字段：`<URL 正则> [-|_] <动作> <值…>`。动作读：

- `reject`、`reject-drop`、`reject-no-drop`、`reject-200`、`reject-img`、
  `reject-tinygif`、`reject-dict`、`reject-array`、`reject-video`；
- `302`、`307`、`header`，写 `<正则> <动作> <目标>` 或
  `<正则> <目标> <动作>`；只写 `<正则> <目标>` 按 `header`；
  `<正则> url …` 按[重写行](../rewrite.md#url-rewrite)读；
- `header-add`、`header-del`、`header-replace`、`header-replace-regex`，
  可带 `request-`/`response-` 前缀（不带为请求头）。
  一行可写多组：`header-add <名> <值> <名> <值>`，
  `header-replace-regex` 每组为 `<名> <正则> <替换>`，`header-del` 每组一个名；
- `body-replace-regex <正则> <替换> …`（成对）、
  `body-json-jq <jq 表达式>`（取行尾余下文本），
  可带 `request-`/`response-` 前缀；
- `body-json-add`、`body-json-replace`（`<键路径> <值> …` 成对）、
  `body-json-del`（`<键路径> …`），可带 `request-`/`response-` 前缀。
  键路径点分写，`[n]` 取数组项，可带 `$` 前缀；
  值按 JSON 读，读不懂按字符串，`\x20` 读作空格；
- `mock-request-body`、`mock-response-body`，其后是 `键=值` 参数：
  `data-type`、`data`、`data-path`（文件）、`mock-data-is-base64=true`，
  响应另可带 `status-code`（200–599）。`data-type` 缺省 `text`，
  可选值 `json`、`text`、`text/event-stream`、`css`、`html`、`javascript`、
  `plain`、`png`、`gif`、`jpeg`、`tiff`、`svg`、`mp4`、`form-data`。

`[Rewrite]` 与 `[Script]` 还读新式行。重写行形如
`request if <条件> then <动作>[ | <动作>…]`，`response` 同理；
脚本行形如 `request if <条件> then script("<路径>"[, <参数>]) [with <选项…>]`，
触发也可写 `response if …`、`cron "<表达式>"`、`generic`、`network-changed`
（后三者后接 `then script(…)`）。
条件是 `${变量} == <值>` 或 `${变量} ~= /<正则>/[ims]`
（正则也可由字符串参数给出），
以 `&&`、`||` 与括号组合。变量读 `${url}`、`${request.method}`、
`${response.status}`（只用于 `response` 行）、
`${request.header['<名>']}`、`${response.header['<名>']}`，
或已声明的参数名；参数条件在加载时判定，不成立则整行不生效。
头部 `== null` 表示该头不存在，状态与数字比较。
`||` 或括号组内混写 URL 与头部、或混写请求头与响应头，整行不生效。
`~=` 后可写 `as <名>` 捕获，`${<名>.<组号>}` 只可用于
`url.replace`/`redirect` 的替换串；模板中写 `${url}`、
`${request.…}`、`${response.…}` 或其他位置的捕获，整行不生效。

```text
[Argument]
enabled = switch,true,tag=启用
[Rewrite]
response if ${enabled} == true && ${url} ~= /^https:\/\/api\.example\.com\// then response.json.delete("data.ads") | response.header.set("Cache-Control", "no-store")
[Script]
cron "0 9 * * *" then script("https://cdn.test/daily.js") with tag="Daily"
```

新式动作读 `url.replace("<目标>")`、`redirect(302|307, "<目标>")`、
`reject(<状态码>[, "<正文>"])`、`reject_img`、`reject_dict`、`reject_array`、
`reject_video`（后四者只取状态码，200–599）、
`request.header.add/set/del/replace` 与 `response.header.…`
（`add`/`set` 取名与值，`del` 取名，`replace` 取名、正则、替换）、
`request.body.replace` 与 `response.body.replace`（正则、替换）、
`request.json.add/replace/delete` 与 `response.json.…`
（键路径同旧式，值可写字符串、数字、`true`/`false`/`null`、
反引号括起的 JSON 或参数）、
`request.json.jq`、`response.json.jq`（jq 表达式）、
`request.json.jq_file`、`response.json.jq_file`（jq 文件）、
`request.body.mock`、`response.body.mock` 与 `…mock_file`
（内容类型、数据或文件；响应另可带状态码，其后可带 base64 标记，
请求只可带 base64 标记；内容类型同旧式 `data-type`）。
`request.…` 动作只用于 `request` 行，`response.…` 只用于 `response` 行；
`url.replace`、`redirect`、`reject…` 的条件不得测响应。
响应 mock 只能单独出现或与 `response.header.…` 同行，且条件不得测响应。
头部、JSON、正文替换动作的参数可写等长数组，一次写多组。
双引号串中 `${参数名}` 填入参数值，`\n`、`\r`、`\t` 按转义读，
`\${` 是字面 `${`；反引号串原样取，两个反引号读作一个。

新式脚本的路径是固定字符串，不填参数；参数写字符串，
或 `{${名}, ${名}}` 按名取已声明参数并保留类型，无值的参数为 `null`。
`with` 选项读 `enable`、`debug`、`tag`、`img_url`、`timeout`，
HTTP 脚本另读 `requires_body`、`binary_body_mode`；
`debug`、`img_url` 读后无效果，未列出的选项使整行不生效。
`enable=false` 或开关参数为假时不生效。
超时缺省 HTTP 脚本 20 秒、任务脚本 300 秒。
响应脚本的条件必须在每种命中下都测 URL，条件中不得捕获。
旧式脚本行同[脚本](../script.md)的 Loon 旧式行；
其 `argument=[{名},{名}]` 或 `argument={名,名}` 按名取参数并保留类型。

不读的段与键同 Surge；`[General]`、`[MITM]` 未列出的键不生效。
