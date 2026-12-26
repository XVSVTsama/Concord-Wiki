---
description: "Concord MITM Quantumult X 重写：script-request-header、script-request-body、script-response-header、script-response-body、script-echo-response 与 script-analyze-echo-response 类型。"
---

# 脚本类型

Quantumult X 提供六种脚本重写类型，按请求或响应阶段在报文的头部或正文处运行脚本。它们都进入 `mitm.script`，并共用脚本路径、名称、正文对象与超时的读取规则。

## 脚本路径 {#rewrite-script-path}

类型名之后的第一个空白分隔字段是脚本路径，必须给出：它要么是远程 URL，要么是模块附件中的相对路径。同行其余以空白分隔的字段会被丢弃。

## 脚本名 {#rewrite-script-name}

脚本名取自路径的文件名部分；计算前会先去掉路径中 `?` 或 `#` 及其后面的内容。

## `mitm.script` {#rewrite-script-target}

所有脚本行最终落入 `mitm.script` 列表。

## 同一阶段内 {#rewrite-script-stage}

同一请求阶段或响应阶段中，URL 正则与头部条件都命中的第一条脚本会运行，其余命中的脚本不再执行。

## body {#rewrite-script-body}

脚本中的 `body` 在正文是 UTF-8 时是字符串，否则是 `Uint8Array` 字节数组。

## bodyBytes {#rewrite-script-bodybytes}

`bodyBytes` 始终是 `ArrayBuffer`，可直接按二进制处理。`$done` 返回的正文可以写 `body` 或 `bodyBytes`；两者都写且 `body` 与原正文相同的情况下，以 `bodyBytes` 为准。

## 运行超时 {#rewrite-script-timeout}

脚本运行超时默认为 5 秒；脚本行里额外写的 `timeout` 字段会被当作无用的空白字段丢弃，不会改变超时。

## `script-request-header` {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### 脚本路径 {#script-request-header-path}

必填，取类型名后的第一个空白字段，规则同文首「脚本路径」。

### 运行时机 {#script-request-header-when}

在请求发出之前、请求头到达时运行；此时还没有请求正文，`$request.body` 不会出现。

### `$done` 结果 {#script-request-header-done}

`$done` 可以改写 URL 与请求头，也可以直接给出响应或中止请求。

## `script-request-body` {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### 脚本路径 {#script-request-body-path}

必填，规则同文首「脚本路径」。

### 运行时机 {#script-request-body-when}

在请求发出之前运行，完整的请求正文放在 `$request.body`；正文为空时这个属性不会出现。

### `$done` 结果 {#script-request-body-done}

`$done` 可以改写 URL、请求头和请求体，也能直接给出响应或中止请求。

## `script-response-header` {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### 脚本路径 {#script-response-header-path}

必填，规则同文首「脚本路径」。

### 运行时机 {#script-response-header-when}

在响应头到达、正文尚未读取时运行，此时 `$response.body` 不会出现。

### 上下文对象 {#script-response-header-vars}

脚本同时可访问 `$request` 与 `$response`：`$request` 是原始请求且不带正文，`$response` 提供状态码与响应头。

### `$done` 结果 {#script-response-header-done}

`$done` 可以修改状态码与响应头，也可以中止响应。

## `script-response-body` {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### 脚本路径 {#script-response-body-path}

必填，规则同文首「脚本路径」。

### 运行时机 {#script-response-body-when}

在响应返回之后、交给客户端之前运行，完整响应正文在 `$response.body`，正文为空时该属性不出现；`$request` 的提供方式与 `script-response-header` 相同。

### 上下文对象 {#script-response-body-vars}

`$request` 是原始请求且没有正文；`$response` 带有状态码、响应头与响应体，可用 `$response.body` 或 `$response.bodyBytes` 读取正文。

### `$done` 结果 {#script-response-body-done}

`$done` 可以修改状态码、响应头与响应体，也可以中止响应。

## `script-echo-response` {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### 脚本路径 {#script-echo-response-path}

必填，规则同文首「脚本路径」。

### 运行时机 {#script-echo-response-when}

在请求阶段、请求头到达时运行，由脚本生成应答；脚本给出响应后，请求不会发往上游。

### `$request.body` {#script-echo-response-body}

此时正文尚未读取，`$request.body` 不会出现。

## `script-analyze-echo-response` {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### 脚本路径 {#script-analyze-echo-response-path}

必填，规则同文首「脚本路径」。

### 运行时机 {#script-analyze-echo-response-when}

同样在请求阶段运行并由脚本生成应答，但会等到完整请求体后再执行；脚本给出响应后请求不发往上游。

### 与 `script-echo-response` 的区别 {#script-analyze-echo-response-diff}

两者的差别在于它等待完整请求体：请求体放在 `$request.body`，正文为空时该属性不会出现。
