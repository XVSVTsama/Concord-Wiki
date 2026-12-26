# url-rewrite {#http-url-rewrite}

`http.url-rewrite` 用正则匹配完整 URL，可透明改写、重定向或直接拒绝请求。`rewrite` 是 `url-rewrite` 的别名。配置为字符串列表，每项是一条规则：

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## `^http://example\.com/ https://example.com/ 302` {#url-rewrite-form}

每项通常由三段组成：URL 正则、替换文本和动作；三段以空白分隔，且各自不能包含空白。对于不需要替换文本的动作，也可以只写正则和动作两段，动作名不区分大小写。正则对完整 URL 做搜索匹配，规则按顺序检查，只执行第一条命中的规则；替换时只替换 URL 中被正则匹配到的首个片段，支持 `$1`、`${1}`、`$0` 与 `$$` 等写法。

拒绝和重定向会直接产生应答，不再进入后续处理；`transparent` / `header` 改写 URL 后会继续处理，`mock` 也按改写后的新 URL 判断是否命中。

## reject {#reject}

替换文本可以省略，也可以写 `-`。拒绝请求，与规则命中 `REJECT` 一样返回空正文的 404 响应。

## reject-200 {#reject-200}

替换文本可以省略，或写 `-`；以 200 状态和空正文应答。

## reject-img {#reject-img}

替换文本可以省略，或写 `-`；以 200 返回一张 1×1 GIF。

## reject-dict {#reject-dict}

替换文本可以省略，或写 `-`；以 200 返回 `{}`（`application/json`）。

## reject-array {#reject-array}

替换文本可以省略，或写 `-`；以 200 返回 `[]`（`application/json`）。

## 302 {#302}

替换文本必填；返回 302 重定向，`Location` 为替换结果，正文为空。

## 307 {#307}

替换文本必填；返回 307 重定向，`Location` 为替换结果，正文为空。

## transparent {#transparent}

替换文本必填。改写请求 URL 后继续转发，不向客户端返回重定向。

## header {#header}

替换文本必填。与 `transparent` 一样改写请求 URL 后继续转发，不返回重定向。
