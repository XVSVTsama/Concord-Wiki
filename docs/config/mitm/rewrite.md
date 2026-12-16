---
description: "Concord MITM 重写行：url-rewrite、header-rewrite、body-rewrite、map-local 与 request-body-mock 语法。"
---

# <span class="concord-new-title">重写行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

`mitm.url-rewrite` 中的以下一行将广告接口的响应换成空 JSON 对象：

```text
^https://ads\.example\.com/ reject-dict
```

HTTPS 主机位于 [`hostname`](index.md#hostname)，设备信任 CA。明文 HTTP 不解密。

## <span class="concord-new-field">列表与执行</span> {#lists-and-execution}

### <span class="concord-new-field">五个列表</span> {#five-lists}

- `url-rewrite`
- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`

五类重写分别位于 `mitm` 的五个列表，一行一条。

### <span class="concord-new-field">空行与注释行</span> {#blank-and-comment-lines}

```text
# comment

```

列表可含空行与以 `#` 开头的注释行。

### <span class="concord-new-field">执行顺序</span> {#execution-order}

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**

**响应头重写 → 响应体重写 → 响应脚本**

请求与响应分别按以上顺序经过各阶段。

### <span class="concord-new-field">第一条命中</span> {#first-match}

- `url-rewrite`
- `map-local`
- `request-body-mock`

以上三类只执行第一条命中的行。

### <span class="concord-new-field">全部执行</span> {#all-matches}

- `header-rewrite`
- `body-rewrite`

以上两类按列表顺序全部执行。后面的行看到前面改过的内容。

## <span class="concord-new-field">通用语法</span> {#通用语法}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

字段之间以空格或制表符分隔。

```text
http-response ^https://api\.example\.com/ "a b" "c d"
```

双引号括起的片段是一个字段，可含空格，引号本身去掉。

```text
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
```

引号内只有 `\"` 转义为 `"`，其余反斜杠原样保留，正则中可直接写 `\d`。

```text
^https://api\.example\.com/config data-type=json data="{"k":1}"
```

`data="…"` 写法中，`=` 后的引号值可含空格，值内部的引号保留，JSON 写作 `data="{"k":1}"`。

```text
^https://ads\.example\.com/ reject-dict
```

URL 正则命中完整 URL 中的任一段时，该行即命中；`^` 将命中位置限定在开头。

```text
^(?i)https://ads\.example\.com/ reject-dict
```

正则默认区分大小写。`(?i)` 表示不区分大小写。

URL 替换、头部正则替换、整头替换和正文正则替换使用以下引用：

### <span class="concord-new-field">$1</span> {#ref-1}

第 1 个捕获组；组未参与匹配时为空。

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

### <span class="concord-new-field">$2</span> {#ref-2}

第 2 个捕获组；组未参与匹配时为空。

```text
^https://old\.example\.com/([^/]+)/(.*)$ https://new.example.com/$2 header
```

### <span class="concord-new-field">${host}</span> {#ref-name}

命名捕获组 `(?<host>…)` 的内容

```text
^https://(?<host>[^.]+)\.example\.com/ https://example.com/${host} header
```

### <span class="concord-new-field">$&</span> {#ref-amp}

整个命中文本。

```text
^https://api\.example\.com/.*$ https://new.example.com/$& header
```

### <span class="concord-new-field">$0</span> {#ref-0}

整个命中文本。

```text
^https://api\.example\.com/.*$ https://new.example.com/$0 header
```

### <span class="concord-new-field">$`</span> {#ref-backtick}

命中之前的文本

```text
^https://api\.example\.com/.*$ https://new.example.com/$` header
```

### <span class="concord-new-field">$'</span> {#ref-quote}

命中之后的文本

```text
^https://api\.example\.com/.*$ https://new.example.com/$' header
```

### <span class="concord-new-field">$_</span> {#ref-underscore}

整个被替换的文本

```text
^https://api\.example\.com/.*$ https://new.example.com/$_ header
```

### <span class="concord-new-field">$$</span> {#ref-dollar}

字面 `$`

```text
^https://api\.example\.com/ https://new.example.com/$$ header
```

## <span class="concord-new-field">头部条件</span> {#头部条件}

以下行在 URL 正则后、动作前带头部条件：

- `header-rewrite`
- `body-rewrite`
- `map-local`
- `request-body-mock`
- HTTP 脚本

`url-rewrite` 的对应形式为 `url-and-header`。

### <span class="concord-new-field">request-head</span> {#request-head}

请求类与响应类规则均可带；按请求头文本判定。

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

### <span class="concord-new-field">response-head</span> {#response-head}

响应类规则可带；按响应头文本判定。

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

### <span class="concord-new-field">两个条件同时出现</span> {#both-head-conditions}

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

两个条件可同时出现，两者都命中时执行。每种条件至多出现一次，条件名不区分大小写。

上例在请求带 `X-App-Version: 2.x`、且响应状态为 200 时，给响应加 `X-Seen: yes`。

### <span class="concord-new-field">头部文本</span> {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

头部条件按以上形式的文本判定。第一行是请求行或状态行，其后每行一个 `Name: value`，行尾 CRLF，末尾一个空行。

#### <span class="concord-new-field">请求行</span> {#head-text-request-line}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
```

请求行只含方法、路径与版本，不含主机。主机在紧随其后的 `Host:` 行。

#### <span class="concord-new-field">状态行</span> {#head-text-status-line}

```text
HTTP/1.1 404 Not Found
```

响应头部文本的第一行是状态行。

#### <span class="concord-new-field">头部名形式</span> {#head-text-header-names}

```text
Content-Type: application/json
```

该文本中的头部名呈首字母大写形式，如 `Content-Type`。

### <span class="concord-new-field">判定时刻</span> {#head-condition-timing}

同一阶段内，各行的头部条件均按该阶段开始时的头部判定。该阶段内先执行的重写不改变后续行头部条件所依据的头部。

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

第一行改写 URL 后继续发送；第二行返回 307 重定向；
第三行直接返回 1×1 GIF，不访问上游。

只执行第一条命中的行。动作名只认小写。

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1
```

缺省动作 `header`，改写 URL 后继续发送

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

同上，动作写在替换 URL 后

```text
^https://ads\.example\.com/ reject-dict
```

拒绝类动作，不带替换 URL

```text
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
```

`_` 是替换 URL 的占位，效果同上

```text
^https://api\.example\.com/config url reject-dict
```

动作写在 `url` 后

```text
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

URL 与请求头文本两者都命中时执行

### <span class="concord-new-field">替换范围</span> {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

替换 URL 只替换命中的那一段，未命中的前后部分保留。替换可引用捕获组。

### <span class="concord-new-field">带替换 URL 的动作</span> {#url-rewrite-with-replacement}

- `header`
- `302`
- `307`

以上动作带替换 URL。替换 URL 必填且不为 `_`。

### <span class="concord-new-field">拒绝类动作</span> {#url-rewrite-reject-actions}

```text
^https://tracker\.example\.com/ _ reject
```

拒绝类动作不带替换 URL。

### <span class="concord-new-field">header 之后</span> {#after-header-action}

`header` 改写后，Map Local 按新 URL 判定命中。`url-rewrite` 不再执行。

### <span class="concord-new-field">拒绝与重定向之后</span> {#after-reject-or-redirect}

拒绝与重定向直接应答。Map Local 与后续阶段不再执行。

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

### <span class="concord-new-field">header</span> {#header}

改写请求 URL 后继续发送，不通知客户端

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

### <span class="concord-new-field">302</span> {#302}

以 302 应答，`Location` 为替换 URL，空正文

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

### <span class="concord-new-field">307</span> {#307}

以 307 应答，其余同 `302`

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

### <span class="concord-new-field">reject</span> {#reject}

以 404 空响应应答，不发往上游

```text
^https://tracker\.example\.com/ _ reject
```

### <span class="concord-new-field">reject-200</span> {#reject-200}

以 200 空响应应答

```text
^https://api\.example\.com/ _ reject-200
```

### <span class="concord-new-field">reject-img</span> {#reject-img}

以 200 应答 1×1 GIF，`Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-img
```

### <span class="concord-new-field">reject-tinygif</span> {#reject-tinygif}

以 200 应答 1×1 GIF，`Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-tinygif
```

### <span class="concord-new-field">reject-dict</span> {#reject-dict}

以 200 应答 `{}`，`Content-Type: application/json`

```text
^https://ads\.example\.com/ reject-dict
```

### <span class="concord-new-field">reject-array</span> {#reject-array}

以 200 应答 `[]`，`Content-Type: application/json`

```text
^https://ads\.example\.com/list reject-array
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

以下两行分别为请求添加 `X-Client: concord`、删除响应中的 `X-Powered-By`：

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

### <span class="concord-new-field">方向前缀</span> {#header-rewrite-direction}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

方向前缀缺省为 `http-request`。前缀与动作名不区分大小写。

### <span class="concord-new-field">执行顺序</span> {#header-rewrite-order}

命中的行全部按列表顺序执行。后面的行看到前面改过的头部。

### <span class="concord-new-field">值取行尾余下文本</span> {#header-rewrite-value-to-end}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

`header-add` 与 `header-replace` 的值取行尾余下全部文本，可含空格。

### <span class="concord-new-field">正则替换</span> {#header-rewrite-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

正则替换可引用捕获组。`header-replace-regex` 的目标头部不存在或没有命中时，头部保持不变。

### <span class="concord-new-field">头部名大小写</span> {#header-rewrite-name-case}

头部动作按名称查找头部时不区分大小写。

### <span class="concord-new-field">整头替换</span> {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

整头替换后，请求的方法与路径、响应的状态码可与原值不同，路径以 `/` 开头。目标主机仍为原主机。

### <span class="concord-new-field">header-add</span> {#header-add}

追加一个头部。已有同名头部时并存，不覆盖

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

### <span class="concord-new-field">header-replace</span> {#header-replace}

把同名头部的全部值换成这一个。原本没有该头部时头部保持不变

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

### <span class="concord-new-field">header-del</span> {#header-del}

删除同名头部的全部值。原本没有时头部保持不变

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

### <span class="concord-new-field">header-replace-regex</span> {#header-replace-regex}

对同名头部的每个值做正则替换，值内全部命中都换

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

### <span class="concord-new-field">header-text-replace</span> {#header-text-replace}

对整个头部文本做正则替换，全部命中都换，可改方法、路径、状态码与头部

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

以下一行将响应 JSON 的 `vip` 设为 `true`、`level` 设为 `9`：

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

### <span class="concord-new-field">方向前缀</span> {#body-rewrite-direction}

方向前缀必填。

### <span class="concord-new-field">执行顺序</span> {#body-rewrite-order}

命中的行全部按列表顺序执行。后面的行看到前面改过的正文。

### <span class="concord-new-field">压缩正文</span> {#body-rewrite-compressed}

压缩正文以解码后的文本参与命中判定与改写。改写后的正文为 UTF-8 文本，不带 `Content-Encoding`。

### <span class="concord-new-field">正则形式</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

#### <span class="concord-new-field">成对出现</span> {#body-regex-pairs}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
```

正文正则与替换成对出现，可有多对。按顺序逐对执行，后一对看到前一对的结果。

#### <span class="concord-new-field">^ 与 $</span> {#body-regex-line-anchors}

`^`、`$` 分别命中每行行首与行尾。

#### <span class="concord-new-field">. 与 (?s)</span> {#body-regex-dot}

`.` 不跨行。`(?s)` 表示跨行。

#### <span class="concord-new-field">全部命中</span> {#body-regex-all-matches}

正文内全部命中都换。替换可引用捕获组。

#### <span class="concord-new-field">含空格的正则与替换</span> {#body-regex-quoting}

含空格的正则或替换以双引号括起。

### <span class="concord-new-field">jq 形式</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

#### <span class="concord-new-field">表达式取行尾余下文本</span> {#body-jq-expression}

jq 表达式取行尾余下全部文本，可含空格与引号。整体被一对引号括起时，引号去掉。

#### <span class="concord-new-field">单个 JSON 值</span> {#body-jq-single-value}

正文为单个 JSON 值。表达式给出的第一个值成为新正文。

#### <span class="concord-new-field">empty</span> {#body-jq-empty}

```text
http-response-jq ^https://api\.example\.com/ empty
```

表达式无输出，如 `empty`，正文保持原样。

#### <span class="concord-new-field">嵌套层数与时限</span> {#body-jq-limits}

正文 JSON 嵌套层数上限为 128 层。整阶段时限为 5 秒。

## <span class="concord-new-field">map-local</span> {#map-local}

以下一行给配置接口返回固定 JSON：

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

只执行第一条命中的行，请求不发往上游。

```text
^https://api\.example\.com/config request-head "(?i)^X-App-Version: 2\." data-type=json data="{"maintenance":false}" status-code=200 header="X-Source: local"
```

### <span class="concord-new-field">参数形式</span> {#map-local-parameter-form}

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

参数取 `data-type=json` 一类形式。参数顺序任意，参数名不区分大小写。

### <span class="concord-new-field">同一参数出现多次</span> {#map-local-duplicate-parameter}

同一参数出现多次时，最终生效的是最后一个。

### <span class="concord-new-field">data-type</span> {#data-type}

`text`、`json`、`base64`、`tiny-gif`、`file`，只认小写；缺省 `file`

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

#### <span class="concord-new-field">text</span> {#data-type-text}

文本正文原样应答。缺省 `Content-Type`：`text/plain; charset=utf-8`。

```text
^https://api\.example\.com/notice data-type=text data="hello world"
```

#### <span class="concord-new-field">json</span> {#data-type-json}

文本正文原样应答。缺省 `Content-Type`：`application/json`。

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

#### <span class="concord-new-field">base64</span> {#data-type-base64}

base64 编码的正文，解码后应答。缺省 `Content-Type`：`application/octet-stream`。

```text
^https://api\.example\.com/blob data-type=base64 data=aGVsbG8=
```

#### <span class="concord-new-field">tiny-gif</span> {#data-type-tiny-gif}

`data` 不影响应答，固定应答 1×1 GIF。缺省 `Content-Type`：`image/gif`。

```text
^https://ads\.example\.com/banner data-type=tiny-gif
```

#### <span class="concord-new-field">file</span> {#data-type-file}

资源目录（主目录下 `mitm/resources/`）中的文件名。缺省 `Content-Type`：随扩展名而定，其他扩展名为 `application/octet-stream`。

```text
^https://cdn\.example\.com/app\.js data=app.js
```

按扩展名确定的缺省 `Content-Type` 覆盖以下扩展名：

- `avif`
- `css`
- `gif`
- `htm`、`html`
- `jpeg`、`jpg`
- `js`、`mjs`
- `json`
- `pdf`
- `png`
- `svg`
- `wasm`
- `webp`
- `xml`
- `txt`

### <span class="concord-new-field">data</span> {#data}

正文数据，含义随 `data-type` 而定。`tiny-gif` 时该参数不影响应答，可省略；其余缺省为空

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}"
```

### <span class="concord-new-field">status-code</span> {#status-code}

200–999 的整数，缺省 200

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

### <span class="concord-new-field">header</span> {#map-local-header}

应答头部。未给出 `Content-Type` 时，用 `data-type` 的缺省值

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
```

