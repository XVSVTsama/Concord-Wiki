# 复写（旧版语法） {#rewrite-legacy}

```text
<URL 正则> [-|_] <动作> <值…>
```

旧式 `[Rewrite]` 行以 URL 正则开头，后面可跟分隔符和动作。它能作用于明文 HTTP 以及已经解密的 HTTPS，并在规则匹配之前改写请求或直接作答：改写 URL 的动作会带着新地址继续请求，重定向与拒绝类动作则直接结束请求，不再访问上游。

## "hello world" {#double-quotes}

```text
^https://api\.example\.com/config mock-response-body data="hello world"
```

双引号把包含空白的值包成一个整体，引号本身不进入值；双引号内可以用 `\"` 表示字面的双引号。

## 'hello world' {#single-quotes}

```text
^https://api\.example\.com/config mock-response-body data='hello world'
```

单引号只在字段开头或 `=` 之后才起包裹作用，同样把含空白的值合成一个参数。

## - {#separator}

```text
^https://api\.example\.com/ - reject
```

`-` 写在正则与动作之间时只作分隔符，不传给动作；后面必须还有真正的动作。

## _ {#separator-underscore}

```text
^https://api\.example\.com/ _ REJECT
```

`_` 与 `-` 一样是分隔符。动作名不区分大小写，例如 `REJECT` 与 `reject` 等价；拒绝动作命中后直接应答，不再向上游发送请求。

## reject {#reject}

```text
^https://ads\.example\.com/ reject
```

命中即以 404 状态码和空正文结束请求，不向上游发送。

## reject-drop {#reject-drop}

```text
^https://ads\.example\.com/ reject-drop
```

在复写行里，它与 `reject` 产生同样的 404 空应答，并不是过滤规则中那种静默丢弃连接的处理。

## reject-no-drop {#reject-no-drop}

```text
^https://ads\.example\.com/ reject-no-drop
```

同样按 `reject` 的 404 空应答处理，与 `reject-drop` 在复写中没有行为差别。

## reject-200 {#reject-200}

```text
^https://ads\.example\.com/ reject-200
```

以 200 状态码和空正文应答。

## reject-img {#reject-img}

```text
^https://ads\.example\.com/.*\.png reject-img
```

以 200 返回 1×1 GIF，并带 `Content-Type: image/gif`。

## reject-tinygif {#reject-tinygif}

```text
^https://ads\.example\.com/.*\.png reject-tinygif
```

与 `reject-img` 相同，返回 200 状态码和 1×1 GIF。

## reject-dict {#reject-dict}

```text
^https://api\.example\.com/ads reject-dict
```

以 200 返回正文 `{}`，内容类型为 `application/json`。

## reject-array {#reject-array}

```text
^https://api\.example\.com/list reject-array
```

以 200 返回正文 `[]`，内容类型为 `application/json`。

## reject-video {#reject-video}

```text
^https://ads\.example\.com/.*\.mp4 reject-video
```

以 200 返回空正文，并把内容类型设为 `video/mp4`。

重定向与改写目标里的 `$1` 等写法引用 URL 正则的捕获组。

## ^https://old\.example\.com/(.*) https://new.example.com/$1 302 {#action-after-target}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

动作名可以放到目标串之后，例如先写正则和目标、最后写状态码。

## ^https://old\.example\.com/(.*) https://new.example.com/$1 {#target-only}

```text
^https://old\.example\.com/(.*) https://new.example.com/$1
```

只写正则和目标、不写动作时，按 `header` 动作处理，即改写请求地址后继续发送。

## 302 {#status-302}

```text
^https://old\.example\.com/(.*) 302 https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 302
```

命中后直接返回 302，`Location` 使用目标串替换后的地址；请求不会按原 URL 发往上游。

## 307 {#status-307}

```text
^https://old\.example\.com/(.*) 307 https://new.example.com/$1
```

行为与 `302` 一致，只是状态码改为 307。

## header {#header}

```text
^https://old\.example\.com/(.*) header https://new.example.com/$1
^https://old\.example\.com/(.*) https://new.example.com/$1 header
^https://old\.example\.com/(.*) https://new.example.com/$1
```

这个动作把请求 URL 换成目标串，再用新 URL 请求上游。动作名可以写在目标之后，只写目标时效果相同。

## url {#url}

```text
^https://old\.example\.com/(.*) url header https://new.example.com/$1
```

