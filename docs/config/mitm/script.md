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

## <span class="concord-new-field">正文与结果</span> {#body-and-result}

### <span class="concord-new-field">requires-body=true</span> {#intro-requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

脚本在完整响应体到达后运行。

### <span class="concord-new-field">requires-body=false</span> {#intro-requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

脚本在响应头到达时运行。`$response.body` 不出现。

### <span class="concord-new-field">$done</span> {#intro-done}

```javascript
$done({})
```

`$done(...)` 给出运行结果。`$done({})` 表示不改动，响应交给客户端。

## <span class="concord-new-field">脚本行形式</span> {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

每行形式如上例，参数为 `type=http-response` 一类写法。

### <span class="concord-new-field">名称省略</span> {#script-line-name-omitted}

名称可以省略。此时以脚本文件名作名称。

### <span class="concord-new-field">参数名大小写</span> {#script-line-parameter-case}

参数名不区分大小写。

### <span class="concord-new-field">引号</span> {#script-line-quotes}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

值可用双引号包住。引号内 `\"` 表示一个引号。

### <span class="concord-new-field">逗号分隔</span> {#script-line-commas}

引号、括号、花括号与字符类内的逗号不分隔参数。

### <span class="concord-new-field">同名参数</span> {#script-line-duplicate-parameters}

同名参数写多次时，以最后一个为准。

## <span class="concord-new-field">type</span> {#type}

`type` 决定脚本何时运行、拿到什么、以什么回答。
不写或写空为 `generic`，取值不区分大小写。

### <span class="concord-new-field">http-request</span> {#type-http-request}

请求发出前运行。`pattern` 与头部条件都命中的第一条运行，其余不运行。

```text
clean = type=http-request,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

`requires-body=true` 时等待完整请求体；`false` 时在请求头到达时运行。

`$done` 的结果可改 URL、请求头与（读过时）请求体，也可直接给出响应或中止请求。

脚本中 `$request` 为该请求。

### <span class="concord-new-field">http-response</span> {#type-http-response}

响应返回后、交给客户端前运行。`pattern` 与头部条件都命中的第一条运行。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

`requires-body=true` 时等待完整响应体；`false` 时在响应头到达时运行。

`$done` 的结果可改状态码、响应头与（读过时）响应体，也可中止响应。

脚本中同时有 `$request`（原请求，无正文）与 `$response`。

### <span class="concord-new-field">rule</span> {#type-rule}

规则 `SCRIPT,pick,DIRECT` 引用时运行，回答该规则是否命中。

`$request` 是连接信息对象，字段见[运行时 API](#request-response)。

以 `$done({matched: true})` 或 `$done({matched: false})` 回答。

```text
pick = type=rule,script-path=pick.js
```

### <span class="concord-new-field">dns</span> {#type-dns}

`hosts` 条目以 `script:resolve` 引用该域名时运行，回答该域名的解析。

`$domain` 是待解析的域名。

以 `$done({address: "1.2.3.4"})` 一类对象回答，形式见[运行时 API](#done)。

```text
resolve = type=dns,script-path=resolve.js
```

### <span class="concord-new-field">cron</span> {#type-cron}

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

按 `cronexp` 在本地时间定时运行。

#### <span class="concord-new-field">休眠错过时刻</span> {#type-cron-sleep}

设备休眠错过多个时刻时，醒来只补跑一次。

#### <span class="concord-new-field">上一次未跑完</span> {#type-cron-overlap}

上一次还没跑完时，本次跳过。

#### <span class="concord-new-field">$cronexp</span> {#type-cron-cronexp}

`$cronexp` 是该行的 cron 表达式原文。

#### <span class="concord-new-field">$done</span> {#type-cron-done}

`$done` 的值在手动运行时展示。

### <span class="concord-new-field">event</span> {#type-event}

`event-name` 指定的事件发生时运行。`$event.name` 是事件名。

#### <span class="concord-new-field">network-changed</span> {#event-network-changed}

网络变化。

```text
net = type=event,event-name=network-changed,script-path=net.js
```

#### <span class="concord-new-field">engine-started</span> {#event-engine-started}

引擎启动。

```text
net = type=event,event-name=engine-started,script-path=net.js
```

#### <span class="concord-new-field">profile-reloaded</span> {#event-profile-reloaded}

配置重载。

```text
net = type=event,event-name=profile-reloaded,script-path=net.js
```

### <span class="concord-new-field">generic</span> {#type-generic}

```text
clean = type=generic,script-path=clean.js
```

以名称手动运行时运行。`cron` 与 `event` 脚本也可手动运行。

#### <span class="concord-new-field">$trigger</span> {#type-generic-trigger}

手动运行时 `$trigger` 为 `"button"`。

#### <span class="concord-new-field">$event.name</span> {#type-generic-event-name}

手动运行 `event` 脚本时，`$event.name` 为 `"manually"`。

## <span class="concord-new-field">script-path</span> {#script-path}

该行运行时运行的脚本文件路径，必填，
相对资源目录（主目录下 `mitm/resources/`）。
模块行中此处可写远程 URL，见[模块](modules/index.md)。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

## <span class="concord-new-field">timeout</span> {#timeout}

单次运行的超时秒数，可带小数，取值为正数，默认 `5` 秒。
所有类型脚本的运行都受此值限制。

#### <span class="concord-new-field">http-request</span> {#timeout-http-request}

HTTP 类、`rule`、`dns`：最长 `60` 秒，写得更大按 `60` 秒计。

```text
a = type=http-request,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">http-response</span> {#timeout-http-response}

