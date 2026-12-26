# Rules {#rules}

Each `rules` item is one rule line in the rule type and policy column format; when the key is omitted, no rules are merged in. Rules match one by one in list order:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Override rules are placed before the target configuration's own rules and match one by one in list order; an omitted policy column is treated as `DIRECT`. `FINAL`, `MATCH`, and rule types that depend on device information are rejected. Common types include `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `IP-CIDR`, `GEOIP`, `RULE-SET`, `NETWORK`, `PROTOCOL`, and `DST-PORT`; the policy column may contain `DIRECT`, the `REJECT` family of built-in policies, or an outbound name.

## `RULE-SET,extra,DIRECT` {#rule-set}

The payload can be a rule-set name declared in [`rule-providers`](rule-providers.md#rule-providers), a URL, the built-in sets `LAN` / `SYSTEM`, or an attachment file name of the module; connections matching this rule set choose their outbound according to the policy given on this line.
