---
description: "Concord MITM Quantumult X 重写：302 与 307 类型。"
---

# <span class="concord-new-title">`302` / `307`</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-title">`302`</span> {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### <span class="concord-new-title">目标</span> {#302-target-value}

取值是一个目标，不含空格，目标必填，无默认目标。

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#302-target}

落入 `mitm.url-rewrite`。

### <span class="concord-new-title">应答</span> {#302-response}

命中时以 302 应答，空正文。

### <span class="concord-new-title">`Location`</span> {#302-location}

`Location` 为目标替换 URL 正则命中段之后的结果，未命中的前后部分保留。

### <span class="concord-new-title">捕获组</span> {#302-capture}

目标可引用捕获组，如上例的 `$1`。

### <span class="concord-new-title">后续阶段</span> {#302-later}

请求不发往上游，Map Local 与后续阶段不再执行。

## <span class="concord-new-title">`307`</span> {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### <span class="concord-new-title">目标</span> {#307-target-value}

### <span class="concord-new-title">`mitm.url-rewrite`</span> {#307-target}

### <span class="concord-new-title">应答</span> {#307-response}

命中时以 307 应答，其余同 `302`。
