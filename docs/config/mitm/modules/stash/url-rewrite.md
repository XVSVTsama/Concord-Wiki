# <span class="concord-new-title">url-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-url-rewrite}

别名 `rewrite` 与 `url-rewrite` 相同，两键的条目同属一个
列表语义：

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

类型：列表，每项一个字符串。省略时：无 URL 重写条目。

## <span class="concord-new-title">`<URL 正则> [<替换>] <类型>`</span> {#url-rewrite-form}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

三段都以空格分隔、本身不含空格。

## <span class="concord-new-title">正则匹配</span> {#url-rewrite-matching}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

正则对完整 URL 做搜索匹配。只执行第一条命中的项。

## <span class="concord-new-title">替换与捕获组</span> {#url-rewrite-replacement}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

替换只替换命中的那一段，未命中的前后部分保留。替换可引用捕获组，如上例 `$1`。

## <span class="concord-new-title">拒绝与重定向</span> {#url-rewrite-direct-answer}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

拒绝与重定向直接应答，后续阶段不再执行。

## <span class="concord-new-title">`transparent` / `header` 之后</span> {#url-rewrite-after}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

`transparent` / `header` 改写后，`mock` 按新 URL 判定命中。

## <span class="concord-new-title">reject</span> {#reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject
    - ^https://ads\.example\.com/ - reject
```

替换可省，或写 `-`。以 404 空响应应答，不发往上游。

## <span class="concord-new-title">reject-200</span> {#reject-200}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-200
    - ^https://ads\.example\.com/ - reject-200
```

替换可省，或写 `-`。以 200 空响应应答。

## <span class="concord-new-title">reject-img</span> {#reject-img}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-img
    - ^https://ads\.example\.com/ - reject-img
```

替换可省，或写 `-`。以 200 应答 1×1 GIF。

## <span class="concord-new-title">reject-dict</span> {#reject-dict}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-dict
    - ^https://ads\.example\.com/ - reject-dict
```

替换可省，或写 `-`。以 200 应答 `{}`。

## <span class="concord-new-title">reject-array</span> {#reject-array}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ reject-array
    - ^https://ads\.example\.com/ - reject-array
```

替换可省，或写 `-`。以 200 应答 `[]`。

## <span class="concord-new-title">302</span> {#302}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 302
```

替换必填。以 302 重定向，`Location` 为替换给出的目标，空正文。

## <span class="concord-new-title">307</span> {#307}

```yaml
http:
  url-rewrite:
    - ^http://example\.com/ https://example.com/ 307
```

替换必填。以 307 重定向，`Location` 为替换给出的目标，空正文。

## <span class="concord-new-title">transparent</span> {#transparent}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 transparent
```

替换必填。以替换改写 URL 后转发，不通知客户端。

## <span class="concord-new-title">header</span> {#header}

```yaml
http:
  url-rewrite:
    - ^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

替换必填。以替换改写 URL 后转发，不通知客户端。
