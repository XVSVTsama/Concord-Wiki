# <span class="concord-new-title">规则集</span> <span class="concord-new-badge">✦ Concord 引入</span> {#ruleset-page}

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

段内每行一条无策略规则，类型同 `[Rule]` 各类型，行尾可带 `no-resolve`；引用行的策略决定集内规则命中后的出站，集内规则的 `no-resolve` 仍生效，同名段在多个模块中出现时最终为一个集、包含各模块的行，省略本段时没有内联集。
