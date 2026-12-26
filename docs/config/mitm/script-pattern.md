---
description: "Concord MITM 脚本参数：pattern、request-head 与 response-head。"
---

# 匹配条件

## pattern {#pattern}

```text
clean = type=http-response,pattern=^https://api\.example\.com/v1/,script-path=clean.js
```

HTTP 类脚本必须提供 `pattern`，作为匹配请求 URL 的正则表达式。

### 搜索匹配 {#pattern-search}

匹配对象是完整 URL，采用非锚定搜索；`^` 和 `$` 按正则语义分别锚定字符串的开头和结尾。

### 大小写 {#pattern-case}

默认区分大小写；表达式中的 `(?i)` 等内联标志使匹配忽略大小写。

### 旧式行 {#pattern-legacy}

模块中解析出的旧式脚本行是例外，说明见[旧式行](script-legacy.md#legacy)。

## request-head {#request-head}

```text
clean = type=http-request,pattern=^https://api\.example\.com/,request-head="^POST ",script-path=clean.js
```

可选的请求头条件正则，用来在 URL 正则之外进一步筛选请求。

### 命中条件 {#request-head-match}

只有 `pattern` 和 `request-head` 同时匹配时该脚本才会运行，这里匹配的是按固定格式写出的请求头文本。

### 不命中 {#request-head-no-match}

如果这条规则的条件不满足，匹配会继续交给下一条脚本，而不会就此停止。

### 两个 HTTP 类 {#request-head-http-types}

`http-request` 与 `http-response` 都可以带该条件；在响应脚本里匹配的是本次交换的原始请求头。

### 请求头文本 {#request-head-text}

```text
POST /api/list HTTP/1.1
Host: api.example.com
Content-Type: application/json

```

`request-head` 看到的文本按请求行、`Host:`、各头部行排列，每行以 CRLF 结束，最后再以一个空行收尾。

## response-head {#response-head}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,response-head=" 200\r\n",script-path=clean.js
```

可选的响应头条件正则，仅用于 `http-response` 脚本。

### 命中条件 {#response-head-match}

URL 正则和该条件同时命中时，响应脚本才会执行。

### 响应头文本 {#response-head-text}

```text
HTTP/1.1 200 OK
Content-Type: application/json

```

`response-head` 匹配的文本由状态行和各个响应头组成，每行同样以 CRLF 结束，末尾再加一个空行。