HTTP 类、`rule`、`dns`：最长 `60` 秒，写得更大按 `60` 秒计。

```text
a = type=http-response,pattern=^https://api\.example\.com/,timeout=60,script-path=a.js
```

#### <span class="concord-new-field">rule</span> {#timeout-rule}

HTTP 类、`rule`、`dns`：最长 `60` 秒，写得更大按 `60` 秒计。

```text
pick = type=rule,timeout=60,script-path=pick.js
```

#### <span class="concord-new-field">dns</span> {#timeout-dns}

HTTP 类、`rule`、`dns`：最长 `60` 秒，写得更大按 `60` 秒计。

```text
resolve = type=dns,timeout=60,script-path=resolve.js
```

#### <span class="concord-new-field">cron</span> {#timeout-cron}

`cron`、`event`、`generic`：最长 `3600` 秒，写得更大按 `3600` 秒计。

```text
daily = type=cron,cronexp="0 9 * * *",timeout=3600,script-path=daily.js
```

#### <span class="concord-new-field">event</span> {#timeout-event}

`cron`、`event`、`generic`：最长 `3600` 秒，写得更大按 `3600` 秒计。

```text
net = type=event,event-name=network-changed,timeout=3600,script-path=net.js
```

#### <span class="concord-new-field">generic</span> {#timeout-generic}

`cron`、`event`、`generic`：最长 `3600` 秒，写得更大按 `3600` 秒计。

```text
a = type=generic,timeout=3600,script-path=a.js
```

运行前的等待时间计入超时。

```text
slow = type=cron,cronexp="0 9 * * *",timeout=120,script-path=slow.js
```

## <span class="concord-new-field">argument</span> {#argument}

传给脚本的字符串参数，脚本以 `$argument` 读取。
含逗号的值以双引号包住。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

## <span class="concord-new-field">argument-json</span> {#argument-json}

