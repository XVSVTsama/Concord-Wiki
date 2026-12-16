# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ Concord 新增</span> {#http-header-rewrite}

类型：列表，每项一个字符串。省略时：无头部重写条目。

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## <span class="concord-new-title">`<URL 正则> <阶段>-<动作> <头名> [值]`</span> {#header-rewrite-form}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

阶段写 `request` 或 `response`，决定改请求头还是响应头。

## <span class="concord-new-title">执行顺序</span> {#header-rewrite-order}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
```

命中的项全部按列表顺序执行。后面的项看到前面改过的头部。

## <span class="concord-new-title">头名匹配</span> {#header-rewrite-name-matching}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

头名匹配不区分大小写。

## <span class="concord-new-title">add</span> {#header-rewrite-add}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

值是行尾余下文本，可含空格。追加一个头，已有同名头时并存。

## <span class="concord-new-title">del</span> {#header-rewrite-del}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

不写值。删该头的全部值。

## <span class="concord-new-title">replace</span> {#header-rewrite-replace}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace Server concord
```

值是行尾余下文本，可含空格。把该头的全部值换成这一个。

## <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

值是 `<正则> <替换>`。对该头的每个值做正则替换，全部命中都换；替换可含空格、可引用捕获组。