这是另一种写法，含义与[重写行](../../url-rewrite.md#url-rewrite)中的 `url` 形式一致。

头部和正文动作可带 `request-` 或 `response-` 前缀，分别限定在请求方向与响应方向；不带前缀时默认作用于请求。一行里写多组动作时，它们按出现顺序依次处理同一条消息。

## request- {#request-prefix}

```text
^https://api\.example\.com/ request-header-add X-Env prod
```

`request-` 前缀把后续的头部动作限定在请求上。

## response- {#response-prefix}

```text
^https://api\.example\.com/ response-header-add X-Env prod
```

`response-` 前缀把后续的头部动作限定在响应上。

## 无前缀 {#no-prefix}

```text
^https://api\.example\.com/ header-add X-Env prod
```

头部动作不写前缀时作用在请求头。

## header-add {#header-add}

```text
^https://api\.example\.com/ header-add X-Env prod X-Trace on
```

命中后把列出的头部名值对追加到消息头；同名头部已经存在时，旧值保留，新值作为额外的值一起发送。

## header-replace {#header-replace}

```text
^https://api\.example\.com/ response-header-replace Server concord
```

命中后把已存在的同名头部的值替换成给出的值；消息里没有该头部时不会新增。

## header-del {#header-del}

```text
^https://api\.example\.com/ response-header-del Server
```

命中后删除列出的头部，原本不存在的头不受影响。

## header-replace-regex {#header-replace-regex}

```text
^https://api\.example\.com/ response-header-replace-regex Server nginx concord
```

命中后对该名头部的值做正则替换，替换串中的 `$1` 等引用该正则的捕获组；头部不存在时不做处理。

同一行可以写多对正则替换或多组 JSON 编辑，它们按书写顺序依次作用于同一份正文。

## request- {#request-body-prefix}

```text
^https://api\.example\.com/ request-body-json-del data.ads
```

`request-` 正文前缀把动作限定在请求体。

## response- {#response-body-prefix}

```text
^https://api\.example\.com/ response-body-json-del data.ads
```

`response-` 正文前缀把动作限定在响应体。

## 无前缀 {#no-body-prefix}

```text
^https://api\.example\.com/ body-json-del data.ads
```

正文动作不写前缀时默认改写请求体。

## data.ads[0] {#key-path}

```text
^https://api\.example\.com/ response-body-json-add data.ads[0] true $.data.level 3
^https://api\.example\.com/ response-body-json-add data.vip true
^https://api\.example\.com/ response-body-json-add data.note "text"
^https://api\.example\.com/ response-body-json-add data.note hello\x20world
```

键路径后的值先尝试按 JSON 解析，因此数字、布尔、`null`、对象、数组和带引号的字符串会保持对应的 JSON 类型；无法按 JSON 解析的内容则作为字符串。字符串里的 `\xNN` 表示对应字节，例如 `\x20` 是空格。

键路径用点号分隔键、用 `[n]` 选数组元素；路径开头的 `$.` 表示从正文根开始，解析时会去掉这个前缀。

## body-replace-regex {#body-replace-regex}

```text
^https://api\.example\.com/ response-body-replace-regex "ad":true "ad":false
```

命中后按书写顺序对正文执行每一对正则替换；每对的替换串可用 `$1` 等引用该对正则的捕获组。

## body-json-jq {#body-json-jq}

```text
^https://api\.example\.com/ response-body-json-jq del(.data.ads)
```

命中后用给出的 jq 表达式变换正文中的 JSON 数据。表达式两侧若恰好有一对引号会先被去掉，再交给 jq 解析。

## body-json-add {#body-json-add}

```text
^https://api\.example\.com/ response-body-json-add data.vip true data.level 3
```

命中后把每个值写入对应的键路径：路径不存在就创建，已有值会被新值覆盖。

## body-json-replace {#body-json-replace}

```text
^https://api\.example\.com/ response-body-json-replace data.vip true
```

命中后只为已经存在且当前值不为 `null` 的键路径写入新值；路径不存在或值为 `null` 的那一对保持原样，其他对继续处理。

## body-json-del {#body-json-del}

```text
^https://api\.example\.com/ response-body-json-del data.ads data.banner
```

命中后删除列出的所有键路径。

两个 mock 动作使用 `键=值` 形式的参数，参数名不区分大小写，同名参数以最后出现的值为准。`mock-request-body` 用给定数据替换发往上游的请求体，`mock-response-body` 则直接用数据应答。

## mock-request-body {#mock-request-body}

```text
^https://api\.example\.com/submit mock-request-body data-type=json data={"ok":true}
```

命中后请求体换成参数指定的数据，并按 `data-type` 设置内容类型后发往上游；该动作不使用状态码参数。

## mock-response-body {#mock-response-body}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

命中后直接以参数给出的数据构造应答，不访问上游；`status-code` 决定状态码（缺省 200），`data-type` 决定内容类型。

## data-type {#data-type}

```text
^https://api\.example\.com/config mock-response-body data-type=json data={"ads":false}
```

`data-type` 指定正文的内容类型，比较时不区分大小写，缺省为 `text`。可选值为 `json`、`text`、`text/event-stream`、`css`、`html`、`javascript`、`plain`、`png`、`gif`、`jpeg`、`tiff`、`svg`、`mp4` 与 `form-data`。

每个取值对应固定的 `Content-Type`：例如 `json` 对应 `application/json`，`text` 和 `plain` 对应 `text/plain; charset=utf-8`；`css`、`html`、`javascript` 也带 UTF-8 字符集参数，其余媒体类型按扩展名对应标准类型。

## data {#data}

```text
^https://api\.example\.com/config mock-response-body data-type=text data=hello
^https://api\.example\.com/config mock-response-body data-type=text data="hello world"
```

`data` 是内联的正文内容，缺省为空；内容含空白时用引号把它包成一个值。

## data-path {#data-path}

```text
^https://api\.example\.com/config mock-response-body data-type=json data-path=config.json
^https://api\.example\.com/logo mock-response-body data-type=png data-path=logo.txt mock-data-is-base64=true
```

`data-path` 指定承载正文的文件路径。给出它时直接使用该文件的内容，`data` 被忽略。若同时写 `mock-data-is-base64=true`，则把文件文本按 base64 解码，解码结果才是正文。

## mock-data-is-base64 {#mock-data-is-base64}

```text
^https://api\.example\.com/logo mock-response-body data-type=png data=iVBORw0KGgo= mock-data-is-base64=true
```

`mock-data-is-base64` 只认 `true`（不区分大小写）；此时 `data` 或 `data-path` 的内容先按 base64 解码，再作为实际正文。省略或写其他值时数据按原样使用。

## status-code {#status-code}

```text
^https://api\.example\.com/config mock-response-body status-code=201 data=created
```

`status-code` 指定 `mock-response-body` 的应答状态码，合法范围是 200–599，缺省为 200；`mock-request-body` 会忽略这个参数。
