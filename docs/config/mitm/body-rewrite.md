---
description: "Concord MITM 重写行 body-rewrite：请求与响应正文的正则与 jq 替换。"
---

# body-rewrite {#body-rewrite}

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

## 方向前缀 {#body-rewrite-direction}

必须写出 `http-request` 或 `http-response` 前缀来指定处理请求正文还是响应正文。

## 执行顺序 {#body-rewrite-order}

所有命中的行按列表顺序依次生效，后一行基于前一行改写后的正文继续处理。

## 压缩正文 {#body-rewrite-compressed}

带有 `Content-Encoding` 的压缩正文会先解码成文本再参与匹配和改写；只要正文被修改，发送时就会去掉 `Content-Encoding`，并以未压缩的 UTF-8 内容发出。

## 正则形式 {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### 成对出现 {#body-regex-pairs}

每条规则的正文正则和替换文本必须两两成对，可以连续写多对；这些对按书写顺序依次替换，后面一对处理的是前面一对替换后的文本。

### ^ 与 $ {#body-regex-line-anchors}

正文正则默认按多行模式编译，`^` 和 `$` 分别匹配每一行的开头与结尾。

### . 与 (?s) {#body-regex-dot}

通配符 `.` 默认不匹配换行符；加上 `(?s)` 后可以让 `.` 匹配换行，从而跨行匹配。

### 全部命中 {#body-regex-all-matches}

每个正则匹配到的所有位置都会被替换，替换文本支持捕获组引用。

### 含空格的正则与替换 {#body-regex-quoting}

```text
http-response ^https://api\.example\.com/ "vip": false "vip": true
```

## jq 形式 {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

### 表达式取行尾余下文本 {#body-jq-expression}

jq 表达式读取规则行中 URL 之后直到行尾的全部内容，因此可以包含空格和引号；如果整段表达式最外层包着一对引号（单引号或双引号），解析时会去掉这对引号。

### 单个 JSON 值 {#body-jq-single-value}

正文必须能解析为一个 JSON 值；jq 表达式可能产生多个结果，但只有第一个结果会被序列化并作为新的正文。若正文不是合法 JSON，该行不做修改并保持原正文。

### empty {#body-jq-empty}

```text
http-response-jq ^https://api\.example\.com/ empty
```

若表达式没有产生任何结果（例如 `empty`），或执行失败、正文不是 JSON，正文都保持原样。

### 嵌套层数与时限 {#body-jq-limits}

正文 JSON 允许最多 127 层嵌套，达到 128 层会按无法解析处理并跳过改写。整个正文重写阶段（同一阶段的所有正则与 jq 规则）共享 5 秒时间预算；正文收集、等待 jq 执行名额及语法树估算在计时前完成，不占这 5 秒，而等待执行名额本身最多另等 5 秒，因此整个阶段的耗时可能超过 5 秒。