传给脚本的 JSON 参数，脚本以 `$argument` 读取。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument-json="{\"region\":\"CN\"}"
```

### <span class="concord-new-field">类型</span> {#argument-json-types}

`$argument` 的类型与 JSON 一致：

- 对象
- 数组
- 数字
- 布尔
- 字符串

### <span class="concord-new-field">与 argument 都写</span> {#argument-json-with-argument}

与 `argument` 都写时，`$argument` 取 `argument-json` 的值。

### <span class="concord-new-field">argument-json=null</span> {#argument-json-null}

写 `argument-json=null` 时，`$argument` 不出现。

## <span class="concord-new-field">pattern</span> {#pattern}

HTTP 类脚本的 URL 正则，必填。

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

### <span class="concord-new-field">搜索匹配</span> {#pattern-search}

对完整 URL 做搜索匹配。`^` 与 `$` 是正则自身的锚点。

### <span class="concord-new-field">大小写</span> {#pattern-case}

区分大小写。`(?i)` 表示不区分大小写。

### <span class="concord-new-field">旧式行</span> {#pattern-legacy}

模块中的旧式行例外，见[旧式行](#legacy)。

## <span class="concord-new-field">request-head</span> {#request-head}

请求头的条件正则，可选。

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

### <span class="concord-new-field">命中条件</span> {#request-head-match}

`pattern` 与它都命中时该行运行。它匹配请求头文本。

### <span class="concord-new-field">不命中</span> {#request-head-no-match}

它不命中时，下一条脚本继续匹配。

### <span class="concord-new-field">两个 HTTP 类</span> {#request-head-http-types}

两个 HTTP 类都可写。`http-response` 中匹配的是原请求的请求头。

### <span class="concord-new-field">请求头文本</span> {#request-head-text}

```text
POST /api/list HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

请求头文本形如上例：请求行、`Host:` 行、其余头部逐行 `名称: 值`，行尾为 CRLF，最后一个空行。

## <span class="concord-new-field">response-head</span> {#response-head}

响应头的条件正则，可选，用于 `http-response`。

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

### <span class="concord-new-field">命中条件</span> {#response-head-match}

`pattern` 与它都命中时，该行运行。

### <span class="concord-new-field">响应头文本</span> {#response-head-text}

```text
HTTP/1.1 200 OK
Content-Type: application/json

```

响应头文本形如上例：状态行、头部逐行 `名称: 值`，行尾为 CRLF，最后一个空行。

## <span class="concord-new-field">requires-body</span> {#requires-body}

HTTP 类脚本的正文读取形式，默认 `false`。

#### <span class="concord-new-field">true</span> {#requires-body-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

等正文读完再运行。正文在 `$request.body` 或 `$response.body`。

##### <span class="concord-new-field">Content-Encoding</span> {#requires-body-encoding}

正文带 `Content-Encoding` 时，脚本读到的是解码后的正文。脚本未改动正文时，原编码原样发出。

#### <span class="concord-new-field">false</span> {#requires-body-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=false,script-path=clean.js
```

头部到达即运行。`$request.body` 与 `$response.body` 不出现。

### <span class="concord-new-field">取值写法</span> {#requires-body-spellings}

- `true`、`1`、`yes`
- `false`、`0`、`no`

以上写法不区分大小写，写空为 `false`。`binary-body-mode` 与 `full-header-mode` 同此。

### <span class="concord-new-field">正文为空</span> {#requires-body-empty}

正文为空时，即使写了 `true`，`body` 属性也不出现。

## <span class="concord-new-field">binary-body-mode</span> {#binary-body-mode}

HTTP 类脚本中 `body` 的形式，默认 `false`。与 `requires-body=true` 同用时，`body` 取下述形式。

#### <span class="concord-new-field">false</span> {#binary-body-mode-false}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=false,script-path=raw.js
```

`body` 是字符串。

#### <span class="concord-new-field">true</span> {#binary-body-mode-true}

```text
raw = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,binary-body-mode=true,script-path=raw.js
```

`body` 是 `ArrayBuffer`，用 `new Uint8Array($response.body)` 读取。返回正文也可给 `ArrayBuffer` 或其视图。

### <span class="concord-new-field">Quantumult X 模块行</span> {#binary-body-mode-quantumult-x}

Quantumult X 模块行中，`body` 是字符串，非 UTF-8 时为字节。另有 `bodyBytes`（`ArrayBuffer`）。

## <span class="concord-new-field">full-header-mode</span> {#full-header-mode}

HTTP 类脚本中 `headers` 的形式，默认 `false`。

#### <span class="concord-new-field">false</span> {#full-header-mode-false}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=false,script-path=clean.js
```

`headers` 是对象，键为规范形式的头部名，同名多值以 `, ` 连接。按名称读写不区分大小写。

#### <span class="concord-new-field">true</span> {#full-header-mode-true}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,full-header-mode=true,script-path=clean.js
```

