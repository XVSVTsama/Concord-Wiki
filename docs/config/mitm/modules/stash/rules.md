# <span class="concord-new-title">规则</span> <span class="concord-new-badge">✦ Concord 引入</span> {#rules}

`rules` 每项一行规则，语法同 Surge 的 `[Rule]`；省略时无规则并入：

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

规则排在配置自身规则之前，按列表顺序逐条匹配；策略中 `DIRECT` 为直连、`REJECT` 等为拒绝，其余为配置中的出站名。

## <span class="concord-new-title">`RULE-SET,extra,DIRECT`</span> {#rule-set}

载荷是 [`rule-providers`](rule-providers.md#rule-providers) 中声明的规则集名，策略决定命中该集的连接的出站。
