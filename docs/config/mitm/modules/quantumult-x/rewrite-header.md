---
description: "Concord MITM Quantumult X 重写：request-header 与 response-header 类型。"
---

# <span class="concord-new-title">`request-header` / `response-header`</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-title">`request-header`</span> {#request-header}

```text
^https://api\.example\.com/ url request-header (\r\n)User-Agent:.+(\r\n) request-header $1User-Agent: MyApp$2
```

### <span class="concord-new-title">空格</span> {#request-header-spaces}

正则与替换都可含空格，正则以第一个 `request-header ` 分隔点之前为准。

### <span class="concord-new-title">省略时</span> {#request-header-omitted}

正则必填，替换可为空，此时命中的文字被删去。

### <span class="concord-new-title">`mitm.header-rewrite` 请求方向</span> {#request-header-target}

落入 `mitm.header-rewrite` 的请求方向，在请求头重写阶段执行，早于 URL 重写。

### <span class="concord-new-title">替换范围</span> {#request-header-scope}

正则对整个请求头文本做替换，请求行与全部头部都在内，全部命中都换，替换可引用捕获组。

### <span class="concord-new-title">可改内容</span> {#request-header-changes}

由此可改方法、路径与头部，目标主机仍为原主机。

### <span class="concord-new-title">执行顺序</span> {#request-header-order}

## <span class="concord-new-title">`response-header`</span> {#response-header}

```text
^https://api\.example\.com/ url response-header X-Ad: .+\r\n response-header X-Ad: none\r\n
```

### <span class="concord-new-title">空格</span> {#response-header-spaces}

### <span class="concord-new-title">省略时</span> {#response-header-omitted}

### <span class="concord-new-title">`mitm.header-rewrite` 响应方向</span> {#response-header-target}

落入 `mitm.header-rewrite` 的响应方向，在响应头重写阶段执行，早于响应体重写；正则与替换可含空格，替换可为空。

### <span class="concord-new-title">替换范围</span> {#response-header-scope}

正则对整个响应头文本做替换，状态行与全部头部都在内，全部命中都换，替换可引用捕获组。

### <span class="concord-new-title">可改内容</span> {#response-header-changes}

由此可改状态码与头部。

### <span class="concord-new-title">执行顺序</span> {#response-header-order}
