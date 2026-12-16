# <span class="concord-new-title">规则与远程规则集</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rule-remote-rule}

`[Rule]` 的基本写法同 Surge，行排在配置自身规则之前。
Loon 的另外两种写法为：

```text
DOMAIN-SUFFIX,example.com
DOMAIN-SUFFIX,example.com,no-resolve
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

### <span class="concord-new-title">DOMAIN-SUFFIX,example.com,no-resolve</span> {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

第三段写选项或留空的行，策略为
`DIRECT`。选项位于载荷之后，写法同 Surge 的选项，如
`no-resolve`。

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

整行写 `<规则集
URL>,<策略>[,选项…]`，引用一个远程规则集；策略省略时为
`DIRECT`，选项位于策略之后。

### <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

策略省略时，策略为 `DIRECT`。

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
```

`update-interval` 是 `[Rule]` 中 URL 规则集行的选项，
值是更新间隔秒数，写在策略之后。负数时不更新；
省略时更新间隔为宿主缺省。同行的 `no-resolve` 表示
命中时不触发 DNS 解析。

`[Remote Rule]` 一行一个远程规则集：

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

URL 是规则集地址，必填，写在行首；其后是策略与选项。

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
```

`policy` 是该远程规则集的策略，值是策略名。策略也可
写成 URL 之后的位置参数，如
`https://cdn.test/rules.txt,Proxy`。省略时策略为
`DIRECT`。位置参数只在 URL 之后的第一段成立；
`policy=` 可写在 URL 之后的任一段，写在位置参数
之后时以 `policy=` 的值为准。集内规则命中时使用
该策略。

### <span class="concord-new-title">tag</span> {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

`tag` 是该远程规则集的名称，值是文本，写在 URL 之后
的逗号分段中，省略时无名称。`tag` 只决定名称，
不改变规则集地址与策略；与 `policy`、`enabled` 的
先后不限。

### <span class="concord-new-title">enabled</span> {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
```

`enabled` 决定该行是否启用。`enabled=false` 的行
不启用，规则集不进入规则；省略时启用。名称与
`false` 不区分大小写。
