---
description: "Concord MITM 重写行 header-rewrite：请求与响应头部的增删与替换。"
---

# header-rewrite {#header-rewrite}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

## 方向前缀 {#header-rewrite-direction}

未写方向前缀时默认作用于请求侧，即 `http-request`；响应侧需显式写 `http-response`。方向前缀和动作名称都不区分大小写。

## 执行顺序 {#header-rewrite-order}

所有命中的行按列表顺序依次应用，后续行操作的是前面行修改后的头部。

## 值取行尾余下文本 {#header-rewrite-value-to-end}

`header-add` 和 `header-replace` 把动作名与头部名之后的整行剩余内容作为值，因此值里可以包含空格。

## 正则替换 {#header-rewrite-regex}

正则替换的替换文本可引用捕获组。若 `header-replace-regex` 指定的头部不存在，或该头部没有匹配到正则，头部内容不做任何改变。

## 头部名大小写 {#header-rewrite-name-case}

查找和匹配头部名称时忽略大小写。

## 整头替换 {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

整头替换可以改动请求方法、路径和头部，也可以改动响应状态行与头部，但请求路径必须以 `/` 开头；请求发往的目标主机保持原样，`Host` 若被改成其他主机也会恢复为原主机，且不能借整头替换改写 `Content-Length` 或 `Transfer-Encoding`。

## header-add {#header-add}

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

再追加一个同名头部值。已有同名头部时两者并存，不会覆盖旧值。

## header-replace {#header-replace}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

把该头部原有的所有值替换成这里给出的单个值；若请求或响应里原本没有这个头部，则不做添加，保持原状。

## header-del {#header-del}

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

移除该名称下的全部头部值；头部本来不存在时也什么都不会改变。

## header-replace-regex {#header-replace-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

逐个对同名的每个头部值执行正则替换，每个值内部的所有匹配都会替换。

## header-text-replace {#header-text-replace}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```

把整个头部文本（包含起始行和所有头部行）当作字符串做正则替换，替换所有命中位置；因此请求方法、路径以及响应状态码和头部都可以一起被改写。
