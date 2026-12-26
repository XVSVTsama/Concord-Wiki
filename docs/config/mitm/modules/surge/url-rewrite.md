# URL 重写 {#url-rewrite}

`[URL Rewrite]` 中的规则以正则表达式匹配完整的请求 URL，命中后可以就地改写 URL、向客户端返回重定向响应，或直接拒绝该请求。

```text
[URL Rewrite]
^http://www\.google\.cn http://www.google.com header
^http://yachen\.com https://yach.me 302
^http://ad\.com/ad\.png _ reject
```

一行由三部分依次构成：匹配正则、替换值、动作类型，动作类型不写时按 `header` 处理。替换值里可以使用 `$1` 这样的捕获组引用。这些规则只作用于经过 HTTP 引擎的请求；HTTPS 请求需先为对应主机启用 MITM。

## `header` {#header}

命中后直接改动即将发出的请求地址；如果新地址换了主机，请求也会发往新主机，客户端收不到重定向响应。多条规则同时命中时只有第一条生效。替换出来的 URL 必须是合法的 `http` 或 `https` 地址，否则不会完成改写。

```text
^http://www\.google\.cn http://www.google.com header
```

## `302` 和 `307` {#redirect}

这类规则会给客户端一个重定向响应，替换值写入 `Location` 头。`307` 会沿用原来的请求方法与正文；`302` 对方法和正文的保留不作保证。

```text
^http://api\.example\.com/v1 https://api.example.com/v2 307
```

## `reject` {#reject}

匹配到 URL 后直接拒绝该请求。此时不会使用替换值，写 `_` 占位即可。