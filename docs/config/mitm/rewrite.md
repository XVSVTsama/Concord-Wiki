---
description: "Concord MITM 重写行：url-rewrite、header-rewrite、body-rewrite、map-local、request-body-mock、$1 与 request-head/response-head。"
---

# 重写行 {#rewrite}

```text
^https://ads\.example\.com/ reject-dict
```

只有位于 [`hostname`](hostname.md#hostname) 且设备信任 CA 的 HTTPS 连接才会被解密；明文 HTTP 不需要解密，直接进入改写流程。

## 五个列表 {#five-lists}

`url-rewrite`、`header-rewrite`、`body-rewrite`、`map-local`、`request-body-mock`

## 空行与注释行 {#blank-and-comment-lines}

```text
# comment

```

### 执行顺序 {#execution-order}

**请求头重写 → URL 重写与 Map Local → 请求体 mock → 请求体重写 → 请求脚本**；**响应头重写 → 响应体重写 → 响应脚本**

### 第一条命中 {#first-match}

`url-rewrite`、`map-local` 与 `request-body-mock` 这三个列表只取第一条命中的行执行。

### 全部执行 {#all-matches}

`header-rewrite` 与 `body-rewrite` 会按列表顺序执行所有命中的行，因此后面的行会看到前面行已经完成的修改。

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
http-response ^https://api\.example\.com/ "a b" "c d"
http-request ^https://api\.example\.com/\d+ header-add X-Id "a\"b"
^https://api\.example\.com/config data-type=json data="{"k":1}"
^(?i)https://ads\.example\.com/ reject-dict
```

对 URL 的正则匹配采用搜索方式：只要完整 URL 的任意位置出现匹配就算命中，使用 `^` 才会把位置限定在 URL 开头。正则默认区分大小写，可在表达式内用 `(?i)` 打开不区分大小写。

## $1 {#ref-1}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

替换文本中的 `$1` 展开为第 1 个捕获组的内容；当该组没有参与匹配时展开为空串。

## $2 {#ref-2}

```text
^https://old\.example\.com/([^/]+)/(.*)$ https://new.example.com/$2 header
```

`$2` 对应第 2 个捕获组，未参与匹配时同样替换为空串。

## ${host} {#ref-name}

```text
^https://(?<host>[^.]+)\.example\.com/ https://example.com/${host} header
```

`${名称}` 展开为具名捕获组 `(?<名称>…)` 捕获到的文本；这里以 `host` 为例。

## $& {#ref-amp}

```text
^https://api\.example\.com/.*$ https://new.example.com/$& header
```

`$&` 代表本次正则匹配到的完整文本。

## $0 {#ref-0}

```text
^https://api\.example\.com/.*$ https://new.example.com/$0 header
```

`$0` 与 `$&` 一样，表示整个命中片段。

## $` {#ref-backtick}

```text
^https://api\.example\.com/.*$ https://new.example.com/$` header
```

展开为本次匹配开始之前的那部分原文。

## $' {#ref-quote}

```text
^https://api\.example\.com/.*$ https://new.example.com/$' header
```

展开为本次匹配结束之后的那部分原文。

## $_ {#ref-underscore}

```text
^https://api\.example\.com/.*$ https://new.example.com/$_ header
```

`$_` 展开为正在执行替换的完整输入文本，而不仅是命中片段。

## $$ {#ref-dollar}

```text
^https://api\.example\.com/ https://new.example.com/$$ header
```

`$$` 输出一个字面的美元符号，不触发变量展开。

`header-rewrite`、`body-rewrite`、`map-local`、`request-body-mock` 和 HTTP 脚本支持在规则中附加 `request-head` 条件，响应侧还可附加 `response-head`；`url-rewrite` 则采用 `url-and-header` 形式，在 URL 后给出一个请求头正则。

## request-head {#request-head}

```text
http-request ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." header-add X-Seen yes
```

请求类和响应类规则都可以带上这个条件，它针对请求头文本做正则判断。

## response-head {#response-head}

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

只有响应类规则可以使用该条件，判断依据是响应头文本。

## 两个条件同时出现 {#both-head-conditions}

```text
http-response ^https://api\.example\.com/ request-head "(?i)^X-App-Version: 2\." response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

`request-head` 与 `response-head` 可以并列出现，此时两项条件都满足才会执行。每种条件最多写一次，条件关键字大小写不敏感。

## 头部文本 {#head-text}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

生成头部文本时每行以 CRLF 结尾，并在最后再补一个空行。

### 请求行 {#head-text-request-line}

```text
GET /api/list?page=1 HTTP/1.1
Host: api.example.com
```

请求首行只写方法、请求目标和 HTTP 版本，目标里不带主机名；主机名单独放在下一行 `Host:` 中。

### 状态行 {#head-text-status-line}

```text
HTTP/1.1 404 Not Found
```

### 头部名形式 {#head-text-header-names}

```text
Content-Type: application/json
```

头部名会规范化成连字符分词、每段首字母大写的写法，例如 `Content-Type`。

## 判定时刻 {#head-condition-timing}

每个阶段开始时先挑选该阶段要执行的规则，因此同一阶段中所有行的头部条件都基于阶段开始时的头部计算；阶段内较早执行的重写不会改变后续行条件所看到的头部。
