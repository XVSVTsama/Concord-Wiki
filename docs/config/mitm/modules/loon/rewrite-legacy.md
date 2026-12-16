# <span class="concord-new-title">复写（旧版语法）</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite-legacy}

旧式行的顺序为 URL 正则、动作、值，字段之间以空格或制表符分隔：

```text
<URL 正则> [-|_] <动作> <值…>
```

### <span class="concord-new-title">"hello world"</span> {#double-quotes}

```text
^https://api\.example\.com/config mock-response-body data="hello world"
```

双引号括起的内容是一个字段，其中的 `\"` 表示字面引号。

### <span class="concord-new-title">'hello world'</span> {#single-quotes}

```text
^https://api\.example\.com/config mock-response-body data='hello world'
```

字段开头或等号后的单引号括起内容；其余位置的单引号是普通字符。

### <span class="concord-new-title">- / _</span> {#separator}

```text
^https://api\.example\.com/ - reject
^https://api\.example\.com/ _ REJECT
```

正则与动作之间的 `-` 或 `_` 是可选分隔符。动作名不区分大小写。

## <span class="concord-new-field">拒绝类动作</span>

拒绝类动作无值，命中即应答，不再向上游发送。

### <span class="concord-new-title">reject</span> {#reject}

```text
^https://ads\.example\.com/ reject
```

`reject` 无值。URL 命中正则时拒绝请求，不向上游发送，
也不产生 HTTP 应答正文。

### <span class="concord-new-title">reject-drop</span> {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

`reject-drop` 无值，应答同 `reject`：拒绝请求，
不向上游发送。

### <span class="concord-new-title">reject-no-drop</span> {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

`reject-no-drop` 无值，应答同 `reject`：拒绝请求，
不向上游发送。

### <span class="concord-new-title">reject-200</span> {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

`reject-200` 无值。命中时以 200 与空正文应答，
不向上游发送。

### <span class="concord-new-title">reject-img</span> {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

`reject-img` 无值。命中时以 1×1 GIF 应答，
不向上游发送。

### <span class="concord-new-title">reject-tinygif</span> {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

`reject-tinygif` 无值，应答同 `reject-img`：
1×1 GIF，不向上游发送。

### <span class="concord-new-title">reject-dict</span> {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

`reject-dict` 无值。命中时以 `{}` 应答，
不向上游发送。

### <span class="concord-new-title">reject-array</span> {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

`reject-array` 无值。命中时以 `[]` 应答，
不向上游发送。

### <span class="concord-new-title">reject-video</span> {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

`reject-video` 无值。命中时以 200 应答，正文为空，
内容类型是 `video/mp4`，不向上游发送。

