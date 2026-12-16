---
description: "Concord MITM 重写行：url-rewrite、header-rewrite、body-rewrite、map-local 与 request-body-mock 语法。"
---

# <span class="concord-new-title">重写行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

重写行写在 `mitm` 的五个列表里，一行一条。空行与以 `#` 开头的行跳过。

请求依次经过请求头重写、URL 重写与 Map Local、请求体 mock、请求体重写、请求脚本。
响应依次经过响应头重写、响应体重写、响应脚本。

写错的行在加载配置时报警告，该行不生效，其余行不受影响。
正则写错、动作名不认识、必填部分缺失都属于写错。

## 通用语法

| 写法 | 说明 |
|---|---|
| 空格分字段 | 行内以空格或制表符分字段 |
| `"…"` | 双引号括起的片段是一个字段，可含空格，引号本身去掉 |
| `\"` | 引号内只有 `\"` 转义为 `"`，反斜杠其余原样保留，正则可直接写 `\d` |
| `data="…"` | `=` 后的引号值可含空格，值内部的引号保留，JSON 可直接写 `data="{"k":1}"` |
| URL 正则 | 对完整 URL 字符串做搜索匹配，不是全串匹配；要限定开头写 `^` |
| 大小写 | 正则默认区分大小写，不区分写 `(?i)` |

替换文本（URL 替换、头部正则替换、整头替换、正文正则替换）可引用捕获组：

| 引用 | 展开为 |
|---|---|
| `$1`、`$2`… | 第 1、2…个捕获组；组未参与匹配时为空 |
| `${name}` | 命名捕获组 `(?<name>…)` 的内容 |
| `$&` 或 `$0` | 整个命中文本 |
| `` $` `` | 命中之前的文本 |
| `$'` | 命中之后的文本 |
| `$_` | 整个被替换的文本 |
| `$$` | 字面 `$` |

引用不存在的组号或组名时原样保留，如 `$9`、`${x}` 照字面输出。

## 头部条件

`header-rewrite`、`body-rewrite`、`map-local`、`request-body-mock` 与 HTTP 脚本
可在 URL 正则后、动作前带头部条件。`url-rewrite` 不带，见其 `url-and-header` 形式。

| 条件 | 可用位置 | 说明 |
|---|---|---|
| `request-head <正则>` | 请求类与响应类规则 | 正则匹配请求头文本 |
| `response-head <正则>` | 仅响应类规则 | 正则匹配响应头文本；写在请求类规则上该行报错 |

- 两个条件可同时写，都命中才执行；同一条件写两次该行报错。
- 条件名不区分大小写。
- 匹配的是整个头部文本：第一行是请求行或状态行，其后每行一个 `Name: value`，
  行尾 CRLF，末尾一个空行。头部名写成首字母大写形式，如 `Content-Type`。
- 请求行只含方法、路径与版本，如 `GET /api/list?page=1 HTTP/1.1`，不含主机；
  主机在紧随其后的 `Host:` 行。状态行如 `HTTP/1.1 404 Not Found`。
- 各阶段的规则在阶段开始时选定，条件看的是阶段开始时的头部，
  阶段内的重写不改变条件所见内容。

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

上例只在请求带 `X-App-Version: 2.x` 且响应状态为 200 时，给响应加 `X-Seen: yes`。

## <span class="concord-new-field">url-rewrite</span>

命中后只执行第一条命中的行，后面的 `url-rewrite` 行不再看。
动作名只认小写。

| 形式 | 说明 |
|---|---|
| `<URL 正则> <替换 URL>` | 缺省动作 `header`，改写 URL 后继续发送 |
| `<URL 正则> <替换 URL> header\|302\|307` | 同上，动作写在替换 URL 后 |
| `<URL 正则> <reject 类动作>` | 拒绝类动作，不需要替换 URL |
| `<URL 正则> _ <reject 类动作>` 或 `<URL 正则> <reject 类动作> _` | `_` 是替换 URL 的占位，效果同上 |
| `<URL 正则> url <动作> [替换 URL]` | 动作写在 `url` 后 |
| `<URL 正则> <头部正则> url-and-header <动作> [替换 URL]` | URL 命中后，头部正则还要匹配请求头文本，两者都命中才执行 |

