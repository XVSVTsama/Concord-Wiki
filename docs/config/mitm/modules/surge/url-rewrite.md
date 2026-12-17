# <span class="concord-new-title">URL 重写</span> {#url-rewrite}

`[URL Rewrite]` 用正则匹配完整请求 URL，可原地改写、返回重定向，或拒绝请求。

```text
[URL Rewrite]
^http://www\.google\.cn http://www.google.com header
^http://yachen\.com https://yach.me 302
^http://ad\.com/ad\.png _ reject
```

每行依次是正则、替换值和类型；类型省略时为 `header`。替换值支持 `$1` 等捕获组引用。仅经过 HTTP 引擎的请求适用；HTTPS 必须先启用对应主机的 MITM。

## `header`
#header

直接修改请求，并在需要时将请求发往新主机；客户端不会收到重定向响应。多个规则命中时只执行第一条。替换 URL 必须是有效的 `http`、`https` 或 `ws` URL。

```text
^http://www\.google\.cn http://www.google.com header
```

## `302` 和 `307`
#redirect

向客户端返回重定向响应，替换值作为 `Location`。`307` 会保留原请求方法和正文，`302` 不保证这一点。

```text
^http://api\.example\.com/v1 https://api.example.com/v2 307
```

## `reject`
#reject

匹配后拒绝请求；替换值会被忽略，使用 `_` 占位。