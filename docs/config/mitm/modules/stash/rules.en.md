# <span class="concord-new-title">Rules</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#rules}

Each `rules` item is one rule line, with Surge `[Rule]` syntax; omitted, no rules are added:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Rules sit before the profile's own rules and match in list order; among policies, `DIRECT` is direct, `REJECT` and the like refuse, and the rest are outbound names from the profile.

## <span class="concord-new-title">`RULE-SET,<name>,<policy>`</span> {#rule-set}

The payload is a rule-set name declared in [`rule-providers`](rule-providers.md#rule-providers); the policy decides the outbound for connections matching that set.
