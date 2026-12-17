# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-url-rewrite}

HTTP URL 改写用正则匹配完整 URL，可透明改写、重定向或拒绝请求。`rewrite` 与 `url-rewrite` 是别名；类型为列表，每项一个字符串：

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

## <span class="concord-new-title">`^http://example\.com/ https://example.com/ 302`</span> {#url-rewrite-form}

每项由 URL 正则、替换内容和动作组成，三段以空格分隔且本身不含空格。正则对完整 URL 做搜索匹配，只执行第一条命中的项；替换只改命中的部分，并支持 `$1`、`${1}`、`$0` 与 `$$`。

拒绝与重定向直接应答，后续阶段不再执行；`transparent` / `header` 改写后，`mock` 按新 URL 判定命中。

## <span class="concord-new-title">reject</span> {#reject}

替换可省，或写 `-`；拒绝请求，效果与规则命中 `REJECT` 相同。

## <span class="concord-new-title">reject-200</span> {#reject-200}

替换可省，或写 `-`；以 200 空响应应答。

## <span class="concord-new-title">reject-img</span> {#reject-img}

替换可省，或写 `-`；以 200 应答 1×1 GIF。

## <span class="concord-new-title">reject-dict</span> {#reject-dict}

替换可省，或写 `-`；以 200 应答 `{}`。

## <span class="concord-new-title">reject-array</span> {#reject-array}

替换可省，或写 `-`；以 200 应答 `[]`。

## <span class="concord-new-title">302</span> {#302}

替换必填；以 302 重定向，`Location` 为替换给出的目标，空正文。

## <span class="concord-new-title">307</span> {#307}

替换必填；以 307 重定向，`Location` 为替换给出的目标，空正文。

## <span class="concord-new-title">transparent</span> {#transparent}

替换必填；改写请求 URL 后转发，不向客户端返回重定向。

## <span class="concord-new-title">header</span> {#header}

替换必填；改写请求 URL 后转发，不向客户端返回重定向。
