---
description: "Concord MITM Quantumult X 重写：request-body、response-body、jsonjq-request-body 与 jsonjq-response-body 类型。"
---

# <span class="concord-new-title">`request-body` / `response-body` / `jsonjq-request-body` / `jsonjq-response-body`</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-title">`request-body`</span> {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### <span class="concord-new-title">空格</span> {#request-body-spaces}

### <span class="concord-new-title">省略时</span> {#request-body-omitted}

### <span class="concord-new-title">`mitm.body-rewrite` 请求方向</span> {#request-body-target}

落入 `mitm.body-rewrite` 的请求方向，在请求体重写阶段执行；正则与替换可含空格，替换可为空。

### <span class="concord-new-title">阶段位置</span> {#request-body-stage}

位于 URL 重写与 Map Local 之后，位于请求脚本之前。

### <span class="concord-new-title">替换范围</span> {#request-body-scope}

正则对请求体做替换，全部命中都换，替换可引用捕获组。

### <span class="concord-new-title">`^`、`$` 与 `.`</span> {#request-body-anchors}

`^`、`$` 分别命中每行行首与行尾，`.` 不跨行。

### <span class="concord-new-title">压缩正文</span> {#request-body-compressed}

压缩正文以解码后的文本参与判定与改写，改写后的正文为 UTF-8 文本，不带 `Content-Encoding`。

### <span class="concord-new-title">执行顺序</span> {#request-body-order}

## <span class="concord-new-title">`response-body`</span> {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### <span class="concord-new-title">空格</span> {#response-body-spaces}

### <span class="concord-new-title">省略时</span> {#response-body-omitted}

### <span class="concord-new-title">`mitm.body-rewrite` 响应方向</span> {#response-body-target}

落入 `mitm.body-rewrite` 的响应方向，在响应体重写阶段执行。

### <span class="concord-new-title">阶段位置</span> {#response-body-stage}

位于响应头重写之后，位于响应脚本之前。

### <span class="concord-new-title">替换范围</span> {#response-body-scope}

正则对响应体做替换，其余同 `request-body`。

## <span class="concord-new-title">`jsonjq-request-body`</span> {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### <span class="concord-new-title">jq 表达式</span> {#jsonjq-request-body-expr}

取值是一个 jq 表达式，取类型之后全部文字，可含空格，整体被一对单引号或双引号括起时，引号去掉。

### <span class="concord-new-title">省略时</span> {#jsonjq-request-body-omitted}

表达式必填，无默认表达式。

### <span class="concord-new-title">`mitm.body-rewrite` 请求方向 jq 形式</span> {#jsonjq-request-body-target}

落入 `mitm.body-rewrite` 的请求方向 jq 形式，在请求体重写阶段执行。

### <span class="concord-new-title">正文</span> {#jsonjq-request-body-body}

请求体为单个 JSON 值，表达式给出的第一个值成为新正文。

### <span class="concord-new-title">无输出时</span> {#jsonjq-request-body-no-output}

表达式无输出时，正文保持原样。

### <span class="concord-new-title">执行顺序</span> {#jsonjq-request-body-order}

## <span class="concord-new-title">`jsonjq-response-body`</span> {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### <span class="concord-new-title">jq 表达式</span> {#jsonjq-response-body-expr}

### <span class="concord-new-title">省略时</span> {#jsonjq-response-body-omitted}

### <span class="concord-new-title">`mitm.body-rewrite` 响应方向 jq 形式</span> {#jsonjq-response-body-target}

落入 `mitm.body-rewrite` 的响应方向 jq 形式，在响应体重写阶段执行。

### <span class="concord-new-title">正文</span> {#jsonjq-response-body-body}

响应体为单个 JSON 值，表达式给出的第一个值成为新正文；表达式、省略与无输出同 `jsonjq-request-body`。

### <span class="concord-new-title">无输出时</span> {#jsonjq-response-body-no-output}

### <span class="concord-new-title">执行顺序</span> {#jsonjq-response-body-order}
