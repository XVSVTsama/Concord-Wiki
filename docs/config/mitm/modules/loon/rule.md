# <span class="concord-new-title">规则</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rule-remote-rule}

`[Rule]` 的基本写法同 Surge，行排在配置自身规则之前。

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

第三段写选项或留空的行，策略为 `DIRECT`。

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

引用一个远程规则集；策略省略时为 `DIRECT`。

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

`update-interval` 是更新间隔秒数。

#### <span class="concord-new-title">负数与省略</span>

```text
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy
```

负数时不更新。省略时更新间隔为宿主缺省。

#### <span class="concord-new-title">no-resolve</span>

```text
https://cdn.test/rules.txt,Proxy,no-resolve
```

同行的 `no-resolve` 表示命中时不触发 DNS 解析。

```text
https://cdn.test/rules.txt,Proxy,tag=示例
```
