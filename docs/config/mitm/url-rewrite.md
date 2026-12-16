---
description: "Concord MITM 重写行 url-rewrite：URL 替换、重定向与拒绝动作。"
---

# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
```

只执行第一条命中的行。动作名只认小写。

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1
```

缺省动作 `header`，改写 URL 后继续发送

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

```text
^https://ads\.example\.com/ reject-dict
```

```text
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
```

`_` 是替换 URL 的占位，效果同上

```text
^https://api\.example\.com/config url reject-dict
```

```text
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

URL 与请求头文本两者都命中时执行

## <span class="concord-new-field">替换范围</span> {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

替换 URL 只替换命中的那一段，未命中的前后部分保留。替换可引用捕获组。

## <span class="concord-new-field">带替换 URL 的动作</span> {#url-rewrite-with-replacement}

- `header`
- `302`
- `307`

替换 URL 必填且不为 `_`。

## <span class="concord-new-field">拒绝类动作</span> {#url-rewrite-reject-actions}

```text
^https://tracker\.example\.com/ _ reject
```

拒绝类动作不带替换 URL。

## <span class="concord-new-field">header 之后</span> {#after-header-action}

`header` 改写后，Map Local 按新 URL 判定命中。`url-rewrite` 不再执行。

## <span class="concord-new-field">拒绝与重定向之后</span> {#after-reject-or-redirect}

拒绝与重定向直接应答。Map Local 与后续阶段不再执行。

```text
^https://tracker\.example\.com/ _ reject
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

## <span class="concord-new-field">header</span> {#header}

改写请求 URL 后继续发送，不通知客户端

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## <span class="concord-new-field">302</span> {#302}

以 302 应答，`Location` 为替换 URL，空正文

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

## <span class="concord-new-field">307</span> {#307}

以 307 应答，其余同 `302`

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

## <span class="concord-new-field">reject</span> {#reject}

以 404 空响应应答，不发往上游

```text
^https://tracker\.example\.com/ _ reject
```

## <span class="concord-new-field">reject-200</span> {#reject-200}

以 200 空响应应答

```text
^https://api\.example\.com/ _ reject-200
```

## <span class="concord-new-field">reject-img</span> {#reject-img}

以 200 应答 1×1 GIF，`Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-img
```

## <span class="concord-new-field">reject-tinygif</span> {#reject-tinygif}

以 200 应答 1×1 GIF，`Content-Type: image/gif`

```text
^https://ads\.example\.com/banner reject-tinygif
```

## <span class="concord-new-field">reject-dict</span> {#reject-dict}

以 200 应答 `{}`，`Content-Type: application/json`

```text
^https://ads\.example\.com/ reject-dict
```

## <span class="concord-new-field">reject-array</span> {#reject-array}

以 200 应答 `[]`，`Content-Type: application/json`

```text
^https://ads\.example\.com/list reject-array
```
