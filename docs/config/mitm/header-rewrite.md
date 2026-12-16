---
description: "Concord MITM 重写行 header-rewrite：请求与响应头部的增删与替换。"
---

# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#header-rewrite}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

```text
http-response ^https://api\.example\.com/ response-head "^HTTP/1\.1 200" header-add X-Seen yes
```

## <span class="concord-new-field">方向前缀</span> {#header-rewrite-direction}

```text
^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

方向前缀缺省为 `http-request`。前缀与动作名不区分大小写。

## <span class="concord-new-field">执行顺序</span> {#header-rewrite-order}

命中的行全部按列表顺序执行。后面的行看到前面改过的头部。

## <span class="concord-new-field">值取行尾余下文本</span> {#header-rewrite-value-to-end}

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

`header-add` 与 `header-replace` 的值取行尾余下全部文本，可含空格。

## <span class="concord-new-field">正则替换</span> {#header-rewrite-regex}

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

正则替换可引用捕获组。`header-replace-regex` 的目标头部不存在或没有命中时，头部保持不变。

## <span class="concord-new-field">头部名大小写</span> {#header-rewrite-name-case}

头部动作按名称查找头部时不区分大小写。

## <span class="concord-new-field">整头替换</span> {#header-rewrite-whole-head}

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
http-response ^https://api\.example\.com/ header-text-replace "^HTTP/1\.1 404" "HTTP/1.1 200"
```

整头替换后，请求的方法与路径、响应的状态码可与原值不同，路径以 `/` 开头。目标主机仍为原主机。

## <span class="concord-new-field">header-add</span> {#header-add}

追加一个头部。已有同名头部时并存，不覆盖

```text
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## <span class="concord-new-field">header-replace</span> {#header-replace}

把同名头部的全部值换成这一个。原本没有该头部时头部保持不变

```text
http-request ^https://api\.example\.com/ header-replace User-Agent MyApp/2.0 (iPhone)
```

## <span class="concord-new-field">header-del</span> {#header-del}

删除同名头部的全部值。原本没有时头部保持不变

```text
http-response ^https://api\.example\.com/ header-del X-Powered-By
```

## <span class="concord-new-field">header-replace-regex</span> {#header-replace-regex}

对同名头部的每个值做正则替换，值内全部命中都换

```text
http-request ^https://api\.example\.com/ header-replace-regex Cookie "session=([0-9a-f]+)" "session=$1; theme=dark"
```

## <span class="concord-new-field">header-text-replace</span> {#header-text-replace}

对整个头部文本做正则替换，全部命中都换，可改方法、路径、状态码与头部

```text
http-request ^https://api\.example\.com/legacy header-text-replace "^GET " "POST "
```
