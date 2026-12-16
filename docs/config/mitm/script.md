---
description: "Concord MITM 脚本：QuickJS 脚本行参数、http-request/http-response/rule/dns/cron/event 类型与运行时 API。"
---

# <span class="concord-new-title">脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script}

当重写行不够用时，你可以用 JavaScript 处理请求和响应。
脚本由 QuickJS 执行，写在 `mitm.script` 列表中。

下面这个例子会读取 JSON 响应，删掉 `ads` 字段，再把结果交回客户端：

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

把脚本保存为资源目录（主目录下 `mitm/resources/`）中的 `clean.js`：

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

这里有三个前提：

- HTTPS 主机要写进 [`hostname`](index.md#hostname)，设备也要信任 CA，
  脚本才能看到解密后的内容。
- `requires-body=true` 表示等完整响应体到齐后再运行；
  不写时脚本在头部到达时就运行，拿不到正文。
- 脚本最后要调用 `$done(...)` 交回结果。上面的 `$done({})`
  表示不改动，响应照常交给客户端。

## 脚本行怎么写

每行形式为 `名称 = 参数,参数,…`，参数为 `key=value`。
名称可以省略，此时以脚本文件名作名称。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

参数名不区分大小写。值可用双引号包住，引号内 `\"` 表示一个引号；
引号、括号、花括号与字符类内的逗号不分隔参数。
同名参数写多次时，以最后一个为准。

## 先选脚本类型

### <span class="concord-new-field">type</span> {#type}

`type` 决定脚本何时运行、拿到什么、以什么回答。
不写或写空为 `generic`，取值不区分大小写。
写了不认识的类型，这一行会被拒绝；`type=network-changed` 不是类型，
同样会被拒绝，网络变化请用下面的 `event`。

#### http-request {#type-http-request}

请求发出前运行。`pattern` 与头部条件都命中的第一条运行，其余不运行。

- 不等正文，除非写 `requires-body=true`。
- 可以改 URL、请求头与（读过时）请求体，
  也可以直接给出响应或中止请求。
- 注入 `$request`，不注入 `$response`。

#### http-response {#type-http-response}

响应返回后、交给客户端前运行。`pattern` 与头部条件都命中的第一条运行。

- 不等正文，除非写 `requires-body=true`。
- 可以改状态码、响应头与（读过时）响应体，也可以中止响应。
- 同时注入 `$request`（原请求，无正文）与 `$response`。

#### rule {#type-rule}

规则 `SCRIPT,<名称>,<策略>` 引用时运行，回答该规则是否命中。
不读 `pattern` 等 HTTP 参数。

- `$request` 是连接信息对象，字段见[运行时 API](#request-response)。
- 以 `$done({matched: true})` 或 `$done({matched: false})` 回答。
- 脚本失败、超时或回答里没有布尔 `matched` 时，规则按不命中处理。

```text
pick = type=rule,script-path=pick.js
```

#### dns {#type-dns}

`hosts` 条目以 `script:<名称>` 引用该域名时运行，回答该域名的解析。

- `$domain` 是待解析的域名。
- 以 `$done({address: "1.2.3.4"})` 一类对象回答，形式见
  [运行时 API](#done)。
- 回答为空、脚本失败或超时时，该域名按通常方式解析。

```text
resolve = type=dns,script-path=resolve.js
```

#### cron {#type-cron}

按 `cronexp` 在本地时间定时运行。设备休眠错过多个时刻时，
醒来只补跑一次；上一次还没跑完时，本次跳过。

- `$cronexp` 是该行的 cron 表达式原文。
- `$done` 的值只在手动运行时展示，定时运行不使用。

#### event {#type-event}

`event-name` 指定的事件发生时运行。`$event.name` 是事件名。

- `network-changed`：网络变化。
- `engine-started`：引擎启动。
- `profile-reloaded`：配置重载。

#### generic {#type-generic}

不自动运行，只由宿主按名称手动运行。`cron` 与 `event` 脚本也可手动运行；
手动运行时 `$trigger` 为 `"button"`，
`event` 脚本的 `$event.name` 为 `"manually"`。
手动运行按名称查找任务类脚本，同名多条时拒绝运行。

## 参数

先看你属于哪一类：

- **所有脚本常用**：[`script-path`](#script-path)、[`timeout`](#timeout)、
  [`argument`](#argument)、[`argument-json`](#argument-json)。
- **HTTP 脚本专用**：[`pattern`](#pattern)、[`request-head`](#request-head)、
  [`response-head`](#response-head)、[`requires-body`](#requires-body)、
  [`binary-body-mode`](#binary-body-mode)、
  [`full-header-mode`](#full-header-mode)、[`max-size`](#max-size)。
- **任务脚本专用**：[`cronexp`](#cronexp)、[`event-name`](#event-name)。
- **兼容旧写法**：[`tag`](#tag)。

### <span class="concord-new-field">script-path</span> {#script-path}

脚本文件路径，必填，相对资源目录（主目录下 `mitm/resources/`）。
不写或写空，这一行会被拒绝；文件不存在或不在资源目录内，
这一行同样会被跳过。

配置自身行写远程 URL 时不会抓取，这一行会被跳过；
模块行中的远程 URL 由[模块](modules/index.md)资源机制抓取保存。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

### <span class="concord-new-field">timeout</span> {#timeout}

单次运行的超时秒数，可带小数，须为正数，默认 `5` 秒。
写 `0`、负数或非数字，这一行会被拒绝。所有类型都读此参数。

- HTTP 类、`rule`、`dns`：最长 `60` 秒，写得更大按 `60` 秒计。
- `cron`、`event`、`generic`：最长 `3600` 秒，写得更大按 `3600` 秒计。

超时从等待运行槽位起计。超时后本次运行按失败处理，
见[运行与失败](#execution)。

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

### <span class="concord-new-field">argument</span> {#argument}

传给脚本的字符串参数，脚本以 `$argument` 读取。
不写则不注入 `$argument`。含逗号时用双引号包住。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### <span class="concord-new-field">argument-json</span> {#argument-json}

传给脚本的 JSON 参数，脚本以 `$argument` 读取，类型与 JSON 一致
（对象、数组、数字、布尔、字符串）。JSON 写错，这一行会被拒绝。

与 `argument` 都写时以 `argument-json` 为准，`argument` 不读。
写 `argument-json=null` 时不注入 `$argument`。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

### <span class="concord-new-field">pattern</span> {#pattern}

HTTP 类脚本的 URL 正则，必填。不写或正则写错，这一行会被拒绝。

- 对完整 URL 做搜索匹配，不自动加锚点，需要时自己写 `^` 与 `$`。
- 区分大小写，不区分时写 `(?i)`。模块中的旧式行例外，
  见[旧式行](#legacy)。
- 非 HTTP 类不读此参数，写了也不校验。

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

### <span class="concord-new-field">request-head</span> {#request-head}

请求头的条件正则，可选。`pattern` 命中后，再用它匹配请求头文本；
不命中则让给下一条脚本。两个 HTTP 类都可用；
`http-response` 中读的是原请求的请求头。

请求头文本形如：请求行、`Host:` 行、其余头部逐行 `名称: 值`，
行尾为 CRLF，最后一个空行。

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

### <span class="concord-new-field">response-head</span> {#response-head}

响应头的条件正则，可选，只用于 `http-response`。
写在 `http-request` 行上，这一行会被拒绝；非 HTTP 类不读此参数。

响应头文本形如：状态行（如 `HTTP/1.1 200 OK`）、头部逐行 `名称: 值`，
行尾为 CRLF，最后一个空行。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

### <span class="concord-new-field">requires-body</span> {#requires-body}

脚本是否需要完整正文，默认 `false`。只用于 HTTP 类，非 HTTP 类不读。

- `true`：等正文读完再运行，正文在 `$request.body` 或 `$response.body`。
  正文带 `Content-Encoding` 时，脚本读到的是解码后的正文；
  脚本未改动正文时，原编码原样发出。
- `false`：头部到达即运行，不等正文，脚本拿不到正文。
  此时请求脚本返回的正文会被忽略；响应脚本返回正文会中止该响应。

可写 `true/1/yes` 与 `false/0/no`，不区分大小写，写空为 `false`；
其他写法会让这一行被拒绝。`binary-body-mode` 与 `full-header-mode` 同此。
正文为空时，即使写了 `true`，`body` 属性也不出现。
请求体已流式发送时，请求脚本照常运行，但拿不到正文。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

### <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

正文以字节形式交给脚本，默认 `false`。只用于 HTTP 类，
且须与 `requires-body=true` 同用才有正文可交。

- `false`：`body` 是字符串。正文不是 UTF-8 时脚本不运行，正文原样通过。
- `true`：`body` 是 `ArrayBuffer`，用 `new Uint8Array($response.body)` 读取；
  返回正文也可给 `ArrayBuffer` 或其视图。

Quantumult X 模块行没有此开关：`body` 是字符串（非 UTF-8 时为字节），
另有 `bodyBytes`（`ArrayBuffer`）。

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

### <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

头部交给脚本的形式，默认 `false`。只用于 HTTP 类。

- `false`：`headers` 是对象，名称为规范写法，同名多值以 `, ` 连接；
  按名称读写不区分大小写。
- `true`：`headers` 是 `{field, value}` 条目数组，按名称排序，
  同名多值各占一条。

两种形式下，`$done` 返回的 `headers` 都可写对象或条目数组。
响应尾部 `trailers`（读过完整正文且存在时）同此形式。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

### <span class="concord-new-field">max-size</span> {#max-size}

脚本可读正文上限，单位字节，默认取 `limits.max-body-size`。
只用于 HTTP 类，且只在 `requires-body=true` 时起作用；
非 HTTP 类不读，写了也不校验。

- 不写或写 `0`：上限为 `limits.max-body-size`。
- 写正数：以该值为上限，但不超过 `limits.body-buffer`。
- 写 `-1`：取满 `limits.body-buffer`。
- 写小于 `-1` 的数或非整数：这一行会被拒绝。

正文超过上限时脚本不运行，正文原样通过。

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

### <span class="concord-new-field">cronexp</span> {#cronexp}

`cron` 类的定时表达式，必填。不写或表达式写错，这一行会被拒绝。
非 `cron` 类不读此参数。含空格时用双引号包住。

- 五段：分 时 日 月 周。六段时首段为秒。
- 每段可写 `*`、`?`、单值、逗号列表、`a-b` 范围与 `/步长`。
- 月可写 `jan` 至 `dec`，周可写 `sun` 至 `sat`；
  周的 `0` 与 `7` 都是周日。
- 日与周都限定时，任一命中即运行。
- 按设备本地时间判定。

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

### <span class="concord-new-field">event-name</span> {#event-name}

`event` 类响应的事件名，必填。只接受 `network-changed`、
`engine-started`、`profile-reloaded`；不写或写其他值，
这一行会被拒绝。非 `event` 类不读此参数。

```text
net = type=event,event-name=network-changed,script-path=net.js
```

### <span class="concord-new-field">tag</span> {#tag}

旧式行的名称，不写时按下面的规则取文件名或类型后的值。
命名行（`名称 = …`）不读此参数，名称以等号左侧为准。
旧式行不写 `tag` 时，HTTP、`cron`、`event` 类以脚本文件名作名称；
`generic`、`rule`、`dns` 类以类型后的值作名称，值也没有时用文件名。

## 运行时 API {#runtime}

每次运行都是新的 QuickJS 环境，全局变量不跨运行保留。
脚本须调用 `$done` 结束运行；不调用、抛错或超时都按失败处理。
顶层 `return` 的脚本按函数体运行。

先看 HTTP 脚本最常用的 `$request`、`$response` 与 `$done`，
其他对象在后面查。

### $request 与 $response {#request-response}

HTTP 类的 `$request`：

| 属性 | 说明 |
|---|---|
| `url` | 完整 URL |
| `method` | 请求方法 |
| `headers` | 请求头，形式见 `full-header-mode` |
| `id` | 本次请求的标识 |
| `scheme` / `path` | 协议与路径加查询串 |
| `body` | 请求体，仅 `http-request` 且 `requires-body=true` 且正文非空时出现 |

`http-response` 的 `$response`：

| 属性 | 说明 |
|---|---|
| `status` / `statusCode` | 状态码，两者相同 |
| `headers` | 响应头，形式见 `full-header-mode` |
| `body` | 响应体，仅 `requires-body=true` 且正文非空时出现 |
| `trailers` | 响应尾部，仅读过完整正文且存在时出现 |

`rule` 类的 `$request` 是连接信息：`hostname`、`destPort`、`protocol`、
`sourceIP`、`sourcePort`、`listenPort`、`processPath`、`userAgent`、
`url`、`dnsResult`（含 `v4Addresses` 与 `v6Addresses`）。
拿不到的项为 `null`。

### $done {#done}

`http-request` 以对象回答，未给的项保持原样：

| 写法 | 效果 |
|---|---|
| `$done({})` | 不改动，请求照常发出 |
| `$done({url, headers, body})` | 改 URL、请求头、请求体；`path` 可代替 `url` 只改路径 |
| `$done("正文")` | 只改请求体 |
| `$done({response: {status, headers, body}})` | 不发请求，直接以此响应回答；也可把 `status` 等直接写在顶层 |
| `$done({abort: true})` | 中止请求 |

`http-response` 以对象回答，未给的项保持原样：

| 写法 | 效果 |
|---|---|
| `$done({})` | 不改动，响应照常交给客户端 |
| `$done({status, headers, body, trailers})` | 改状态码、响应头、响应体、尾部；`status` 也可写 `"HTTP/1.1 404 Not Found"` 一类字符串 |
| `$done("正文")` | 只改响应体 |
| `$done({abort: true})` | 中止响应 |

正文可给字符串、`ArrayBuffer` 或其视图，也可给对象（按 JSON 序列化）。
未写 `requires-body=true` 时，请求脚本返回的正文会被忽略，
响应脚本返回正文会中止该响应。

非 HTTP 类以任意 JSON 值回答：

| 类型 | 回答 |
|---|---|
| `rule` | `{matched: true/false}`，无布尔 `matched` 按不命中 |
| `dns` | `{address}` 或 `{addresses: [...]}`，可带 `ttl`（秒）；或 `{server}` 或 `{servers: [...]}` 指定 DNS 服务器（IP 或 IP:端口，端口缺省 53）；都不给则按通常方式解析 |
| `cron` / `event` / `generic` | 任意值，手动运行时展示 |

### 通用对象 {#runtime-common}

所有类型都注入：

| 对象 | 说明 |
|---|---|
| `$done(value)` | 结束运行并给出结果，形式随类型，见上。只认第一次调用 |
| `$script` | `{name, type, startTime, sessionID, binaryBodyMode}`；`startTime` 为开始时刻的 Unix 秒 |
| `$environment` | `{system, 'surge-version', 'surge-build', language, 'device-model'}` |
| `$argument` | 该行的 `argument` 或 `argument-json`；未写时不注入 |
| `console` | `log/info/debug/warn/error`；手动运行时保留至多 200 行 |
| `setTimeout` / `clearTimeout` | 定时回调，超时前须以 `$done` 结束 |
| `$persistentStore` | 持久键值，见下 |
| `$notification.post` | 发通知，见下 |
| `$httpClient` | 脚本自己发 HTTP 请求，见下 |
| `$utils.ungzip(data)` | 解 gzip 字节，失败返回 `null` |
| `URL` / `URLSearchParams` | 网址解析与查询参数 |
| `TextEncoder` / `TextDecoder` | 只支持 UTF-8 |
| `btoa` / `atob` | Base64 编解码 |

按类型另外注入：`$request`、`$response`、`$cronexp`、`$event`、
`$trigger`（仅手动运行）、`$domain`（仅 `dns`）。

### $httpClient、$persistentStore 与 $notification {#apis}

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`：
`options` 是 URL 字符串，或
`{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`。
`body` 给对象时按 JSON 发送。回调为 `callback(error, response, body)`，
`response` 含 `status`、`statusCode` 与 `headers`；
`'binary-mode'` 为真时 `body` 是 `Uint8Array`，否则是字符串。
至多跟随 20 次重定向；`timeout` 缺省 5 秒，
小于 300 按秒计、300 及以上按毫秒计。
脚本自己发的请求不触发脚本。

`$persistentStore.read(key)` 读字符串，没有时返回 `null`；
`$persistentStore.write(value, key)` 写字符串，`value` 为 `null` 时删除。
不给 `key` 时以脚本名作键。总量上限 8 MiB，单值上限 4 MiB。

`$notification.post(title, subtitle, body, options)` 发通知；
`options` 可给 URL 字符串，或含 `url`、`open-url`、`openUrl` 的对象。

### Quantumult X 兼容对象 {#quantumult}

脚本源码用了 `$task.fetch`、`$prefs.` 或 `$notify(`，
且没用 `$httpClient`、`$persistentStore`、`$notification` 时，
另外注入 Quantumult X 形式的对象：

- `$task.fetch(request)`：返回 Promise，结果含 `statusCode`、`headers`、
  `body` 与 `bodyBytes`；`opts.redirection`、`opts['skip-cert-verify']` 生效。
- `$prefs.valueForKey / setValueForKey / removeValueForKey`：
  同 `$persistentStore`，读不到时返回 `undefined`。
- `$notify(title, subtitle, message, options)`：同 `$notification.post`。

## 旧式行 {#legacy}

也接受 Loon 的旧式行：类型写在行首，其后是该类型的值，
再跟逗号分隔的参数，`tag` 给出名称。参数与命名行相同。

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

- HTTP 类的值是 `pattern`，`cron` 的值是 `cronexp`（多段自动连起），
  `event` 的值是事件名。
- 行首 `network-changed` 等同 `event` 类的 `network-changed` 事件。
- 模块中的旧式 HTTP 行，URL 正则不区分大小写；
  配置自身的旧式行按原文匹配，区分大小写。

## 不读的参数 {#ignored}

以下参数写了也不会起作用，但不会让这一行被拒绝：

| 情形 | 说明 |
|---|---|
| 不认识的参数名 | 一律忽略，如 `wake-system=1`、`img-url=…` |
| `enable` / `enabled` | 配置自身行不读，写 `false` 也不停用该脚本；模块行另有处理 |
| 与类型无关的参数 | 如 `cron` 行的 `pattern`、HTTP 行的 `cronexp`，不读也不校验其值 |
| 命名行的 `tag` | 名称以等号左侧为准 |

例外：`response-head` 写在 `http-request` 行上会使该行被拒绝，见上文。

## 运行与失败 {#execution}

- 脚本在配置读取时编译。编译不过的脚本在当时即被拒绝，这一行会被跳过。
- HTTP 类只运行第一条 URL 与头部条件都命中的脚本，
  条件不合的让给下一条。
- 正文超过脚本上限、编码不认识、文本模式下正文不是 UTF-8、
  或 gRPC 正文处于文本模式时，脚本不运行，正文原样通过。
- HTTP 脚本失败、超时或未调用 `$done` 时，请求或响应保持原样。
- `rule` 脚本失败时规则不命中；`dns` 脚本失败时域名按通常方式解析。
- 任务类脚本失败时记录错误，手动运行时在结果中给出。
