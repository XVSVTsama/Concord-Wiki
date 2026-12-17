# <span class="concord-new-title">远程规则集</span> <span class="concord-new-badge">✦ Concord 引入</span> {#remote-rule}

Loon 官方插件规则的策略限于 `DIRECT`、`REJECT` 系列与 `PROXY`，未指定时默认 `DIRECT`；`PROXY` 表示用户选择的策略组。以下 URL 规则集参数是 Concord 模块接受的输入格式。

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

URL 是规则集地址，必填。

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

`policy` 是该远程规则集的策略，值是策略名，集内规则命中时使用该策略；位置参数只在 URL 之后的第一段成立，`policy=` 可写在 URL 之后的任一段、写在位置参数之后时以 `policy=` 的值为准，省略时策略为 `DIRECT`。

### <span class="concord-new-title">tag</span> {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

`tag` 是远程规则集名称，省略时不设置名称；与 `policy`、`enabled` 的先后不限。

### <span class="concord-new-title">enabled</span> {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

`enabled` 决定该行是否启用，`enabled=false` 的行不启用、规则集不进入规则，省略时启用；名称与 `false` 不区分大小写。
