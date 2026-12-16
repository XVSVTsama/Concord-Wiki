---
description: "Concord MITM 脚本：脚本行参数、http-request/http-response/rule/dns/cron/event 类型与运行时 API。"
---

# <span class="concord-new-title">脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script}

`mitm.script` 列表的每一行指定一个脚本及其运行条件。
脚本处理请求和响应。

示例中的脚本读取 JSON 响应，删除 `ads` 字段，
再以 `$done` 给出改后的正文：

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

`clean.js` 位于资源目录（主目录下 `mitm/resources/`）：

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

HTTPS 主机名位于 [`hostname`](index.md#hostname) 列表中、设备信任 CA 时，脚本读取解密后的内容。

`requires-body=true` 时，脚本在完整响应体到达后运行；`requires-body=false` 时，脚本在响应头到达时运行，`$response.body` 不出现。

`$done(...)` 给出运行结果；`$done({})` 表示不改动，响应交给客户端。

每行形式为 `名称 = 参数,参数,…`，参数为 `key=value`。
名称可以省略，此时以脚本文件名作名称。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

参数名不区分大小写。值可用双引号包住，引号内 `\"` 表示一个引号；
引号、括号、花括号与字符类内的逗号不分隔参数。
同名参数写多次时，以最后一个为准。

## <span class="concord-new-field">脚本类型（type）</span> {#type}

`type` 决定脚本何时运行、拿到什么、以什么回答。
不写或写空为 `generic`，取值不区分大小写。

### <span class="concord-new-field">请求脚本（http-request）</span> {#type-http-request}

请求发出前运行。`pattern` 与头部条件都命中的第一条运行，其余不运行。

`requires-body=true` 时等待完整请求体；`false` 时在请求头到达时运行。

`$done` 的结果可改 URL、请求头与（读过时）请求体，也可直接给出响应或中止请求。

脚本中 `$request` 为该请求。

### <span class="concord-new-field">响应脚本（http-response）</span> {#type-http-response}

响应返回后、交给客户端前运行。`pattern` 与头部条件都命中的第一条运行。

`requires-body=true` 时等待完整响应体；`false` 时在响应头到达时运行。

`$done` 的结果可改状态码、响应头与（读过时）响应体，也可中止响应。

脚本中同时有 `$request`（原请求，无正文）与 `$response`。

### <span class="concord-new-field">规则脚本（rule）</span> {#type-rule}

规则 `SCRIPT,<名称>,<策略>` 引用时运行，回答该规则是否命中。

`$request` 是连接信息对象，字段见[运行时 API](#request-response)。

以 `$done({matched: true})` 或 `$done({matched: false})` 回答。

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">DNS 脚本（dns）</span> {#type-dns}

`hosts` 条目以 `script:<名称>` 引用该域名时运行，回答该域名的解析。

`$domain` 是待解析的域名。

以 `$done({address: "1.2.3.4"})` 一类对象回答，形式见[运行时 API](#done)。

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">定时脚本（cron）</span> {#type-cron}

按 `cronexp` 在本地时间定时运行。设备休眠错过多个时刻时，
醒来只补跑一次；上一次还没跑完时，本次跳过。

`$cronexp` 是该行的 cron 表达式原文。

`$done` 的值在手动运行时展示。

### <span class="concord-new-field">事件脚本（event）</span> {#type-event}

`event-name` 指定的事件发生时运行。`$event.name` 是事件名。

- `network-changed`：网络变化。
- `engine-started`：引擎启动。
- `profile-reloaded`：配置重载。

### <span class="concord-new-field">手动运行脚本（generic）</span> {#type-generic}

以名称手动运行时运行。`cron` 与 `event` 脚本也可手动运行；
手动运行时 `$trigger` 为 `"button"`，
`event` 脚本的 `$event.name` 为 `"manually"`。

## <span class="concord-new-field">脚本路径（script-path）</span> {#script-path}

该行运行时运行的脚本文件路径，必填，
相对资源目录（主目录下 `mitm/resources/`）。
模块行中此处可写远程 URL，见[模块](modules/index.md)。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

## <span class="concord-new-field">超时（timeout）</span> {#timeout}

单次运行的超时秒数，可带小数，取值为正数，默认 `5` 秒。
所有类型脚本的运行都受此值限制。

HTTP 类、`rule`、`dns`：最长 `60` 秒，写得更大按 `60` 秒计。

`cron`、`event`、`generic`：最长 `3600` 秒，写得更大按 `3600` 秒计。

运行前的等待时间计入超时。

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

## <span class="concord-new-field">字符串参数（argument）</span> {#argument}

传给脚本的字符串参数，脚本以 `$argument` 读取。
含逗号的值以双引号包住。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">JSON 参数（argument-json）</span> {#argument-json}

传给脚本的 JSON 参数，脚本以 `$argument` 读取，类型与 JSON 一致
（对象、数组、数字、布尔、字符串）。

与 `argument` 都写时，`$argument` 取 `argument-json` 的值。
写 `argument-json=null` 时 `$argument` 不出现。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

## <span class="concord-new-field">URL 匹配正则（pattern）</span> {#pattern}

HTTP 类脚本的 URL 正则，必填。

对完整 URL 做搜索匹配；`^` 与 `$` 是正则自身的锚点。

区分大小写，`(?i)` 表示不区分大小写。模块中的旧式行例外，见[旧式行](#legacy)。

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

## <span class="concord-new-field">请求头条件（request-head）</span> {#request-head}

请求头的条件正则，可选。`pattern` 与它都命中时该行运行，
其中它匹配请求头文本；它不命中时，下一条脚本继续匹配。
两个 HTTP 类都可写；`http-response` 中匹配的是原请求的请求头。

请求头文本形如：请求行、`Host:` 行、其余头部逐行 `名称: 值`，
行尾为 CRLF，最后一个空行。

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

## <span class="concord-new-field">响应头条件（response-head）</span> {#response-head}

响应头的条件正则，可选，用于 `http-response`。
`pattern` 与它都命中时，该行运行。

响应头文本形如：状态行（如 `HTTP/1.1 200 OK`）、头部逐行 `名称: 值`，
行尾为 CRLF，最后一个空行。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

## <span class="concord-new-field">读取正文（requires-body）</span> {#requires-body}

HTTP 类脚本的正文读取形式，默认 `false`。

***`true`*** 等正文读完再运行，正文在 `$request.body` 或 `$response.body`。正文带 `Content-Encoding` 时，脚本读到的是解码后的正文；脚本未改动正文时，原编码原样发出。

***`false`*** 头部到达即运行，`$request.body` 与 `$response.body` 不出现。

可写 `true/1/yes` 与 `false/0/no`，不区分大小写，写空为 `false`。
`binary-body-mode` 与 `full-header-mode` 同此。
正文为空时，即使写了 `true`，`body` 属性也不出现。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## <span class="concord-new-field">二进制正文模式（binary-body-mode）</span> {#binary-body-mode}

HTTP 类脚本中 `body` 的形式，默认 `false`。
与 `requires-body=true` 同用时，`body` 取下述形式。

***`false`*** `body` 是字符串。

***`true`*** `body` 是 `ArrayBuffer`，用 `new Uint8Array($response.body)` 读取；返回正文也可给 `ArrayBuffer` 或其视图。

Quantumult X 模块行中，`body` 是字符串（非 UTF-8 时为字节），
另有 `bodyBytes`（`ArrayBuffer`）。

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

## <span class="concord-new-field">完整头部模式（full-header-mode）</span> {#full-header-mode}

HTTP 类脚本中 `headers` 的形式，默认 `false`。

***`false`*** `headers` 是对象，键为规范形式的头部名，同名多值以 `, ` 连接；按名称读写不区分大小写。

***`true`*** `headers` 是 `{field, value}` 条目数组，按名称排序，同名多值各占一条。

两种形式下，`$done` 返回的 `headers` 都可写对象或条目数组。
响应尾部 `trailers`（读过完整正文且存在时）同此形式。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

## <span class="concord-new-field">正文大小上限（max-size）</span> {#max-size}

脚本可读正文的上限，单位字节，默认值为 `limits.max-body-size`。
用于 HTTP 类，且在 `requires-body=true` 时起作用。

不写或写 `0`：上限为 `limits.max-body-size`。

写正数：以该值为上限，但不超过 `limits.body-buffer`。

写 `-1`：取满 `limits.body-buffer`。

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

## <span class="concord-new-field">定时表达式（cronexp）</span> {#cronexp}

`cron` 类脚本的运行时刻表达式，必填。含空格的值以双引号包住。

五段：分 时 日 月 周。六段时首段为秒。

每段可写 `*`、`?`、单值、逗号列表、`a-b` 范围与 `/步长`。

月可写 `jan` 至 `dec`，周可写 `sun` 至 `sat`；周的 `0` 与 `7` 都是周日。

日与周都限定时，任一命中即运行。

运行时刻按设备本地时间。

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

## <span class="concord-new-field">事件名（event-name）</span> {#event-name}

`event` 类脚本运行的事件名，必填。取值为 `network-changed`、
`engine-started`、`profile-reloaded`。

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">旧式行名称（tag）</span> {#tag}

旧式行的名称。不写时，名称为脚本文件名或类型后的值，见下。
命名行（`名称 = …`）的名称为等号左侧的文字。
旧式行不写 `tag` 时，HTTP、`cron`、`event` 类以脚本文件名作名称；
`generic`、`rule`、`dns` 类以类型后的值作名称，值也没有时用文件名。

## <span class="concord-new-field">运行时 API</span> {#runtime}

一次运行中设置的全局变量在下一次运行中不出现。
`$done(...)` 给出结果并结束本次运行。脚本顶层可写 `return`。

### <span class="concord-new-field">请求与响应对象（$request、$response）</span> {#request-response}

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

### <span class="concord-new-field">完成回调（$done）</span> {#done}

`http-request` 以对象回答，未给的项保持原样：

***`$done({})`*** 不改动，请求照常发出。

***`$done({url, headers, body})`*** 改 URL、请求头、请求体；`path` 可代替 `url` 只改路径。

***`$done("正文")`*** 只改请求体。

***`$done({response: {status, headers, body}})`*** 不发请求，直接以此响应回答；也可把 `status` 等直接写在顶层。

***`$done({abort: true})`*** 中止请求。

`http-response` 以对象回答，未给的项保持原样：

***`$done({})`*** 不改动，响应照常交给客户端。

***`$done({status, headers, body, trailers})`*** 改状态码、响应头、响应体、尾部；`status` 也可写 `"HTTP/1.1 404 Not Found"` 一类字符串。

***`$done("正文")`*** 只改响应体。

***`$done({abort: true})`*** 中止响应。

正文可给字符串、`ArrayBuffer` 或其视图，也可给对象；
对象作为 JSON 正文。

非 HTTP 类以任意 JSON 值回答：

***`rule`*** `{matched: true/false}`。

***`dns`*** `{address}` 或 `{addresses: [...]}`，可带 `ttl`（秒）；或 `{server}` 或 `{servers: [...]}` 指定 DNS 服务器（IP 或 IP:端口，端口缺省 53）。

***`cron` / `event` / `generic`*** 任意值，手动运行时展示。

所有类型脚本中都有以下对象：

| 对象 | 说明 |
|---|---|
| `$done(value)` | 结束运行并给出结果，形式随类型，见上。结果取第一次调用 |
| `$script` | `{name, type, startTime, sessionID, binaryBodyMode}`；`startTime` 为开始时刻的 Unix 秒 |
| `$environment` | `{system, 'surge-version', 'surge-build', language, 'device-model'}` |
| `$argument` | 该行 `argument` 或 `argument-json` 的值；`argument-json=null` 时不出现 |
| `console` | `log/info/debug/warn/error`；手动运行时保留至多 200 行 |
| `setTimeout` / `clearTimeout` | 定时回调 |
| `$persistentStore` | 持久键值，见下 |
| `$notification.post` | 发通知，见下 |
| `$httpClient` | 脚本自己发 HTTP 请求，见下 |
| `$utils.ungzip(data)` | 解 gzip 字节 |
| `URL` / `URLSearchParams` | 网址解析与查询参数 |
| `TextEncoder` / `TextDecoder` | UTF-8 编解码 |
| `btoa` / `atob` | Base64 编解码 |

按类型另外出现：`$request`、`$response`、`$cronexp`、`$event`、
`$trigger`（仅手动运行）、`$domain`（仅 `dns`）。

### <span class="concord-new-field">HTTP 客户端、持久存储与通知（$httpClient、$persistentStore、$notification）</span> {#apis}

`$httpClient.get/post/put/delete/head/options/patch(options, callback)`：
`options` 是 URL 字符串，或
`{url, headers, body, timeout, 'auto-redirect', 'binary-mode', insecure}`。
`body` 给对象时以 JSON 形式发送。回调为 `callback(error, response, body)`，
`response` 含 `status`、`statusCode` 与 `headers`；
`'binary-mode'` 为真时 `body` 是 `Uint8Array`，否则是字符串。
至多跟随 20 次重定向；`timeout` 缺省 5 秒，
小于 300 按秒计、300 及以上按毫秒计。

`$persistentStore.read(key)` 读字符串，没有时返回 `null`；
`$persistentStore.write(value, key)` 写字符串，`value` 为 `null` 时删除。
不给 `key` 时以脚本名作键。总量上限 8 MiB，单值上限 4 MiB。

`$notification.post(title, subtitle, body, options)` 发通知；
`options` 可给 URL 字符串，或含 `url`、`open-url`、`openUrl` 的对象。

### <span class="concord-new-field">Quantumult X 兼容对象</span> {#quantumult}

脚本中写有 `$task.fetch`、`$prefs.` 或 `$notify(`，
且未写 `$httpClient`、`$persistentStore`、`$notification` 时，
脚本中另有 Quantumult X 形式的对象：

***`$task.fetch(request)`*** 返回 Promise，结果含 `statusCode`、`headers`、`body` 与 `bodyBytes`；`opts.redirection`、`opts['skip-cert-verify']` 生效。

***`$prefs.valueForKey / setValueForKey / removeValueForKey`*** 同 `$persistentStore`，读不到时返回 `undefined`。

***`$notify(title, subtitle, message, options)`*** 同 `$notification.post`。

## <span class="concord-new-field">旧式行</span> {#legacy}

Loon 旧式行的形式为：类型写在行首，其后是该类型的值，
再跟逗号分隔的参数，`tag` 给出名称。参数与命名行相同。

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

HTTP 类的值是 `pattern`，`cron` 的多段值共同构成 `cronexp`，`event` 的值是事件名。

行首 `network-changed` 等同 `event` 类的 `network-changed` 事件。

模块中的旧式 HTTP 行，URL 正则不区分大小写；配置自身的旧式行，URL 正则区分大小写。