`headers` 是 `{field, value}` 条目数组，按名称排序。同名多值各占一条。

### <span class="concord-new-field">$done 返回的 headers</span> {#full-header-mode-done}

两种形式下，`$done` 返回的 `headers` 都可写对象或条目数组。

### <span class="concord-new-field">trailers</span> {#full-header-mode-trailers}

响应尾部 `trailers` 同此形式。读过完整正文且存在时出现。

## <span class="concord-new-field">max-size</span> {#max-size}

脚本可读正文的上限，单位字节，默认值为 `limits.max-body-size`。
用于 HTTP 类，且在 `requires-body=true` 时起作用。

#### <span class="concord-new-field">0</span> {#max-size-0}

不写或写 `0`：上限为 `limits.max-body-size`。

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=0,script-path=big.js
```

#### <span class="concord-new-field">max-size=1048576</span> {#max-size-positive}

写正数：以该值为上限，但不超过 `limits.body-buffer`。

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=1048576,script-path=big.js
```

#### <span class="concord-new-field">-1</span> {#max-size-minus-1}

写 `-1`：取满 `limits.body-buffer`。

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

```text
big = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,max-size=-1,script-path=big.js
```

## <span class="concord-new-field">cronexp</span> {#cronexp}

`cron` 类脚本的运行时刻表达式，必填。含空格的值以双引号包住。

```text
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
daily = type=cron,cronexp="0 0 9 * * *",script-path=daily.js
```

五段：分 时 日 月 周。六段时首段为秒。

```text
daily = type=cron,cronexp="0,30 9-17 * * mon-fri",script-path=daily.js
daily = type=cron,cronexp="*/15 * * * *",script-path=daily.js
daily = type=cron,cronexp="0 9 ? * mon",script-path=daily.js
```

每段可写：

- `*`
- `?`
- 单值
- 逗号列表
- `a-b` 范围
- `/步长`

```text
daily = type=cron,cronexp="0 9 * jan mon",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 0",script-path=daily.js
daily = type=cron,cronexp="0 9 * * 7",script-path=daily.js
```

月可写 `jan` 至 `dec`，周可写 `sun` 至 `sat`；周的 `0` 与 `7` 都是周日。

```text
daily = type=cron,cronexp="0 9 1 * mon",script-path=daily.js
```

日与周都限定时，任一命中即运行。

运行时刻按设备本地时间。

```text
daily = type=cron,cronexp="0 9 * * mon-fri",script-path=daily.js
```

## <span class="concord-new-field">event-name</span> {#event-name}

`event` 类脚本运行的事件名，必填。

- `network-changed`
- `engine-started`
- `profile-reloaded`

```text
net = type=event,event-name=network-changed,script-path=net.js
```

## <span class="concord-new-field">tag</span> {#tag}

旧式行的名称。

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
```

### <span class="concord-new-field">命名行</span> {#tag-named-line}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js
```

命名行（`名称 = …`）的名称为等号左侧的文字。

### <span class="concord-new-field">旧式行不写 tag</span> {#tag-legacy-omitted}

不写时，名称为脚本文件名或类型后的值，见下。

#### <span class="concord-new-field">http-request</span> {#tag-legacy-http-request}

HTTP 类以脚本文件名作名称。

#### <span class="concord-new-field">http-response</span> {#tag-legacy-http-response}

HTTP 类以脚本文件名作名称。

#### <span class="concord-new-field">cron</span> {#tag-legacy-cron}

`cron` 类以脚本文件名作名称。

#### <span class="concord-new-field">event</span> {#tag-legacy-event}

`event` 类以脚本文件名作名称。

#### <span class="concord-new-field">generic</span> {#tag-legacy-generic}

`generic` 类以类型后的值作名称。值也没有时用文件名。

#### <span class="concord-new-field">rule</span> {#tag-legacy-rule}

`rule` 类以类型后的值作名称。值也没有时用文件名。

