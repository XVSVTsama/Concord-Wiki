# <span class="concord-new-title">规则</span> <span class="concord-new-badge">✦ Concord 新增</span> {#rules}

## <span class="concord-new-title">规则行形态</span> {#rule-line-form}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`rules` 每项一行规则，语法同 Surge 的 `[Rule]`。

## <span class="concord-new-title">位置与顺序</span> {#rules-position-order}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

规则排在配置自身规则之前，按列表顺序逐条匹配。

## <span class="concord-new-title">`RULE-SET,<名>,<策略>`</span> {#rule-set-reference}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

类型：列表，每项一行规则字符串。省略时：无规则并入。

策略的其余名字为配置中的出站名。

## <span class="concord-new-title">DIRECT</span> {#direct}

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
```

`DIRECT` 为直连。

## <span class="concord-new-title">REJECT</span> {#reject}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`REJECT` 等名字为拒绝。

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

`RULE-SET` 的载荷是 [`rule-providers`](rule-providers.md#rule-providers) 中声明的规则集名。

### <span class="concord-new-title">策略</span> {#rule-set-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

策略决定命中该集的连接的出站。
