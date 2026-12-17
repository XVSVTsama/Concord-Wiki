# <span class="concord-new-title">Rules</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#rules}

Each `rules` item is one rule line, using Stash rule types and policy syntax; omitted, no rules are added:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Rules sit before the profile's own rules and match in list order; the policy field is required. Common types include `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `IP-CIDR`, `GEOIP`, `RULE-SET`, `NETWORK`, `PROTOCOL`, and `DST-PORT`; policies are `DIRECT`, `REJECT`, or outbound names from the configuration.

## <span class="concord-new-title">`RULE-SET,extra,DIRECT`</span> {#rule-set}

The payload can be a rule-set name declared in [`rule-providers`](rule-providers.md#rule-providers), a URL, `LAN`, `SYSTEM`, or an attachment file; the policy decides the outbound for connections matching that set.