## <span class="concord-new-field">改写 URL</span>

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1 302</span> {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

动作写在目标之后，含义相同，整行仍是正则、目标、动作三段。目标串中的
`$1` 等是 URL 正则的捕获组。

### <span class="concord-new-title">^https://old\.example\.com/(.*) https://new.example.com/$1</span> {#target-only}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
```

只写目标，效果同 `header`。目标串中的 `$1` 等是 URL 正则的捕获组。

### <span class="concord-new-title">302</span> {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
```

`302` 之后是重定向目标。命中时以 302 应答， `Location`
是目标串，捕获组在目标串中展开。请求不按原 URL 向上游发送。

#### <span class="concord-new-title">动作在目标之后</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

动作写在目标之后时写成 `<正则> <目标> 302`，含义相同。

### <span class="concord-new-title">307</span> {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

`307` 之后是重定向目标，含义同 `302`，
状态码是 307。动作写在目标之后时写成
`<正则> <目标> 307`。

### <span class="concord-new-title">header</span> {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
```

`header` 之后是改写后的请求 URL。命中时请求 URL 改为目标串，
捕获组在目标串中展开，请求按新 URL 继续发送。

#### <span class="concord-new-title">动作在目标之后</span>

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
```

只写目标、不写动作时效果相同。动作写在目标之后时写成
`<正则> <目标> header`。

### <span class="concord-new-title">url</span> {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

`url` 之后写动作与替换 URL。

#### <span class="concord-new-title">url 形式</span>

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

写法与效果同
[重写行](../../rewrite.md#url-rewrite)的
`url` 形式。整行按该形式读取。

## <span class="concord-new-field">头部动作</span>

头部动作一行可写多组，每组按其写法顺序依次作用于同一消息头。

### <span class="concord-new-title">request-</span> {#request-prefix}

```text
^https://api\.example\.com/ request-header-add X-Env prod
```

`request-` 前缀的动作改请求头。

### <span class="concord-new-title">response-</span> {#response-prefix}

```text
^https://api\.example\.com/ response-header-add X-Env prod
```

`response-` 前缀的动作改响应头。

### <span class="concord-new-title">无前缀</span> {#no-prefix}

```text
^https://api\.example\.com/ header-add X-Env prod
```

不带前缀的动作改请求头。

### <span class="concord-new-title">header-add</span> {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

`header-add` 每组写 `<名> <值>`，一行可写多组。命中时向
消息头添加这些头部。`request-` 前缀改请求头，
`response-` 前缀改响应头，不带前缀改请求头。

#### <span class="concord-new-title">同名头部</span>

```text
^https://api\.example\.com/ header-add X-Env prod
```

同名头部已存在时，新值与原值并存。

### <span class="concord-new-title">header-replace</span> {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

`header-replace` 每组写 `<名> <值>`，一行可写多组。
命中时该名头部的值替换为给出的值。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-header-replace Server concord
^https://api\.example\.com/ response-header-replace Server concord
^https://api\.example\.com/ header-replace Server concord
```

前缀决定改请求头还是响应头，不带前缀改请求头。

### <span class="concord-new-title">header-del</span> {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

`header-del` 每组写一个 `<名>`，一行可写多个名。命中时删除
这些头部。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-header-del Server
^https://api\.example\.com/ response-header-del Server
^https://api\.example\.com/ header-del Server
```

前缀决定改请求头还是响应头， 不带前缀改请求头。

### <span class="concord-new-title">header-replace-regex</span> {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

`header-replace-regex` 每组写
`<名> <正则> <替换>`， 一行可写多组。命中时对该名头部的值做正则替
换， 替换串中的 `$1` 等是该正则的捕获组。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-header-replace-regex Server nginx concord
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
^https://api\.example\.com/ header-replace-regex Server nginx concord
```

前缀决定改请求头还是响应头，不带前缀改请求头。

## <span class="concord-new-field">正文动作</span>

正文动作多对、多路径在一行中按书写顺序依次作用于同一正文。

### <span class="concord-new-title">request-</span> {#request-body-prefix}

```text
^https://api\.example\.com/ request-body-json-del data.ads
```

`request-` 前缀的动作改请求正文。

### <span class="concord-new-title">response-</span> {#response-body-prefix}

```text
^https://api\.example\.com/ response-body-json-del data.ads
```

`response-` 前缀的动作改响应正文。

### <span class="concord-new-title">无前缀</span> {#no-body-prefix}

```text
^https://api\.example\.com/ body-json-del data.ads
```

不带前缀的动作改请求正文。

### <span class="concord-new-title">data.ads[0]</span> {#key-path}

```text
^https://api\.example\.com/ response-body-json-add data.ads[0] true $.data.level 3
```

键路径点分写，`[n]` 是数组项，可带 `$` 前缀，如
`data.ads[0]`、`$.data.ads`。

#### <span class="concord-new-title">值</span>

```text
^https://api\.example\.com/ response-body-json-add data.level 3
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.note "text"
```

值是 JSON 值：

- 数字
- 布尔
- `null`
- 对象
- 数组
- 引号字符串

非 JSON 文本是字符串值。

#### <span class="concord-new-title">\x20</span>

```text
^https://api\.example\.com/ response-body-json-add data.note hello\x20world
```

字符串中的 `\x20` 表示空格。

### <span class="concord-new-title">body-replace-regex</span> {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

`body-replace-regex` 成对写 `<正则> <替换>`，可
多对。命中时对正文依次做每对正则替换，替换串中的 `$1` 等是该对正则的捕
获组。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
^https://api\.example\.com/ body-replace-regex "ad":true "ad":false
```

前缀决定改请求正文还是响应正文， 不带前缀改请求正文。

### <span class="concord-new-title">body-json-jq</span> {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

`body-json-jq` 之后是 jq 表达式，取动作之后到行尾的余下文
本，可含空格。首尾成对的单引号或双引号不属于表达式。

#### <span class="concord-new-title">命中时</span>

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

命中时以该表达式变换 JSON 正文。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-body-json-jq del(.data.ads)
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
^https://api\.example\.com/ body-json-jq del(.data.ads)
```

前缀决定改请求正文还是响应正文，不带前缀改请求正文。

### <span class="concord-new-title">body-json-add</span> {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

`body-json-add` 成对写 `<键路径> <值>`，可多对。命中
时把值写入各键路径，路径不存在也写入， 已有值被新值覆盖。

#### <span class="concord-new-title">值</span>

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

值是 JSON 值，非 JSON 文本是字符串值。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ body-json-add data.vip true
```

前缀决定改请求正文还是响应正文。

### <span class="concord-new-title">body-json-replace</span> {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

`body-json-replace` 成对写 `<键路径> <值>`，可多
对。命中时把值写入各键路径。路径不存在或当前值为 `null` 时该对不写入，
其余对照常。

#### <span class="concord-new-title">值</span>

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

值是 JSON 值，非 JSON 文本是字符串值。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-body-json-replace data.vip true
^https://api\.example\.com/ response-body-json-replace data.vip true
^https://api\.example\.com/ body-json-replace data.vip true
```

前缀决定改请求正文还是响应正文。

### <span class="concord-new-title">body-json-del</span> {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

`body-json-del` 写一个或多个键路径。命中时删除这些路径。

#### <span class="concord-new-title">前缀</span>

```text
^https://api\.example\.com/ request-body-json-del data.ads
^https://api\.example\.com/ response-body-json-del data.ads
^https://api\.example\.com/ body-json-del data.ads
```

前缀决定改请求正文还是响应正文，不带前缀改请求正文。

## <span class="concord-new-field">mock 正文</span>

`mock-request-body` 把数据作为请求体发往上游，
`mock-response-body` 直接以数据应答。动作之后是 `键=值` 参数，
参数名不区分大小写，重复时后者生效。

### <span class="concord-new-title">mock-request-body</span> {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

`mock-request-body` 之后是 `键=值` 参数。命中时参数
给出的正文作为请求体发往上游，内容类型由 `data-type` 决定。

#### <span class="concord-new-title">status-code</span>

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

`status-code` 不参与请求 mock。

### <span class="concord-new-title">mock-response-body</span> {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`mock-response-body` 之后是 `键=值` 参数。命中时直接
以参数给出的正文应答，不向上游发送；状态码由
`status-code` 决定，内容类型由 `data-type` 决定。

### <span class="concord-new-title">data-type</span> {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` 是正文的内容类型，不区分大小写， 缺省 `text`。

#### <span class="concord-new-title">可选值</span>

可选值：

- `json`
- `text`
- `text/event-stream`
- `css`
- `html`
- `javascript`
- `plain`
- `png`
- `gif`
- `jpeg`
- `tiff`
- `svg`
- `mp4`
- `form-data`

各对应一种 `Content-Type`，如 `json` 对应
`application/json`，`text` 与 `plain` 对应
`text/plain; charset=utf-8`。

### <span class="concord-new-title">data</span> {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
```

`data` 是正文数据，缺省为空。

#### <span class="concord-new-title">含空格</span>

```text
^https://api\.example\.com/config mock-response-body data-type=text data="hello world"
```

含空格的数据以双引号括起整个字段，如
`data="hello world"`。

#### <span class="concord-new-title">data-path</span>

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

给出 `data-path` 时正文是文件内容，`data` 不参与。

### <span class="concord-new-title">data-path</span> {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
```

`data-path` 是文件路径，缺省无。给出时正文是该文件的内容，优先于
`data`。

#### <span class="concord-new-title">mock-data-is-base64=true</span>

```text
^https://api\.example\.com/logo mock-response-body data-type=png data-path=logo.txt mock-data-is-base64=true
```

与 `mock-data-is-base64=true` 同写时，文件内容是
base64 编码的正文。

### <span class="concord-new-title">mock-data-is-base64</span> {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

`mock-data-is-base64` 取 `true` 时，`data`（或
`data-path` 的文件内容）是 base64 编码的正文，
解码后是实际正文；其他值与否对应。省略时为否。

### <span class="concord-new-title">status-code</span> {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` 是 `mock-response-body` 的应答状态码，
取 200–599，缺省 200。`mock-request-body` 中该参数
不参与。