#### <span class="concord-new-field">dns</span> {#tag-legacy-dns}

`dns` 类以类型后的值作名称。值也没有时用文件名。

## <span class="concord-new-field">运行时 API</span> {#runtime}

### <span class="concord-new-field">全局变量</span> {#runtime-globals}

一次运行中设置的全局变量在下一次运行中不出现。

### <span class="concord-new-field">$done</span> {#runtime-done}

`$done(...)` 给出结果并结束本次运行。

### <span class="concord-new-field">return</span> {#runtime-return}

脚本顶层可写 `return`。

### <span class="concord-new-field">$request 与 $response</span> {#request-response}

#### <span class="concord-new-field">$request</span> {#request-object}

HTTP 类脚本的 `$request`。

##### <span class="concord-new-field">url</span> {#request-url}

完整 URL

```javascript
$request.url
```

##### <span class="concord-new-field">method</span> {#request-method}

请求方法

```javascript
$request.method
```

##### <span class="concord-new-field">headers</span> {#request-headers}

请求头，形式见 `full-header-mode`

```javascript
$request.headers
```

##### <span class="concord-new-field">id</span> {#request-id}

本次请求的标识

```javascript
$request.id
```

##### <span class="concord-new-field">scheme</span> {#request-scheme}

协议。

```javascript
$request.scheme
```

##### <span class="concord-new-field">path</span> {#request-path}

路径加查询串。

```javascript
$request.path
```

##### <span class="concord-new-field">body</span> {#request-body}

请求体，仅 `http-request` 且 `requires-body=true` 且正文非空时出现

```javascript
$request.body
```

#### <span class="concord-new-field">$response</span> {#response-object}

`http-response` 脚本的 `$response`。

##### <span class="concord-new-field">status</span> {#response-status}

状态码。

```javascript
$response.status
```

##### <span class="concord-new-field">statusCode</span> {#response-statuscode}

状态码，与 `status` 相同。

```javascript
$response.statusCode
```

##### <span class="concord-new-field">headers</span> {#response-headers}

响应头，形式见 `full-header-mode`

```javascript
$response.headers
```

##### <span class="concord-new-field">body</span> {#response-body}

响应体，仅 `requires-body=true` 且正文非空时出现

```javascript
$response.body
```

##### <span class="concord-new-field">trailers</span> {#response-trailers}

响应尾部，仅读过完整正文且存在时出现

```javascript
$response.trailers
```

#### <span class="concord-new-field">$request</span> {#rule-request}

`rule` 类的 `$request` 是连接信息对象。拿不到的项为 `null`。

##### <span class="concord-new-field">hostname</span> {#rule-hostname}

连接信息字段；拿不到时为 `null`。

```javascript
$request.hostname
```

##### <span class="concord-new-field">destPort</span> {#rule-destport}

连接信息字段；拿不到时为 `null`。

```javascript
$request.destPort
```

##### <span class="concord-new-field">protocol</span> {#rule-protocol}

连接信息字段；拿不到时为 `null`。

```javascript
$request.protocol
```

##### <span class="concord-new-field">sourceIP</span> {#rule-sourceip}

连接信息字段；拿不到时为 `null`。

```javascript
$request.sourceIP
```

##### <span class="concord-new-field">sourcePort</span> {#rule-sourceport}

连接信息字段；拿不到时为 `null`。

```javascript
$request.sourcePort
```

##### <span class="concord-new-field">listenPort</span> {#rule-listenport}

连接信息字段；拿不到时为 `null`。

```javascript
$request.listenPort
```

##### <span class="concord-new-field">processPath</span> {#rule-processpath}

连接信息字段；拿不到时为 `null`。

```javascript
$request.processPath
```

##### <span class="concord-new-field">userAgent</span> {#rule-useragent}

连接信息字段；拿不到时为 `null`。

```javascript
$request.userAgent
```

##### <span class="concord-new-field">url</span> {#rule-url}

连接信息字段；拿不到时为 `null`。

```javascript
$request.url
```

##### <span class="concord-new-field">dnsResult</span> {#rule-dnsresult}

连接信息字段；拿不到时为 `null`。

