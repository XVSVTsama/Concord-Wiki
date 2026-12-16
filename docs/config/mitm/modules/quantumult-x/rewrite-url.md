---
description: "Concord MITM Quantumult X 重写：url 与 url-and-header 类型。"
---

# <span class="concord-new-title">`url` / `url-and-header`</span> <span class="concord-new-badge">✦ Concord 新增</span>

## <span class="concord-new-title">`url`</span> {#url}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">位置</span> {#url-position}

### <span class="concord-new-title">省略时</span> {#url-omitted}

### <span class="concord-new-title">命中判定</span> {#url-matching}

本行只按 URL 正则判定命中。

### <span class="concord-new-title">类型的作用</span> {#url-type}

`url` 之后的类型决定本行落入哪个列表与在哪个阶段执行，见各类型节。

## <span class="concord-new-title">`url-and-header`</span> {#url-and-header}

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### <span class="concord-new-title">位置</span> {#url-and-header-position}

### <span class="concord-new-title">请求头正则</span> {#url-and-header-regex}

请求头正则可含空格，取 URL 正则之后、`url-and-header` 之前的全部文字。

### <span class="concord-new-title">省略时</span> {#url-and-header-omitted}

### <span class="concord-new-title">命中判定</span> {#url-and-header-matching}

URL 与请求头文本两者都命中时，本行才执行。

### <span class="concord-new-title">请求头文本</span> {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

请求头文本第一行是请求行，其后每行一个 `名: 值`，行尾 CRLF，末尾一个空行。

### <span class="concord-new-title">请求行</span> {#url-and-header-request-line}

请求行只含方法、路径与版本，主机在紧随其后的 `Host:` 行。

### <span class="concord-new-title">适用类型</span> {#url-and-header-types}

本条件对全部类型都可带，包括响应类与脚本类，判定依据始终是请求头。

### <span class="concord-new-title">阶段内判定</span> {#url-and-header-stage}

同一阶段内，各行的头部条件按该阶段开始时的头部判定。
