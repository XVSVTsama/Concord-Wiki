---
description: "Concord MITM 重写行：url-rewrite、header-rewrite、body-rewrite、map-local 与 request-body-mock 语法。"
---

# <span class="concord-new-title">重写行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

`mitm.url-rewrite` 中的以下一行将广告接口的响应换成空 JSON 对象：

```text
^https://ads\.example\.com/ reject-dict
```

HTTPS 主机位于 [`hostname`](index.md#hostname)，设备信任 CA；
明文 HTTP 不解密。

- 五类重写分别位于 `mitm` 的五个列表，一行一条。
  列表可含空行与以 `#` 开头的注释行。
- 请求依次经过请求头重写、URL 重写与 Map Local、请求体 mock、
  请求体重写、请求脚本。响应依次经过响应头重写、响应体重写、响应脚本。
- `url-rewrite`、`map-local`、`request-body-mock` 只执行第一条命中的行。
  `header-rewrite` 与 `body-rewrite` 按列表顺序全部执行，
  后面的行看到前面改过的内容。

## <span class="concord-new-field">通用语法</span> {#通用语法}

- 字段之间以空格或制表符分隔。
- 双引号括起的片段是一个字段，可含空格，引号本身去掉。
- 引号内只有 `\"` 转义为 `"`，其余反斜杠原样保留，
  正则中可直接写 `\d`。
- `data="…"` 写法中，`=` 后的引号值可含空格，值内部的引号保留，
  JSON 写作 `data="{"k":1}"`。
- URL 正则命中完整 URL 中的任一段时，该行即命中；`^` 将命中位置限定在开头。
- 正则默认区分大小写。`(?i)` 表示不区分大小写。

URL 替换、头部正则替换、整头替换和正文正则替换使用以下引用：

| 引用 | 展开为 |
|---|---|
| `$1`、`$2`… | 第 1、2…个捕获组；组未参与匹配时为空 |
| `${name}` | 命名捕获组 `(?<name>…)` 的内容 |
| `$&` 或 `$0` | 整个命中文本 |
| `` $` `` | 命中之前的文本 |
| `$'` | 命中之后的文本 |
| `$_` | 整个被替换的文本 |
| `$$` | 字面 `$` |

## <span class="concord-new-field">头部条件</span> {#头部条件}

`header-rewrite`、`body-rewrite`、`map-local`、`request-body-mock`
与 HTTP 脚本在 URL 正则后、动作前带头部条件。
`url-rewrite` 的对应形式为 `url-and-header`。

| 条件 | 出现位置与判定依据 |
|---|---|
| `request-head <正则>` | 请求类与响应类规则均可带；按请求头文本判定 |
| `response-head <正则>` | 响应类规则可带；按响应头文本判定 |

两个条件可同时出现，两者都命中时执行；每种条件至多出现一次。
条件名不区分大小写。

头部条件按以下文本判定：第一行是请求行或状态行，其后每行一个
`Name: value`，行尾 CRLF，末尾一个空行。该文本中的头部名呈首字母大写形式，
如 `Content-Type`。请求行只含方法、路径与版本，
如 `GET /api/list?page=1 HTTP/1.1`，不含主机；主机在紧随其后的
`Host:` 行。状态行如 `HTTP/1.1 404 Not Found`。

同一阶段内，各行的头部条件均按该阶段开始时的头部判定；
该阶段内先执行的重写不改变后续行头部条件所依据的头部。

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

该行在请求带 `X-App-Version: 2.x`、且响应状态为 200 时，
给响应加 `X-Seen: yes`。

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

第一行改写 URL 后继续发送；第二行返回 307 重定向；
第三行直接返回 1×1 GIF，不访问上游。

只执行第一条命中的行。动作名只认小写。

| 形式 | 说明 |
|---|---|
| `<URL 正则> <替换 URL>` | 缺省动作 `header`，改写 URL 后继续发送 |
| `<URL 正则> <替换 URL> header\|302\|307` | 同上，动作写在替换 URL 后 |
| `<URL 正则> <reject 类动作>` | 拒绝类动作，不带替换 URL |
| `<URL 正则> _ <reject 类动作>` 或 `<URL 正则> <reject 类动作> _` | `_` 是替换 URL 的占位，效果同上 |
| `<URL 正则> url <动作> [替换 URL]` | 动作写在 `url` 后 |
| `<URL 正则> <头部正则> url-and-header <动作> [替换 URL]` | URL 与请求头文本两者都命中时执行 |

替换 URL 只替换命中的那一段，未命中的前后部分保留，
并可引用捕获组。`header`、`302`、`307` 的替换 URL 必填且不为 `_`。

| 动作 | 结果 |
|---|---|
| `header` | 改写请求 URL 后继续发送，不通知客户端 |
| `302` | 以 302 应答，`Location` 为替换 URL，空正文 |
| `307` | 以 307 应答，其余同 `302` |
| `reject` | 以 404 空响应应答，不发往上游 |
| `reject-200` | 以 200 空响应应答 |
| `reject-img`、`reject-tinygif` | 以 200 应答 1×1 GIF，`Content-Type: image/gif` |
| `reject-dict` | 以 200 应答 `{}`，`Content-Type: application/json` |
| `reject-array` | 以 200 应答 `[]`，`Content-Type: application/json` |

`header`、`302`、`307` 带替换 URL；拒绝类动作不带替换 URL。

`header` 改写后，Map Local 按新 URL 判定命中；
`url-rewrite` 不再执行。拒绝与重定向直接应答，
Map Local 与后续阶段不再执行。

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

以下两行分别为请求添加 `X-Client: concord`、
删除响应中的 `X-Powered-By`：

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
[http-request|http-response] <URL 正则> [头部条件…] <动作> …
```

方向前缀缺省为 `http-request`。前缀与动作名不区分大小写。
命中的行全部按列表顺序执行，后面的行看到前面改过的头部。

| 动作 | 结果 |
|---|---|
| `header-add <名> <值>` | 追加一个头部。已有同名头部时并存，不覆盖 |
| `header-replace <名> <值>` | 把同名头部的全部值换成这一个。原本没有该头部时头部保持不变 |
| `header-del <名>` | 删除同名头部的全部值。原本没有时头部保持不变 |
| `header-replace-regex <名> <正则> <替换>` | 对同名头部的每个值做正则替换，值内全部命中都换 |
| `header-text-replace <正则> <替换>` | 对整个头部文本做正则替换，全部命中都换，可改方法、路径、状态码与头部 |

`header-add` 与 `header-replace` 的值取行尾余下全部文本，可含空格。
正则替换可引用捕获组。`header-replace-regex` 的目标头部不存在或没有命中时，
头部保持不变。

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

- 头部动作按名称查找头部时不区分大小写。
- 整头替换后，请求的方法与路径、响应的状态码可与原值不同，
  路径以 `/` 开头；目标主机仍为原主机。

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

以下一行将响应 JSON 的 `vip` 设为 `true`、`level` 设为 `9`：

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

方向前缀必填。命中的行全部按列表顺序执行，
后面的行看到前面改过的正文。压缩正文以解码后的文本参与命中判定与改写；
改写后的正文为 UTF-8 文本，不带 `Content-Encoding`。

### <span class="concord-new-field">正则形式</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

```text
http-request|http-response <URL 正则> [头部条件…] <正文正则> <替换> [<正文正则> <替换> …]
```

正文正则与替换成对出现，可有多对；按顺序逐对执行，
后一对看到前一对的结果。`^`、`$` 分别命中每行行首与行尾；
`.` 不跨行，`(?s)` 表示跨行。正文内全部命中都换，
替换可引用捕获组。含空格的正则或替换以双引号括起。

### <span class="concord-new-field">jq 形式</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

```text
http-request-jq|http-response-jq <URL 正则> [头部条件…] <jq 表达式>
```

jq 表达式取行尾余下全部文本，可含空格与引号；
整体被一对引号括起时，引号去掉。正文为单个 JSON 值。
表达式给出的第一个值成为新正文；
表达式无输出，如 `empty`，正文保持原样。
正文 JSON 嵌套层数上限为 128 层，整阶段时限为 5 秒。

## <span class="concord-new-field">map-local</span> {#map-local}

以下一行给配置接口返回固定 JSON：

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

只执行第一条命中的行，请求不发往上游。

```text
<URL 正则> [request-head <正则>] data-type=<类型> data=<数据> [status-code=<码>] [header=<头部>]
```

参数顺序任意，参数名不区分大小写。参数取 `名=值` 形式。
同一参数出现多次时，最终生效的是最后一个。

| 参数 | 取值与缺省 |
|---|---|
| `data-type` | `text`、`json`、`base64`、`tiny-gif`、`file`，只认小写；缺省 `file` |
| `data` | 正文数据，含义随 `data-type` 而定。`tiny-gif` 时该参数不影响应答，可省略；其余缺省为空 |
| `status-code` | 200–999 的整数，缺省 200 |
| `header` | 应答头部。未给出 `Content-Type` 时，用 `data-type` 的缺省值 |

| `data-type` | `data` 的含义 | 缺省 `Content-Type` |
|---|---|---|
| `text` | 文本正文原样应答 | `text/plain; charset=utf-8` |
| `json` | 文本正文原样应答 | `application/json` |
| `base64` | base64 编码的正文，解码后应答 | `application/octet-stream` |
| `tiny-gif` | `data` 不影响应答，固定应答 1×1 GIF | `image/gif` |
| `file` | 资源目录（主目录下 `mitm/resources/`）中的文件名 | 随扩展名而定，其他扩展名为 `application/octet-stream` |

按扩展名确定的缺省 `Content-Type` 覆盖 avif、css、gif、htm/html、
jpeg/jpg、js/mjs、json、pdf、png、svg、wasm、webp、xml、txt。

`header` 有两种写法：

- 值含 `:` 时，`|` 分隔的每一段成为一个应答头部，如
  `header="Name: value|Name2: value2"`；
- 值不含 `:` 时，base64 解码结果的每一行成为一个应答头部，
  如 `header=<base64>`。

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

参数与 [`map-local`](#map-local) 相同，参数集合不含 `status-code`。
只执行第一条命中的行，其数据作为请求体发往上游，
原本无请求体的请求也一样。

- 发往上游的请求头中，`header` 给出的头部取代同名原请求头；
  未给出 `Content-Type` 时，请求带 `data-type` 的缺省值。
  `Content-Encoding`、`Transfer-Encoding`、`Trailer` 不再出现，
  长度与新正文一致。
- 其后的请求体重写与请求脚本看到的是替换后的正文。
