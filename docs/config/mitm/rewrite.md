---
description: "Concord MITM 重写行：url-rewrite、header-rewrite、body-rewrite、map-local 与 request-body-mock 语法。"
---

# <span class="concord-new-title">重写行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

重写行适合处理目标明确的改动，不用为此写脚本。先按你要做的事选一类：

| 你想做什么 | 用哪一类 |
|---|---|
| 改 URL、重定向、拒绝请求 | [`url-rewrite`](#url-rewrite) |
| 增删改请求头或响应头 | [`header-rewrite`](#header-rewrite) |
| 改请求体或响应体，包括 JSON | [`body-rewrite`](#body-rewrite) |
| 不访问上游，直接返回本地数据 | [`map-local`](#map-local) |
| 替换请求体后继续发往上游 | [`request-body-mock`](#request-body-mock) |

例如，下面一行会把广告接口的响应换成空 JSON 对象：

```text
^https://ads\.example\.com/ reject-dict
```

把它放进 `mitm.url-rewrite` 即可。HTTPS 还需要先把主机写进
[`hostname`](index.md#hostname)，并让设备信任 CA；明文 HTTP 不需要解密。

## 先知道共同规则

- 五类重写分别写在 `mitm` 的五个列表里，一行一条。
  空行与以 `#` 开头的行会被忽略。
- 请求依次经过请求头重写、URL 重写与 Map Local、请求体 mock、
  请求体重写、请求脚本。响应依次经过响应头重写、响应体重写、响应脚本。
- `url-rewrite`、`map-local`、`request-body-mock` 只执行第一条命中的行。
  `header-rewrite` 与 `body-rewrite` 会按列表顺序全部执行，
  后面的行看到前面改过的内容。
- 一行写错时，加载配置会给出警告，这一行会被跳过，其他行继续。
  正则写错、动作名不认识、必填部分缺失，都属于写错。

## 通用语法 {#通用语法}

大多数重写行都用空格分字段。记住下面几条，基本就够了：

- 字段之间用空格或制表符分隔。
- 双引号括起的片段是一个字段，可以含空格，引号本身会被去掉。
- 引号内只有 `\"` 转义为 `"`，其余反斜杠原样保留，
  所以正则可以直接写 `\d`。
- `data="…"` 这类写法中，`=` 后的引号值可以含空格，值内部的引号会保留，
  JSON 可以直接写 `data="{"k":1}"`。
- URL 正则对完整 URL 做搜索匹配，不是全串匹配。要限定开头，请写 `^`。
- 正则默认区分大小写；不想区分时写 `(?i)`。

### 在替换文本中引用捕获组

URL 替换、头部正则替换、整头替换和正文正则替换都可以使用这些引用：

| 引用 | 展开为 |
|---|---|
| `$1`、`$2`… | 第 1、2…个捕获组；组未参与匹配时为空 |
| `${name}` | 命名捕获组 `(?<name>…)` 的内容 |
| `$&` 或 `$0` | 整个命中文本 |
| `` $` `` | 命中之前的文本 |
| `$'` | 命中之后的文本 |
| `$_` | 整个被替换的文本 |
| `$$` | 字面 `$` |

引用不存在的组号或组名时，会按字面输出，如 `$9`、`${x}`。

## 头部条件 {#头部条件}

只看 URL 还不够时，你可以再要求请求头或响应头符合某个条件。
`header-rewrite`、`body-rewrite`、`map-local`、`request-body-mock`
与 HTTP 脚本都可以在 URL 正则后、动作前带头部条件。
`url-rewrite` 不用这种写法，它有自己的 `url-and-header` 形式。

| 条件 | 可以用在哪里 |
|---|---|
| `request-head <正则>` | 请求类与响应类规则，匹配请求头文本 |
| `response-head <正则>` | 只用于响应类规则，匹配响应头文本 |

写在请求类规则上的 `response-head` 会让这一行报错。
两个条件可以同时写，都命中才执行；同一条件写两次也会让这一行报错。
条件名不区分大小写。

条件匹配的是整个头部文本：第一行是请求行或状态行，其后每行一个
`Name: value`，行尾 CRLF，末尾一个空行。头部名写成首字母大写形式，
如 `Content-Type`。请求行只含方法、路径与版本，
如 `GET /api/list?page=1 HTTP/1.1`，不含主机；主机在紧随其后的
`Host:` 行。状态行如 `HTTP/1.1 404 Not Found`。

各阶段的规则在阶段开始时选定。条件看的是阶段开始时的头部，
阶段内的重写不会改变条件所见内容。

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

这行只在请求带 `X-App-Version: 2.x`、且响应状态为 200 时，
给响应加 `X-Seen: yes`。

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

当你想把请求送到另一个 URL、让客户端重定向，或直接拒绝请求时，用这一类。

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

第一行悄悄改写 URL 后继续发送；第二行返回 307 重定向；
第三行直接返回 1×1 GIF，不访问上游。

### 写法

只执行第一条命中的行，后面的 `url-rewrite` 行不再看。动作名只认小写。

| 形式 | 说明 |
|---|---|
| `<URL 正则> <替换 URL>` | 缺省动作 `header`，改写 URL 后继续发送 |
| `<URL 正则> <替换 URL> header\|302\|307` | 同上，动作写在替换 URL 后 |
| `<URL 正则> <reject 类动作>` | 拒绝类动作，不需要替换 URL |
| `<URL 正则> _ <reject 类动作>` 或 `<URL 正则> <reject 类动作> _` | `_` 是替换 URL 的占位，效果同上 |
| `<URL 正则> url <动作> [替换 URL]` | 动作写在 `url` 后 |
| `<URL 正则> <头部正则> url-and-header <动作> [替换 URL]` | URL 命中后，头部正则还要匹配请求头文本，两者都命中才执行 |

替换 URL 只替换命中的那一段，未命中的前后部分会保留，
也可以引用捕获组。`header`、`302`、`307` 必须给出替换 URL；
缺了或写 `_`，这一行会报错。字段多于上述形式也会报错；
第二个字段既不是动作名、其后也不是动作名时同样报错。

### 动作

| 动作 | 结果 |
|---|---|
| `header` | 改写请求 URL 后继续发送，不通知客户端。替换结果不是 http/https URL 时会警告，并按原 URL 继续 |
| `302` | 以 302 应答，`Location` 为替换 URL，空正文 |
| `307` | 以 307 应答，其余同 `302` |
| `reject` | 以 404 空响应应答，不发往上游 |
| `reject-200` | 以 200 空响应应答 |
| `reject-img`、`reject-tinygif` | 以 200 应答 1×1 GIF，`Content-Type: image/gif` |
| `reject-dict` | 以 200 应答 `{}`，`Content-Type: application/json` |
| `reject-array` | 以 200 应答 `[]`，`Content-Type: application/json` |

`header`、`302`、`307` 都需要替换 URL；拒绝类动作不需要。

`header` 改写成功后，Map Local 会按新 URL 重新选行；
`url-rewrite` 本身不会重跑。拒绝与重定向会直接应答，
不再进入 Map Local 与后续阶段。

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

当你只想增删改头部时，用这一类。例如给请求加一个标识，
或去掉响应里的服务器信息：

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

### 写法

```text
[http-request|http-response] <URL 正则> [头部条件…] <动作> …
```

方向前缀缺省为 `http-request`。前缀与动作名不区分大小写。
命中的行会全部按列表顺序执行，后面的行看到前面改过的头部。

### 动作

| 动作 | 结果 |
|---|---|
| `header-add <名> <值>` | 追加一个头部。已有同名头部时并存，不覆盖 |
| `header-replace <名> <值>` | 把同名头部的全部值换成这一个。原本没有该头部时什么都不做 |
| `header-del <名>` | 删除同名头部的全部值。原本没有时什么都不做 |
| `header-replace-regex <名> <正则> <替换>` | 对同名头部的每个值做正则替换，值内全部命中都换 |
| `header-text-replace <正则> <替换>` | 对整个头部文本做正则替换，全部命中都换，可改方法、路径、状态码与头部 |

`header-add` 与 `header-replace` 的值取行尾余下全部文本，可以含空格。
正则替换可以引用捕获组。`header-replace-regex` 找不到该头部或没有命中时
保持不变；替换结果不是合法头部值时，该值保持原样。

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

### 边界

- 头部名不区分大小写。
- `Content-Length`、`Transfer-Encoding` 不能用单头部动作重写，
  写了这一行会报错。整头替换改了它们，也会被恢复为原值。
- 头部名或值不合法时，这一行会报错并被跳过。
- 整头替换时，请求只能改方法与路径，路径须以 `/` 开头；
  目标主机改不了，`Host` 行写了别的主机也保持原主机。
  响应只能改状态码。
- 整头替换的结果如果不是合法头部，例如某行没有冒号，
  或方法、路径、状态码不合法，整条规则不会执行，头部保持原样。

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

当你要改 JSON 字段或正文中的固定文本时，用这一类。
改 JSON 时通常优先用 jq，读起来更清楚：

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

方向前缀必填，缺了或写错会让这一行报错。命中的行会全部按列表顺序执行，
后面的行看到前面改过的正文。压缩过的正文会先解码再匹配，
改写后不再带 `Content-Encoding`。正文不是 UTF-8 文本时不会重写，
会原样通过。

### 正则形式 {#正则形式}

适合简单文本替换：

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

完整形式是：

```text
http-request|http-response <URL 正则> [头部条件…] <正文正则> <替换> [<正文正则> <替换> …]
```

正文正则与替换成对给出，可以有多对；按顺序逐对执行，
后一对看到前一对的结果。匹配使用多行模式：`^`、`$` 匹配每行行首行尾；
`.` 仍不跨行，跨行请写 `(?s)`。正文内全部命中都会换，
替换可以引用捕获组。含空格的正则或替换用双引号括起。
对数是奇数，也就是某个正则缺替换时，这一行会报错。

### jq 形式 {#jq-形式}

适合 JSON：

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

完整形式是：

```text
http-request-jq|http-response-jq <URL 正则> [头部条件…] <jq 表达式>
```

jq 表达式取行尾余下全部文本，可以含空格与引号；
整体被一对引号括起时，引号会被去掉。正文须是单个 JSON 值；
不是 JSON 时会跳过，正文原样通过。输出取表达式给出的第一个值，
序列化为新正文；表达式无输出，如 `empty`，正文原样通过。

表达式写错、编译不过时，这一行会报错并被跳过。运行时求值出错、
正文 JSON 嵌套达 128 层，或整阶段超过 5 秒时，正文原样通过，
本阶段已经做的改写也会一并放弃。

## <span class="concord-new-field">map-local</span> {#map-local}

当你不想访问上游、想直接返回一份本地数据时，用这一类。
例如给配置接口返回固定 JSON：

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
```

只执行第一条命中的行，请求不会发往上游。

### 写法

```text
<URL 正则> [request-head <正则>] data-type=<类型> data=<数据> [status-code=<码>] [header=<头部>]
```

参数顺序任意，参数名不区分大小写。参数不是 `名=值` 形式时，
这一行会报错；不认识的参数名会被忽略，所以拼写错误不会报错，
请自己核对。同一参数写多次时，以最后一个为准。

| 参数 | 取值与缺省 |
|---|---|
| `data-type` | `text`、`json`、`base64`、`tiny-gif`、`file`，只认小写；缺省 `file`。写了别的值，这一行会报错 |
| `data` | 正文数据，含义随 `data-type` 而定。`tiny-gif` 时不用，可以省略；其余缺省为空 |
| `status-code` | 200–999 的整数，缺省 200。超出范围或不是数字，这一行会报错 |
| `header` | 应答头部。未给出 `Content-Type` 时，用 `data-type` 的缺省值 |

### 数据从哪里来

| `data-type` | `data` 的含义 | 缺省 `Content-Type` |
|---|---|---|
| `text` | 文本正文原样应答 | `text/plain; charset=utf-8` |
| `json` | 文本正文原样应答，不校验是否为合法 JSON | `application/json` |
| `base64` | base64 编码的正文，解码后应答；解码失败时这一行会报错 | `application/octet-stream` |
| `tiny-gif` | 不用，固定应答 1×1 GIF | `image/gif` |
| `file` | 资源目录（主目录下 `mitm/resources/`）中的文件名 | 按扩展名推断，未知为 `application/octet-stream` |

`file` 的扩展名推断覆盖 avif、css、gif、htm/html、jpeg/jpg、js/mjs、
json、pdf、png、svg、wasm、webp、xml、txt。
文件不存在或不在资源目录内时，这一行会被跳过。

### 自定义应答头部

`header` 有两种写法：

- 含 `:` 时按头部文本读，多条以 `|` 分隔，如
  `header="Name: value|Name2: value2"`；
- 不含 `:` 时按 base64 解码，解码后多条以换行分隔，
  如 `header=<base64>`。

同名头部可以写多条，全部应答。某条没有冒号、名或值不合法时，
这一行会报错。

```text
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

当你想换掉请求体、但仍把请求发往上游时，用这一类：

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```

参数与 [`map-local`](#map-local) 相同，但不带 `status-code`；
写了会让这一行报错。只执行第一条命中的行，
把它的数据作为请求体发往上游，原本无请求体的请求也一样。

- `header` 会覆盖到请求头上：同名请求头先删后加；
  未给出 `Content-Type` 时，同样补 `data-type` 的缺省值。
  `Content-Encoding`、`Transfer-Encoding`、`Trailer` 会被移除，
  长度按新正文重算。
- `data-type=file` 的文件在请求时读不到时，本行会被跳过，
  按原请求体发送。
- 其后的请求体重写与请求脚本看到的是替换后的正文。
