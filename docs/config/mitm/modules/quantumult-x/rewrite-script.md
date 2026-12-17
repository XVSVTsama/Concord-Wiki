---
description: "Concord MITM Quantumult X 重写：script-request-header、script-request-body、script-response-header、script-response-body、script-echo-response 与 script-analyze-echo-response 类型。"
---

# <span class="concord-new-title">`script-request-header` / `script-request-body` / `script-response-header` / `script-response-body` / `script-echo-response` / `script-analyze-echo-response`</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-title">脚本路径</span> {#rewrite-script-path}

脚本类类型的参数首个字段是脚本路径，必填：远程 URL，或相对路径（模块附件）；其余空白分隔字段会丢弃。

## <span class="concord-new-title">脚本名</span> {#rewrite-script-name}

脚本名是路径的文件名部分，路径中的 `?`、`#` 之后部分不计入名字。

## <span class="concord-new-title">`mitm.script`</span> {#rewrite-script-target}

脚本落入 `mitm.script`。

## <span class="concord-new-title">同一阶段内</span> {#rewrite-script-stage}

同一阶段内 `pattern` 与头部条件都命中的第一条运行，其余不运行。

## <span class="concord-new-title">`body` 与 `bodyBytes`</span> {#rewrite-script-body}

脚本中 `body` 是字符串，非 UTF-8 时为字节，另有 `bodyBytes`。

## <span class="concord-new-title">运行超时</span> {#rewrite-script-timeout}

运行超时默认 5 秒；脚本行中的额外 `timeout` 字段不生效。

## <span class="concord-new-title">`script-request-header`</span> {#script-request-header}

```text
^https://api\.example\.com/ url script-request-header https://cdn.test/req.js
```

### <span class="concord-new-title">脚本路径</span> {#script-request-header-path}

### <span class="concord-new-title">运行时机</span> {#script-request-header-when}

请求发出前、请求头到达时运行，`$request.body` 不出现。

### <span class="concord-new-title">`$done` 结果</span> {#script-request-header-done}

`$done` 的结果可改 URL 与请求头，也可直接给出响应或中止请求。

## <span class="concord-new-title">`script-request-body`</span> {#script-request-body}

```text
^https://api\.example\.com/ url script-request-body https://cdn.test/req.js
```

### <span class="concord-new-title">脚本路径</span> {#script-request-body-path}

### <span class="concord-new-title">运行时机</span> {#script-request-body-when}

请求发出前运行，完整请求体在 `$request.body`，正文为空时该属性不出现。

### <span class="concord-new-title">`$done` 结果</span> {#script-request-body-done}

`$done` 的结果可改 URL、请求头与请求体，也可直接给出响应或中止请求。

## <span class="concord-new-title">`script-response-header`</span> {#script-response-header}

```text
^https://api\.example\.com/ url script-response-header https://cdn.test/resp.js
```

### <span class="concord-new-title">脚本路径</span> {#script-response-header-path}

### <span class="concord-new-title">运行时机</span> {#script-response-header-when}

响应返回后、响应头到达时运行，`$response.body` 不出现。

### <span class="concord-new-title">`$request` 与 `$response`</span> {#script-response-header-vars}

脚本中同时有 `$request` 与 `$response`，`$request` 是原请求，无正文。

### <span class="concord-new-title">`$done` 结果</span> {#script-response-header-done}

`$done` 的结果可改状态码与响应头，也可中止响应。

## <span class="concord-new-title">`script-response-body`</span> {#script-response-body}

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

### <span class="concord-new-title">脚本路径</span> {#script-response-body-path}

### <span class="concord-new-title">运行时机</span> {#script-response-body-when}

响应返回后、交给客户端前运行，完整响应体在 `$response.body`，正文为空时该属性不出现；`$request` 同 `script-response-header`。

### <span class="concord-new-title">`$request` 与 `$response`</span> {#script-response-body-vars}

### <span class="concord-new-title">`$done` 结果</span> {#script-response-body-done}

`$done` 的结果可改状态码、响应头与响应体，也可中止响应。

## <span class="concord-new-title">`script-echo-response`</span> {#script-echo-response}

```text
^https://api\.example\.com/ping url script-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">脚本路径</span> {#script-echo-response-path}

### <span class="concord-new-title">运行时机</span> {#script-echo-response-when}

在请求阶段、请求头到达时运行，由脚本生成应答，请求不发往上游。

### <span class="concord-new-title">`$request.body`</span> {#script-echo-response-body}

`$request.body` 不出现。

## <span class="concord-new-title">`script-analyze-echo-response`</span> {#script-analyze-echo-response}

```text
^https://api\.example\.com/echo url script-analyze-echo-response https://cdn.test/echo.js
```

### <span class="concord-new-title">脚本路径</span> {#script-analyze-echo-response-path}

### <span class="concord-new-title">运行时机</span> {#script-analyze-echo-response-when}

在请求阶段运行，由脚本生成应答，请求不发往上游。

### <span class="concord-new-title">与 `script-echo-response` 的区别</span> {#script-analyze-echo-response-diff}

区别是等完整请求体，请求体在 `$request.body`，正文为空时该属性不出现。
