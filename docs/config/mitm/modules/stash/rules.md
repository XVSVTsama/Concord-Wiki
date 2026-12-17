# <span class="concord-new-title">规则</span> <span class="concord-new-badge">✦ Concord 引入</span> {#rules}

`rules` 每项一行规则，支持常见 Surge 的 `[Rule]` 形式但不涵盖全部语法；省略时无规则并入：

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

规则排在配置自身规则之前，按列表顺序逐条匹配；省略策略列时默认为 `DIRECT`。`FINAL`、`MATCH` 和设备专用规则会被拒绝；策略中 `DIRECT` 为直连、`REJECT` 等为拒绝，其余为配置中的出站名。

## <span class="concord-new-title">`RULE-SET,extra,DIRECT`</span> {#rule-set}

载荷可以是 [`rule-providers`](rule-providers.md#rule-providers) 中声明的规则集名、URL、`LAN`、`SYSTEM` 或附件文件，策略决定命中该集的连接的出站。