替换 URL 只替换命中的那一段，未命中的前后部分保留；可引用捕获组，见通用语法。
`header`、`302`、`307` 必须给出替换 URL，缺了或写 `_` 该行报错。
字段多于上述形式该行报错；第二个字段既不是动作名、其后也不是动作名时同样报错。

| 动作 | 取值 | 说明 |
|---|---|---|
| `header` | 替换 URL 必填 | 改写请求 URL 后继续发送，不通知客户端。替换结果不是 http/https URL 时警告并按原 URL 继续 |
| `302` | 替换 URL 必填 | 以 302 应答，`Location` 为替换 URL，空正文 |
| `307` | 替换 URL 必填 | 以 307 应答，其余同 `302` |
| `reject` | 无 | 以 404 空响应应答，不发往上游 |
| `reject-200` | 无 | 以 200 空响应应答 |
| `reject-img`、`reject-tinygif` | 无 | 以 200 应答 1×1 GIF，`Content-Type: image/gif` |
| `reject-dict` | 无 | 以 200 应答 `{}`，`Content-Type: application/json` |
| `reject-array` | 无 | 以 200 应答 `[]`，`Content-Type: application/json` |

`header` 改写成功后，Map Local 按新 URL 重新选行；`url-rewrite` 本身不重跑。
拒绝与重定向直接应答，不再进入 Map Local 与后续阶段。

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header-rewrite</span>

```text
[http-request|http-response] <URL 正则> [头部条件…] <动作> …
```

方向前缀缺省为 `http-request`。前缀与动作名不区分大小写。
命中的行全部按列表顺序执行，后面的行看到前面改过的头部。

| 动作 | 取值 | 说明 |
|---|---|---|
| `header-add <名> <值>` | 值取行尾余下全部文本，可含空格 | 追加一个头部。已有同名头部时并存，不覆盖 |
| `header-replace <名> <值>` | 值同上 | 把同名头部的全部值换成这一个。原本没有该头部时什么都不做 |
| `header-del <名>` | — | 删除同名头部的全部值。原本没有时什么都不做 |
| `header-replace-regex <名> <正则> <替换>` | 替换可引用捕获组 | 对同名头部的每个值做正则替换，值内全部命中都换。没有该头部或未命中时不变；替换结果不是合法头部值时该值保持原样 |
| `header-text-replace <正则> <替换>` | 替换可引用捕获组 | 对整个头部文本做正则替换，全部命中都换，可改方法、路径、状态码与头部 |

- 头部名不区分大小写。
- `Content-Length`、`Transfer-Encoding` 不能用单头部动作重写，写了该行报错。
  整头替换改了它们也会被恢复为原值。
- 头部名或值不合法，该行报错不生效。
- 整头替换的限制：请求只能改方法与路径（路径须以 `/` 开头），目标主机改不了，
  `Host` 行写了别的主机也保持原主机；响应只能改状态码。
  替换结果不是合法头部（某行没有冒号、方法/路径/状态码不合法等）时整条规则不执行，
  头部保持原样。

```text
^https://api\.example\.com/ header-add X-Client concord
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
http-response ^https://api\.example\.com/ header-del X-Powered-By
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

## <span class="concord-new-field">body-rewrite</span>

方向前缀必填，缺了或写错该行报错。命中的行全部按列表顺序执行，
后面的行看到前面改过的正文。压缩过的正文先解码再匹配，改写后不再带 `Content-Encoding`。
正文不是 UTF-8 文本时不重写，原样通过。

### 正则形式

```text
http-request|http-response <URL 正则> [头部条件…] <正文正则> <替换> [<正文正则> <替换> …]
```

| 位置 | 说明 |
|---|---|
| 正文正则与替换 | 成对给出，可多对；按顺序逐对执行，后一对看到前一对的结果 |
| 匹配方式 | 多行模式：`^`、`$` 匹配每行行首行尾；`.` 仍不跨行，跨行写 `(?s)` |
| 替换范围 | 正文内全部命中都换；替换可引用捕获组 |
| 含空格的正则或替换 | 用双引号括起 |

对数是奇数（某个正则缺替换）该行报错。

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### jq 形式

```text
http-request-jq|http-response-jq <URL 正则> [头部条件…] <jq 表达式>
```

| 位置 | 说明 |
|---|---|
| jq 表达式 | 行尾余下全部文本，可含空格与引号；整体被一对引号括起时引号去掉 |
| 输入 | 正文须是单个 JSON 值；不是 JSON 时跳过，正文原样通过 |
| 输出 | 取表达式给出的第一个值，序列化为新正文；表达式无输出（如 `empty`）时正文原样通过 |

表达式写错（编译不过）该行报错不生效；运行时求值出错、正文 JSON 嵌套达 128 层、
或整阶段超过 5 秒时，正文原样通过，本阶段已做的改写一并放弃。

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
http-request-jq ^https://api\.example\.com/track del(.device_id)
```

