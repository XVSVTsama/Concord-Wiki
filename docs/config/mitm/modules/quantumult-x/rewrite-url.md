---
description: "Concord MITM Quantumult X 重写：url 与 url-and-header 类型。"
---

# URL 条件

所有 Quantumult X 重写都以 URL 正则作为首要条件，并可选择再附加请求头条件。`url` 表示只按 URL 判定，`url-and-header` 则同时要求请求头文本匹配。

## `url` {#url}

`url` 是最基本的条件标记：只用 URL 正则判断是否命中，具体的重写类型接在它后面。

```text
^https://ads\.example\.com/ url reject-dict
```

### 位置 {#url-position}

`url` 关键字位于 URL 正则之后、重写类型名之前。

### 省略时 {#url-omitted}

这个关键字必须写：一行里既没有 `url` 也不是 `url-and-header` 形式时，不会被当作 Quantumult X 重写行。

### 命中判定 {#url-matching}

是否命中只取决于 URL 正则能否在完整 URL 中匹配，不检查请求头。

### 类型的作用 {#url-type}

`url` 后面的类型决定这一行进入哪个重写列表、在哪个阶段执行，详见各重写类型页面。

## `url-and-header` {#url-and-header}

`url-and-header` 在 URL 正则之外再加一个请求头正则：只有两者都命中时本行才执行。

```text
^https://api\.example\.com/ (?i)^User-Agent: MyApp url-and-header reject-200
```

### 位置 {#url-and-header-position}

`url-and-header` 写在 URL 正则与请求头正则之后、类型名之前，两侧以空白隔开。

### 请求头正则 {#url-and-header-regex}

请求头正则取 URL 正则之后、`url-and-header` 之前的全部文字，因此它可以包含空格。

### 省略时 {#url-and-header-omitted}

URL 正则和请求头正则都必须写出：缺少请求头正则时这一行无法按 `url-and-header` 读取；为空也算缺少。

### 命中判定 {#url-and-header-matching}

URL 与请求头文本两个条件都匹配成功，本行才会执行。

### 请求头文本 {#url-and-header-text}

```text
GET /path HTTP/1.1
Host: api.example.com
User-Agent: MyApp

```

匹配用的请求头文本从请求行开始，之后每行是一个 `名: 值` 头部；每行以 CRLF 结束，最后再补一个空行。

### 请求行 {#url-and-header-request-line}

请求行只有请求方法、路径和 HTTP 版本，目标主机放在紧随其后的 `Host:` 行中。

### 适用类型 {#url-and-header-types}

任何重写类型都可以附带这个条件，响应类和脚本类同样可以；比较的对象始终是请求头。

### 阶段内判定 {#url-and-header-stage}

在同一个阶段里，各行附带的请求头条件都以阶段开始时的头文字为准，前面行做的头部改写不会影响后面行对条件的判断。
