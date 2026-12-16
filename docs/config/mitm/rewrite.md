---
description: "Concord MITM 重写行：列表与执行、通用语法与头部条件。"
---

# <span class="concord-new-title">重写行</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rewrite}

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

### <span class="concord-new-field">空行与注释行</span> {#blank-and-comment-lines}

```text
# comment

```

### <span class="concord-new-field">执行顺序</span> {#execution-order}

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**

**响应头重写 → 响应体重写 → 响应脚本**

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

```text
http-response ^https://api\.example\.com/ "a b" "c d"
```

```text
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
```

```text
^https://api\.example\.com/config data-type=json data="{"k":1}"
```

```text
^https://ads\.example\.com/ reject-dict
```

URL 正则命中完整 URL 中的任一段时，该行即命中；`^` 将命中位置限定在开头。

```text
^(?i)https://ads\.example\.com/ reject-dict
```

正则默认区分大小写。`(?i)` 表示不区分大小写。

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

### <span class="concord-new-field">头部文本</span> {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

行尾 CRLF，末尾一个空行。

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

#### <span class="concord-new-field">头部名形式</span> {#head-text-header-names}

```text
Content-Type: application/json
```

头部名呈首字母大写形式。

### <span class="concord-new-field">判定时刻</span> {#head-condition-timing}

同一阶段内，各行的头部条件均按该阶段开始时的头部判定。该阶段内先执行的重写不改变后续行头部条件所依据的头部。
