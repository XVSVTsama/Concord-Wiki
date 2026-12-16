# <span class="concord-new-title">Rule sets</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#ruleset-page}

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

Each line in the section is one policy-less rule, of the same types as `[Rule]`, optionally ending with `no-resolve`; the referencing line's policy decides the outbound when a rule in the set matches, `no-resolve` inside the set still takes effect, sections of the same name in several modules become one set holding every module's lines, and omitting this section means no inline set.
