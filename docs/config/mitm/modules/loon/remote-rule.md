# 远程规则集 {#remote-rule}

`[Remote Rule]` 段每行声明一个远程规则集，行首必须是 http(s) URL，其后用逗号写策略与开关。插件规则的策略同样支持 `DIRECT`、内置 `REJECT` 系列或具名策略；具名策略经 `module-policy` 映射，未映射时找同名出站。行内可出现的参数如下。

### URL {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

规则集地址是行的第一段且不能省略；不是 http(s) URL 的行会读取失败。后续参数都写在 URL 之后，以逗号分隔。

### policy {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

`policy=` 指定该规则集的策略名，集内规则命中时使用这个策略；没有写时按 `DIRECT`。紧跟在 URL 后的第一个位置参数（不带 `=`）也会被当作策略名，但只有这个位置有这个含义。`policy=` 可以出现在 URL 之后的任意一段；如果同时也写了位置参数，以 `policy=` 的值为准。

### tag {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

`tag` 会被忽略，也不会成为规则集的名字；远程规则集在内部按 URL 的哈希命名。它与 `policy`、`enabled` 的先后位置不影响解析。

### enabled {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

`enabled=false` 会让这一行不启用，规则集不加入规则列表；键名和 `false` 都不区分大小写，写成其他值或省略时视为启用。
