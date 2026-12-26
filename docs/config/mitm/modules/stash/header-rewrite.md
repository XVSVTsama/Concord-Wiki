# header-rewrite {#http-header-rewrite}

`http.header-rewrite` 用于增删改请求头或响应头。配置为字符串列表，每一项是一条规则，命中的规则按配置顺序执行。

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## `^https://api\.example\.com/ request-add X-Client stash` {#header-rewrite-form}

动作名由阶段前缀和操作组成：`request-` 或 `response-` 决定作用于请求还是响应，其后接 `add`、`del`、`replace` 或 `replace-regex`。所有命中的规则会按列表顺序依次执行，后一条规则能看到前一条修改后的头部；头名匹配不区分大小写。

## add {#header-rewrite-add}

值取动作名和头名之后的整行剩余文本，可以包含空格。它会在头部追加一个值；如果同名头已经存在，新值会与原值并存。

## del {#header-rewrite-del}

不需要写值；该规则会删除这个头的全部值。

## replace {#header-rewrite-replace}

值同样是行尾剩余文本，可以包含空格。头存在时，会用它替换该头的全部旧值；头不存在时这条规则不产生改动。

## replace-regex {#header-rewrite-replace-regex}

值的格式为 `<正则> <替换>`。正则作用于该头的每个值并替换全部匹配，替换文本可以包含空格，也支持捕获组；头不存在或没有匹配时保持不变。