```javascript
$request.dnsResult
```

##### <span class="concord-new-field">v4Addresses</span> {#rule-v4addresses}

连接信息字段；拿不到时为 `null`。

```javascript
$request.dnsResult.v4Addresses
```

##### <span class="concord-new-field">v6Addresses</span> {#rule-v6addresses}

连接信息字段；拿不到时为 `null`。

```javascript
$request.dnsResult.v6Addresses
```

### <span class="concord-new-field">$done</span> {#done}

`$done(value)` 结束运行并给出结果，形式随类型。结果取第一次调用。

#### <span class="concord-new-field">正文形式</span> {#done-body-forms}

- 字符串
- `ArrayBuffer` 或其视图
- 对象，作为 JSON 正文

#### <span class="concord-new-field">非 HTTP 类</span> {#done-non-http}

非 HTTP 类以任意 JSON 值回答。

#### <span class="concord-new-field">所有类型都有的对象</span> {#done-common-objects}

所有类型脚本中都有以下对象：

- `$script`
- `$environment`
- `$argument`
- `console`
- `setTimeout`、`clearTimeout`
- `$persistentStore`
- `$notification.post`
- `$httpClient`
- `$utils.ungzip`
- `URL`、`URLSearchParams`
- `TextEncoder`、`TextDecoder`
- `btoa`、`atob`

#### <span class="concord-new-field">按类型出现的对象</span> {#done-type-objects}

- `$request`
- `$response`
- `$cronexp`
- `$event`
- `$trigger`，仅手动运行
- `$domain`，仅 `dns`

#### <span class="concord-new-field">http-request</span> {#done-http-request}

##### <span class="concord-new-field">$done({})</span> {#done-request-empty}

不改动，请求照常发出

```javascript
$done({})
```

##### <span class="concord-new-field">$done({url, headers, body})</span> {#done-request-object}

改 URL、请求头、请求体；`path` 可代替 `url` 只改路径

```javascript
$done({url, headers, body})
```

##### <span class="concord-new-field">$done("body")</span> {#done-request-body}

只改请求体

```javascript
$done("body")
```

##### <span class="concord-new-field">$done({response: {status, headers, body}})</span> {#done-request-response}

不发请求，直接以此响应回答；也可把 `status` 等直接写在顶层

```javascript
$done({response: {status, headers, body}})
```

##### <span class="concord-new-field">$done({abort: true})</span> {#done-request-abort}

中止请求

```javascript
$done({abort: true})
```

#### <span class="concord-new-field">http-response</span> {#done-http-response}

##### <span class="concord-new-field">$done({})</span> {#done-response-empty}

不改动，响应照常交给客户端

```javascript
$done({})
```

##### <span class="concord-new-field">$done({status, headers, body, trailers})</span> {#done-response-object}

改状态码、响应头、响应体、尾部；`status` 也可写 `"HTTP/1.1 404 Not Found"` 一类字符串

```javascript
$done({status, headers, body, trailers})
```

##### <span class="concord-new-field">$done("body")</span> {#done-response-body}

只改响应体

```javascript
$done("body")
```

##### <span class="concord-new-field">$done({abort: true})</span> {#done-response-abort}

中止响应

```javascript
$done({abort: true})
```

#### <span class="concord-new-field">rule</span> {#done-rule}

`{matched: true/false}`

```javascript
$done({matched: true})
```

#### <span class="concord-new-field">dns</span> {#done-dns}

```javascript
$done({address: "1.2.3.4"})
```

##### <span class="concord-new-field">address</span> {#done-dns-address}

`{address}` 给出一个地址。

##### <span class="concord-new-field">addresses</span> {#done-dns-addresses}

`{addresses: [...]}` 给出多个地址。

##### <span class="concord-new-field">ttl</span> {#done-dns-ttl}

可带 `ttl`，单位为秒。

##### <span class="concord-new-field">server</span> {#done-dns-server}

`{server}` 指定 DNS 服务器，形式为 IP 或 IP:端口。端口缺省 53。

##### <span class="concord-new-field">servers</span> {#done-dns-servers}

