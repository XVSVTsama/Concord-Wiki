---
description: "Concord MITM 重写行 url-rewrite：URL 替换、重定向与拒绝动作。"
---

# url-rewrite {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
^https://ads\.example\.com/ reject-dict
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

`url-rewrite` 只运行第一条命中的规则。动作名区分大小写，必须使用小写；省略动作时默认为 `header`，即用替换 URL 改写请求目标后继续发送。拒绝类动作不需要替换 URL，可用 `_` 占位。带 `url-and-header` 时，只有 URL 与请求头文本都匹配才会执行。

## 替换范围 {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

URL 改写只替换第一处命中的片段，前后没有被匹配的内容原样保留；替换文本中可以引用捕获组。

## 带替换 URL 的动作 {#url-rewrite-with-replacement}

`header`、`302`、`307` 都需要一个有效的替换 URL，且不能写 `_`。

## 不带替换 URL 的动作 {#url-rewrite-reject-actions}

`reject`、`reject-200`、`reject-img`、`reject-tinygif`、`reject-dict`、`reject-array` 不使用替换 URL，直接生成应答。

## header 之后 {#after-header-action}

`header` 动作改写目标后，后续的 Map Local 会按新的 URL 判断是否命中；`url-rewrite` 列表本身不会再次执行。

## 拒绝与重定向之后 {#after-reject-or-redirect}

拒绝类和重定向动作会立刻生成响应，Map Local、请求体处理以及后续阶段都不会再运行。

## header {#header}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

只把请求目标改到替换 URL 后继续发送，客户端不会收到重定向或任何提示。

## 302 {#302}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

直接返回 302 状态码，`Location` 设为替换 URL，正文为空。

## 307 {#307}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

直接返回 307 状态码，`Location` 同样设为替换 URL，正文为空。

## reject {#reject}

```text
^https://tracker\.example\.com/ _ reject
```

返回状态码 404 的空响应，请求不会发往上游。

## reject-200 {#reject-200}

```text
^https://api\.example\.com/ _ reject-200
```

返回状态码 200 的空响应。

## reject-img {#reject-img}

```text
^https://ads\.example\.com/banner reject-img
```

返回 200，正文为 1×1 的 GIF 图片，并带有 `Content-Type: image/gif`。

## reject-tinygif {#reject-tinygif}

```text
^https://ads\.example\.com/banner reject-tinygif
```

`reject-tinygif` 与 `reject-img` 相同，返回 200 和 1×1 GIF，`Content-Type` 为 `image/gif`。

## reject-dict {#reject-dict}

```text
^https://ads\.example\.com/ reject-dict
```

返回 200，正文为 `{}`，`Content-Type` 为 `application/json`。

## reject-array {#reject-array}

```text
^https://ads\.example\.com/list reject-array
```

返回 200，正文为 `[]`，`Content-Type` 为 `application/json`。
