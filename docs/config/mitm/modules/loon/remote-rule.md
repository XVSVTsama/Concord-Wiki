# <span class="concord-new-title">远程规则集</span> <span class="concord-new-badge">✦ Concord 新增</span> {#remote-rule}

### <span class="concord-new-title">URL</span> {#url}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

URL 是规则集地址，必填。

### <span class="concord-new-title">policy</span> {#policy}

```text
https://cdn.test/rules.txt,policy=Proxy
```

`policy` 是该远程规则集的策略，值是策略名。

#### <span class="concord-new-title">位置参数</span>

```text
https://cdn.test/rules.txt,Proxy
```

#### <span class="concord-new-title">缺省</span>

```text
https://cdn.test/rules.txt
```

省略时策略为 `DIRECT`。

#### <span class="concord-new-title">policy=</span>

```text
https://cdn.test/rules.txt,Proxy,policy=DIRECT
```

位置参数只在 URL 之后的第一段成立。`policy=` 可写在 URL
之后的任一段，写在位置参数之后时以 `policy=` 的值为准。

#### <span class="concord-new-title">命中时</span>

```text
https://cdn.test/rules.txt,policy=Proxy
```

集内规则命中时使用该策略。

### <span class="concord-new-title">tag</span> {#tag}

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```

`tag` 是该远程规则集的名称，省略时无名称。与 `policy`、`enabled` 的先后不限。

### <span class="concord-new-title">enabled</span> {#enabled}

```text
https://cdn.test/rules.txt,Proxy,enabled=false
```

`enabled` 决定该行是否启用。`enabled=false` 的行不
启用，规则集不进入规则。省略时启用。

#### <span class="concord-new-title">大小写</span>

```text
https://cdn.test/rules.txt,Proxy,ENABLED=FALSE
```

名称与 `false` 不区分大小写。