`{servers: [...]}` 指定多个 DNS 服务器，形式同 `server`。

#### <span class="concord-new-field">cron</span> {#done-cron}

任意值，手动运行时展示

```javascript
$done("ok")
```

#### <span class="concord-new-field">event</span> {#done-event}

任意值，手动运行时展示

```javascript
$done("ok")
```

#### <span class="concord-new-field">generic</span> {#done-generic}

任意值，手动运行时展示

```javascript
$done("ok")
```

### <span class="concord-new-field">$script</span> {#runtime-script}

`{name, type, startTime, sessionID, binaryBodyMode}`；`startTime` 为开始时刻的 Unix 秒

```javascript
$script.name
```

### <span class="concord-new-field">$environment</span> {#environment}

`{system, 'surge-version', 'surge-build', language, 'device-model'}`

```javascript
$environment.system
```

### <span class="concord-new-field">$argument</span> {#runtime-argument}

该行 `argument` 或 `argument-json` 的值；`argument-json=null` 时不出现

```javascript
$argument
```

### <span class="concord-new-field">console</span> {#console}

`log/info/debug/warn/error`；手动运行时保留至多 200 行

```javascript
console.log($script.name)
```

### <span class="concord-new-field">setTimeout</span> {#settimeout}

定时回调

```javascript
setTimeout(() => {}, 1000)
```

### <span class="concord-new-field">clearTimeout</span> {#cleartimeout}

定时回调

```javascript
clearTimeout(timer)
```

### <span class="concord-new-field">$persistentStore</span> {#persistentstore}

持久键值。

#### <span class="concord-new-field">$persistentStore.read(key)</span> {#persistentstore-read}

```javascript
$persistentStore.read("key")
```

读字符串。没有时返回 `null`。

#### <span class="concord-new-field">$persistentStore.write(value, key)</span> {#persistentstore-write}

```javascript
$persistentStore.write("value", "key")
```

写字符串。`value` 为 `null` 时删除。

#### <span class="concord-new-field">不给 key</span> {#persistentstore-no-key}

不给 `key` 时以脚本名作键。

#### <span class="concord-new-field">上限</span> {#persistentstore-limits}

总量上限 8 MiB。单值上限 4 MiB。

### <span class="concord-new-field">$notification.post</span> {#notification-post}

发通知。

```javascript
$notification.post("title", "subtitle", "body")
```

#### <span class="concord-new-field">options 为 URL 字符串</span> {#notification-options-url}

`options` 可给 URL 字符串。

#### <span class="concord-new-field">options 为对象</span> {#notification-options-object}

`options` 可给含以下键的对象：

- `url`
- `open-url`
- `openUrl`

### <span class="concord-new-field">$httpClient</span> {#apis}

脚本自己发 HTTP 请求。

```javascript
$httpClient.get("https://api.example.com/", (error, response, body) => {})
```

#### <span class="concord-new-field">方法</span> {#httpclient-methods}

- `$httpClient.get`
- `$httpClient.post`
- `$httpClient.put`
- `$httpClient.delete`
- `$httpClient.head`
- `$httpClient.options`
- `$httpClient.patch`

以上方法形式均为 `(options, callback)`。

#### <span class="concord-new-field">options 为 URL 字符串</span> {#httpclient-options-url}

`options` 是 URL 字符串。

#### <span class="concord-new-field">options 为对象</span> {#httpclient-options-object}

`options` 是含以下键的对象：

- `url`
- `headers`
- `body`
- `timeout`
- `'auto-redirect'`
- `'binary-mode'`
- `insecure`

#### <span class="concord-new-field">body 为对象</span> {#httpclient-body-object}

`body` 给对象时以 JSON 形式发送。

#### <span class="concord-new-field">callback</span> {#httpclient-callback}

回调为 `callback(error, response, body)`。`response` 含 `status`、`statusCode` 与 `headers`。

#### <span class="concord-new-field">binary-mode</span> {#httpclient-binary-mode}

`'binary-mode'` 为真时 `body` 是 `Uint8Array`。否则是字符串。