`header` 有两种写法：

```text
^https://api\.example\.com/notice data-type=text data="hello world" header="Name: value|Name2: value2"
```

值含 `:` 时，`|` 分隔的每一段成为一个应答头部，如`header="Name: value|Name2: value2"`；

```text
^https://api\.example\.com/notice data-type=text data=hello header=<base64>
```

值不含 `:` 时，base64 解码结果的每一行成为一个应答头部，如 `header=<base64>`。

同名头部可出现多条，应答中全部保留。

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

### <span class="concord-new-field">参数</span> {#request-body-mock-parameters}

参数与 [`map-local`](#map-local) 相同。参数集合不含 `status-code`。

### <span class="concord-new-field">第一条命中</span> {#request-body-mock-first-match}

只执行第一条命中的行。其数据作为请求体发往上游，原本无请求体的请求也一样。

### <span class="concord-new-field">发往上游的请求头</span> {#request-body-mock-upstream-headers}

`header` 给出的头部取代同名原请求头。未给出 `Content-Type` 时，请求带 `data-type` 的缺省值。

#### <span class="concord-new-field">不再出现的头部</span> {#request-body-mock-removed-headers}

- `Content-Encoding`
- `Transfer-Encoding`
- `Trailer`

以上头部不再出现。长度与新正文一致。

### <span class="concord-new-field">后续阶段</span> {#request-body-mock-later-stages}

其后的请求体重写与请求脚本看到的是替换后的正文。
