---
description: "Concord MITM Quantumult X 重写：request-header 与 response-header 类型。"
---

# 头部重写

Quantumult X 的整段头部重写有两种：`request-header` 与 `response-header`。它们把整个报头文本作为正则替换对象，分别改写请求头或响应头。

## `request-header` {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### 空格 {#request-header-spaces}

正则和替换串都可以包含空格；行内再次出现的 `request-header ` 用作分隔，正则取第一个分隔点之前的文字，替换取其后的文字。

### 省略时 {#request-header-omitted}

正则必须写出；替换串可以留空，留空时命中的文字会被删除。

### `mitm.header-rewrite` 请求方向 {#request-header-target}

它落到 `mitm.header-rewrite` 的请求侧，在请求头重写阶段执行，早于 URL 重写与 Map Local。

### 替换范围 {#request-header-scope}

替换作用于整段请求头文本：请求行与所有头部都在范围内，每一处命中都会替换，替换串可以用 `$1` 等引用捕获组。

### 可改内容 {#request-header-changes}

由此可以改写请求方法、路径和头部。改动 `Host` 行指向别的主机不会生效，原主机仍被保留；`Content-Length` 与 `Transfer-Encoding` 也保持原值。若替换结果不是合法头部文本，本次修改会被放弃。

### 执行顺序 {#request-header-order}

所有命中的 `request-header` 行在请求头重写阶段按列表顺序执行，每一行都以当前头部文本为输入，后一行能看到前一行改出的结果；各行条件则按阶段开始时判定。

## `response-header` {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### 空格 {#response-header-spaces}

正则与替换串都可包含空格，规则同 `request-header`：正则取第一个 `response-header ` 分隔点之前的文字，替换取之后的文字。

### 省略时 {#response-header-omitted}

正则必填；替换可为空，此时命中的文字被删去。

### `mitm.header-rewrite` 响应方向 {#response-header-target}

它落到 `mitm.header-rewrite` 的响应侧，在响应头重写阶段执行，早于响应体重写；正则和替换可含空格，替换允许为空。

### 替换范围 {#response-header-scope}

替换对象是整段响应头文本，状态行与全部响应头都包括在内；每处命中都会替换，替换串可引用捕获组。

### 可改内容 {#response-header-changes}

由此可以改写状态码与响应头；`Content-Length`、`Transfer-Encoding` 不会被改变，替换结果不成合法头部时整个修改被放弃。

### 执行顺序 {#response-header-order}

所有命中的 `response-header` 行在响应头重写阶段按列表顺序执行，后一行基于前一行留下的头部文本；其条件按阶段开始时判定。
