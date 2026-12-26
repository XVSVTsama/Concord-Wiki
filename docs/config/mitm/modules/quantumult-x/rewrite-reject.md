---
description: "Concord MITM Quantumult X 重写：reject、reject-200、reject-img、reject-dict 与 reject-array 类型。"
---

# 拒绝动作

`reject` 系列类型在 URL 重写阶段用本地生成的应答结束请求，请求不会发往上游；各类型的参数、状态码与正文如下。

## `reject` {#reject}

```text
^https://ads\.example\.com/ url reject
```

### 参数 {#reject-params}

类型名之后不接受任何参数，多写内容会使该行无法读取；类型名本身必须写。`reject-200`、`reject-img`、`reject-dict`、`reject-array` 同样不带参数。

### `mitm.url-rewrite` {#reject-target}

它进入 `mitm.url-rewrite`。

### 应答 {#reject-response}

命中后直接以 404 状态码和空正文应答，不再向上游发送。

### 后续阶段 {#reject-later}

Map Local 和后续请求阶段都不再执行。

### 第一条命中 {#reject-first}

它与其他 URL 重写按顺序匹配，只执行第一条命中的规则；如果前面的 URL 重写已经命中，本条不会生效。

## `reject-200` {#reject-200}

```text
^https://ads\.example\.com/ url reject-200
```

### 参数 {#reject-200-params}

不接受参数，多写内容会使该行无法读取。

### `mitm.url-rewrite` {#reject-200-target}

进入 `mitm.url-rewrite`。

### 应答 {#reject-200-response}

命中后直接返回 200 与空正文，不访问上游；其余行为同 `reject`。

## `reject-img` {#reject-img}

```text
^https://ads\.example\.com/banner url reject-img
```

### 参数 {#reject-img-params}

不接受参数，多写内容会使该行无法读取。

### `mitm.url-rewrite` {#reject-img-target}

进入 `mitm.url-rewrite`。

### 应答 {#reject-img-response}

命中后以 200 返回 1×1 GIF，`Content-Type` 为 `image/gif`，不访问上游；其余同 `reject`。

## `reject-dict` {#reject-dict}

```text
^https://ads\.example\.com/ url reject-dict
```

### 参数 {#reject-dict-params}

不接受参数，多写内容会使该行无法读取。

### `mitm.url-rewrite` {#reject-dict-target}

进入 `mitm.url-rewrite`。

### 应答 {#reject-dict-response}

命中后返回 200 与正文 `{}`，`Content-Type` 为 `application/json`，不访问上游；其余同 `reject`。

## `reject-array` {#reject-array}

```text
^https://ads\.example\.com/list url reject-array
```

### 参数 {#reject-array-params}

不接受参数，多写内容会使该行无法读取。

### `mitm.url-rewrite` {#reject-array-target}

进入 `mitm.url-rewrite`。

### 应答 {#reject-array-response}

命中后返回 200 与正文 `[]`，`Content-Type` 为 `application/json`，不访问上游；其余同 `reject`。
