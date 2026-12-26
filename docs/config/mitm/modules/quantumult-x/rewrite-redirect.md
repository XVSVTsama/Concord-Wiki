---
description: "Concord MITM Quantumult X 重写：302 与 307 类型。"
---

# 重定向

`302` 与 `307` 两种类型在 URL 重写阶段直接给出重定向响应，不再向原目标发请求。

## `302` {#302}

```text
^http://example\.com/(.*)$ url 302 https://example.com/$1
```

### 目标 {#302-target-value}

类型之后必须给出一个目标串，目标里不能含空白，也没有默认目标。

### `mitm.url-rewrite` {#302-target}

这一行进入 `mitm.url-rewrite`，与其他 URL 重写一起按列表顺序取第一条命中的规则。

### 应答 {#302-response}

命中后直接返回 302，正文为空，不向客户端原目标发请求。

### `Location` {#302-location}

`Location` 的值是用目标串替换 URL 正则命中段后的结果，未命中的前后部分原样保留。

### 捕获组 {#302-capture}

目标串中可写 `$1` 等引用 URL 正则的捕获组，上面的例子就是这样改写地址的。

### 后续阶段 {#302-later}

请求不会发往上游，Map Local 和后续阶段都不再执行。

## `307` {#307}

```text
^http://example\.com/(.*)$ url 307 https://example.com/$1
```

### 目标 {#307-target-value}

目标必填且不能含空白，写法与 `302` 相同。

### `mitm.url-rewrite` {#307-target}

它同样进入 `mitm.url-rewrite`。

### 应答 {#307-response}

命中后返回 307，其余行为与 `302` 相同。