#### <span class="concord-new-field">重定向</span> {#httpclient-redirects}

至多跟随 20 次重定向。

#### <span class="concord-new-field">timeout</span> {#httpclient-timeout}

`timeout` 缺省 5 秒。小于 300 按秒计，300 及以上按毫秒计。

### <span class="concord-new-field">$utils.ungzip</span> {#utils-ungzip}

解 gzip 字节

```javascript
$utils.ungzip(data)
```

### <span class="concord-new-field">URL</span> {#url-object}

网址解析与查询参数

```javascript
new URL("https://api.example.com/")
```

### <span class="concord-new-field">URLSearchParams</span> {#urlsearchparams}

网址解析与查询参数

```javascript
new URLSearchParams("a=1")
```

### <span class="concord-new-field">TextEncoder</span> {#textencoder}

UTF-8 编解码

```javascript
new TextEncoder()
```

### <span class="concord-new-field">TextDecoder</span> {#textdecoder}

UTF-8 编解码

```javascript
new TextDecoder()
```

### <span class="concord-new-field">btoa</span> {#btoa}

Base64 编解码

```javascript
btoa("text")
```

### <span class="concord-new-field">atob</span> {#atob}

Base64 编解码

```javascript
atob("dGV4dA==")
```

### <span class="concord-new-field">Quantumult X 兼容对象</span> {#quantumult}

脚本中写有以下任一形式时，脚本中另有 Quantumult X 形式的对象：

- `$task.fetch`
- `$prefs.`
- `$notify(`

同时未写以下形式：

- `$httpClient`
- `$persistentStore`
- `$notification`

#### <span class="concord-new-field">$task.fetch</span> {#task-fetch}

```javascript
$task.fetch("https://api.example.com/")
```

`$task.fetch(request)` 返回 Promise。

##### <span class="concord-new-field">结果</span> {#task-fetch-result}

结果含：

- `statusCode`
- `headers`
- `body`
- `bodyBytes`

##### <span class="concord-new-field">opts</span> {#task-fetch-opts}

- `opts.redirection`
- `opts['skip-cert-verify']`

以上选项生效。

#### <span class="concord-new-field">$prefs.valueForKey</span> {#prefs-valueforkey}

```javascript
$prefs.valueForKey("key")
```

同 `$persistentStore` 的读。读不到时返回 `undefined`。

#### <span class="concord-new-field">$prefs.setValueForKey</span> {#prefs-setvalueforkey}

```javascript
$prefs.setValueForKey("key")
```

同 `$persistentStore` 的写。

#### <span class="concord-new-field">$prefs.removeValueForKey</span> {#prefs-removevalueforkey}

```javascript
$prefs.removeValueForKey("key")
```

同 `$persistentStore` 的删除。

#### <span class="concord-new-field">$notify</span> {#notify}

`$notify(title, subtitle, message, options)`：同 `$notification.post`。

```javascript
$notify("title", "subtitle", "message")
```

## <span class="concord-new-field">旧式行</span> {#legacy}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true
cron 0 9 * * * script-path=daily.js,tag=daily
network-changed script-path=net.js,tag=net
```

Loon 旧式行的形式为：类型写在行首，其后是该类型的值，再跟逗号分隔的参数。`tag` 给出名称，参数与命名行相同。

### <span class="concord-new-field">HTTP 类的值</span> {#legacy-http-value}

HTTP 类的值是 `pattern`。

### <span class="concord-new-field">cron 的值</span> {#legacy-cron-value}

`cron` 的多段值共同构成 `cronexp`。

### <span class="concord-new-field">event 的值</span> {#legacy-event-value}

`event` 的值是事件名。

### <span class="concord-new-field">network-changed</span> {#legacy-network-changed}

```text
network-changed script-path=net.js,tag=net
```

行首 `network-changed` 等同 `event` 类的 `network-changed` 事件。

### <span class="concord-new-field">URL 正则大小写</span> {#legacy-pattern-case}

```text
http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean
```

模块中的旧式 HTTP 行，URL 正则不区分大小写。配置自身的旧式行，URL 正则区分大小写。