## <span class="concord-new-field">map-local</span> {#map-local}

命中后只执行第一条命中的行，以本地数据直接应答，请求不发往上游。

```text
<URL 正则> [request-head <正则>] data-type=<类型> data=<数据> [status-code=<码>] [header=<头部>]
```

参数顺序任意，参数名不区分大小写。参数不是 `名=值` 形式该行报错；
不认识的参数名被忽略，拼写错误不会报错。同一参数写多次以最后一个为准。

| 参数 | 取值 | 说明 |
|---|---|---|
| `data-type` | `text`、`json`、`base64`、`tiny-gif`、`file`，只认小写 | 正文来源，见下表。缺省 `file`；写了别的值该行报错 |
| `data` | 随 `data-type` 而定 | 正文数据。`tiny-gif` 时不用，可省略；其余缺省为空 |
| `status-code` | 200–999 的整数 | 应答状态码，缺省 200。超出范围或不是数字该行报错 |
| `header` | 见下 | 应答头部。未给出 `Content-Type` 时用 `data-type` 的缺省值 |

| `data-type` | `data` 的含义 | 缺省 `Content-Type` |
|---|---|---|
| `text` | 文本正文原样应答 | `text/plain; charset=utf-8` |
| `json` | 文本正文原样应答，不校验是否为合法 JSON | `application/json` |
| `base64` | base64 编码的正文，解码后应答；解码失败该行报错 | `application/octet-stream` |
| `tiny-gif` | 不用，固定应答 1×1 GIF | `image/gif` |
| `file` | 资源目录（主目录下 `mitm/resources/`）中的文件名 | 按扩展名推断，未知为 `application/octet-stream` |

`file` 的扩展名推断覆盖 avif、css、gif、htm/html、jpeg/jpg、js/mjs、json、pdf、
png、svg、wasm、webp、xml、txt。文件不存在或不在资源目录内，该行不生效。

`header` 两种写法：

| 写法 | 说明 |
|---|---|
| `header="Name: value\|Name2: value2"` | 含 `:` 时按此读，多条以 `\|` 分隔 |
| `header=<base64>` | 不含 `:` 时按 base64 解码，解码后多条以换行分隔 |

同名头部可写多条，全部应答。某条没有冒号、名或值不合法，该行报错。

```text
^https://api\.example\.com/config data-type=json data="{"maintenance":false}" status-code=200
^https://ads\.example\.com/banner data-type=tiny-gif
^https://api\.example\.com/notice data-type=text data="hello world" header="X-Source: local|Cache-Control: no-store"
^https://cdn\.example\.com/app\.js data=app.js header="Content-Type: text/javascript; charset=utf-8"
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

参数与 `map-local` 相同，但不带 `status-code`，写了该行报错。
命中后只执行第一条命中的行，把其数据作为请求体发往上游，
原本无请求体的请求也一样。

- `header` 覆盖到请求头上：同名请求头先删后加；未给出 `Content-Type` 时
  同样补 `data-type` 的缺省值。`Content-Encoding`、`Transfer-Encoding`、
  `Trailer` 被移除，长度按新正文重算。
- `data-type=file` 的文件在请求时读不到时，本行跳过，按原请求体发送。
- 其后的请求体重写与请求脚本看到的是替换后的正文。

```text
^https://api\.example\.com/ping data-type=json data="{"ping":1}"
^https://api\.example\.com/upload data=payload.bin
```
