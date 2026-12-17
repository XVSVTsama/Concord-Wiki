# <span class="concord-new-title">规则</span> <span class="concord-new-badge">✦ Concord 引入</span> {#rule-remote-rule}

Loon 规则用于选择请求使用的策略。插件规则策略限于 `DIRECT`、`REJECT` 系列与 `PROXY`，未指定策略时默认 `DIRECT`。规则来源优先级为本地规则 > 插件规则 > 订阅规则；域名目标先匹配域名规则，未命中时再解析 DNS 并匹配 IP 规则。

### <span class="concord-new-title">DOMAIN-SUFFIX,example.com,no-resolve</span> {#payload-form}

```text
DOMAIN-SUFFIX,example.com,no-resolve
DOMAIN-SUFFIX,example.com
```

第三段写选项或留空。

### <span class="concord-new-title">https://cdn.test/rules.txt,Proxy</span> {#url-form}

```text
https://cdn.test/rules.txt,Proxy
https://cdn.test/rules.txt
```

引用一个远程规则集；同行的 `tag` 不生效。

### <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com
https://cdn.test/rules.txt
```

策略省略时，策略为 `DIRECT`。

### <span class="concord-new-title">update-interval</span> {#update-interval}

```text
https://cdn.test/rules.txt,Proxy,update-interval=86400
https://cdn.test/rules.txt,Proxy,update-interval=-1
https://cdn.test/rules.txt,Proxy,no-resolve
```

`update-interval` 是更新间隔秒数，负数时不更新，省略时为宿主缺省；同行的 `no-resolve` 表示命中时不触发 DNS 解析。
