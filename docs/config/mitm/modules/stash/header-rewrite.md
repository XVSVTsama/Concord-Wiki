# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-header-rewrite}

HTTP 头部改写允许增加、删除或替换请求头和响应头。类型为列表，每项一个字符串，按配置顺序执行。

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## <span class="concord-new-title">`^https://api\.example\.com/ request-add X-Client stash`</span> {#header-rewrite-form}

阶段写 `request` 或 `response`；命中的项全部按列表顺序执行，后面的项看到前面改过的头部，头名匹配不区分大小写。

## <span class="concord-new-title">add</span> {#header-rewrite-add}

值是行尾余下文本，可含空格；追加一个头，已有同名头时并存。

## <span class="concord-new-title">del</span> {#header-rewrite-del}

不写值；删该头的全部值。

## <span class="concord-new-title">replace</span> {#header-rewrite-replace}

值是行尾余下文本，可含空格；把该头的全部值换成这一个。

## <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

值是 `<正则> <替换>`；对该头的每个值做正则替换，全部命中都换，替换可含空格、可引用捕获组。
