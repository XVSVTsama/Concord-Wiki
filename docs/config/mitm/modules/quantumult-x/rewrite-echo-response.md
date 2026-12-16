---
description: "Concord MITM Quantumult X 重写：echo-response 类型。"
---

# <span class="concord-new-title">`echo-response`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#echo-response}

```text
^https://api\.example\.com/ping url echo-response text/plain\r\nX-From: snippet echo-response ping.txt
```

### <span class="concord-new-title">应答头第一段</span> {#echo-response-first}

应答头第一段是 Content-Type。

### <span class="concord-new-title">其余应答头段</span> {#echo-response-rest}

其后每段以字面的 `\r\n` 分隔，写 `<名>: <值>`，同名头部可写多段，应答中全部保留。

### <span class="concord-new-title">文件</span> {#echo-response-file}

文件是相对路径（模块附件）或 URL。

### <span class="concord-new-title">省略时</span> {#echo-response-omitted}

Content-Type 段与文件必填，其余应答头可省略。

### <span class="concord-new-title">`mitm.map-local`</span> {#echo-response-target}

落入 `mitm.map-local`。

### <span class="concord-new-title">应答</span> {#echo-response-response}

命中时以该文件为正文直接应答，状态码 200，请求不发往上游。

### <span class="concord-new-title">`Content-Type`</span> {#echo-response-content-type}

### <span class="concord-new-title">第一条命中</span> {#echo-response-first-match}
