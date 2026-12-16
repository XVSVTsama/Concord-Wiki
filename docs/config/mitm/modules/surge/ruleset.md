# <span class="concord-new-title">规则集</span> <span class="concord-new-badge">✦ Concord 新增</span> {#ruleset-page}

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

段内每行一条无策略规则，类型同 `[Rule]` 各类型， 行尾可带 `no-resolve`。

### <span class="concord-new-title">引用形式</span>

```text
[Rule]
RULE-SET,Mine,REJECT
```

策略决定集内规则命中后的出站。

集内规则的 `no-resolve` 仍生效。

### <span class="concord-new-title">同名段</span>

同名段在多个模块中出现时，最终为一个集，包含各模块的行。

### <span class="concord-new-title">省略</span>

省略本段时没有内联集。
