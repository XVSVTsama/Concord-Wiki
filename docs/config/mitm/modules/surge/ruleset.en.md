# <span class="concord-new-title">Rule sets</span> <span class="concord-new-badge">✦ New in Concord</span> {#ruleset-page}

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

Each line in the section is a rule without a policy, of the types in `[Rule]`; a line may end with `no-resolve`.

### <span class="concord-new-title">Reference form</span>

```text
[Rule]
RULE-SET,Mine,REJECT
```

The policy decides the outbound when a rule in the set matches.

`no-resolve` on lines in the set still applies.

### <span class="concord-new-title">Sections of the same name</span>

When sections of the same name appear in several modules, the final set is one set holding every module's lines.

### <span class="concord-new-title">Omitted</span>

Omitting this section means no inline set.
