---
description: "Concord MITM Quantumult X 重写：request-body、response-body、jsonjq-request-body 与 jsonjq-response-body 类型。"
---

# 正文重写

正文重写有两组：用正则替换的 `request-body` 与 `response-body`，以及用 jq 改写 JSON 的 `jsonjq-request-body` 与 `jsonjq-response-body`。它们按请求或响应方向分别进入 `mitm.body-rewrite`。

## `request-body` {#request-body}

```text
^https://api\.example\.com/login url request-body "password":"[^"]*" request-body "password":""
```

### 空格 {#request-body-spaces}

正则与替换串都可以包含空格。行内再次出现的 `request-body ` 是分隔点：之前是正则，之后是替换串。

### 省略时 {#request-body-omitted}

正则必填；替换串可留空，留空时命中的文字会被删除。

### `mitm.body-rewrite` 请求方向 {#request-body-target}

它进入 `mitm.body-rewrite` 的请求侧，在请求体重写阶段运行；正则和替换可含空格，替换允许为空。

### 阶段位置 {#request-body-stage}

请求体重写位于 URL 重写与 Map Local 之后，位于请求脚本之前。

### 替换范围 {#request-body-scope}

正则作用于整个请求体，所有命中位置都会替换，替换串可以用 `$1` 等引用捕获组。

### `^`、`$` 与 `.` {#request-body-anchors}

正则以多行模式运行：`^` 和 `$` 分别对应每行的开头与结尾，`.` 不跨行匹配。

### 压缩正文 {#request-body-compressed}

gzip 或 deflate 压缩的正文会先解码成文本再参与改写；一旦改写发生，正文按 UTF-8 发送并移除 `Content-Encoding`。不是有效 UTF-8 的正文不会执行改写。

### 执行顺序 {#request-body-order}

请求方向的所有正文重写按列表顺序执行，前面的行改过的正文会成为后面行的输入，最终发送最后的结果。

## `response-body` {#response-body}

```text
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
```

### 空格 {#response-body-spaces}

正则和替换串都可含空格，并由再次出现的 `response-body ` 分成前后两部分，与 `request-body` 的规则一致。

### 省略时 {#response-body-omitted}

正则必填，替换可为空；替换留空时删除命中的文字。

### `mitm.body-rewrite` 响应方向 {#response-body-target}

它进入 `mitm.body-rewrite` 的响应侧，在响应体重写阶段运行。

### 阶段位置 {#response-body-stage}

响应体重写排在响应头重写之后、响应脚本之前。

### 替换范围 {#response-body-scope}

正则作用于整个响应体，其余行为（多行、捕获组、压缩处理与串行执行）都与 `request-body` 相同。

## `jsonjq-request-body` {#jsonjq-request-body}

```text
^https://api\.example\.com/track url jsonjq-request-body del(.device_id)
```

### jq 表达式 {#jsonjq-request-body-expr}

jq 表达式取类型名之后的全部文字，允许包含空格；如果整段恰好被一对单引号或双引号包住，最外层引号会被去掉再使用。

### 省略时 {#jsonjq-request-body-omitted}

表达式必须给出，没有默认表达式；留空时该行无法读取。

### `mitm.body-rewrite` 请求方向 jq 形式 {#jsonjq-request-body-target}

它以 jq 形式进入 `mitm.body-rewrite` 的请求侧，在请求体重写阶段执行。

### 正文 {#jsonjq-request-body-body}

请求体要是一个 JSON 值；jq 表达式输出的第一个值成为新的正文。正文不是合法 JSON 时保持不变。

### 无输出时 {#jsonjq-request-body-no-output}

表达式没有任何输出时，正文保持原样。

### 执行顺序 {#jsonjq-request-body-order}

它和请求方向的其他正文重写按列表顺序执行：jq 行使用前面行改写后的正文，它的输出也会交给后面的行。

## `jsonjq-response-body` {#jsonjq-response-body}

```text
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
```

### jq 表达式 {#jsonjq-response-body-expr}

表达式写法与 `jsonjq-request-body` 相同：取类型之后的全部文字，可含空格，整段外层成对引号会被去掉。

### 省略时 {#jsonjq-response-body-omitted}

表达式必填，留空时该行无法读取。

### `mitm.body-rewrite` 响应方向 jq 形式 {#jsonjq-response-body-target}

它以 jq 形式进入 `mitm.body-rewrite` 的响应侧，在响应体重写阶段执行。

### 正文 {#jsonjq-response-body-body}

响应体必须是单个 JSON 值，表达式输出的第一个值成为新正文；不是 JSON 时正文保持不变，读取表达式的方式与请求方向相同。

### 无输出时 {#jsonjq-response-body-no-output}

表达式无输出时，响应正文保持原样。

### 执行顺序 {#jsonjq-response-body-order}

它与其他响应方向正文重写按列表顺序执行，后面的行基于前面改写后的正文继续处理。
