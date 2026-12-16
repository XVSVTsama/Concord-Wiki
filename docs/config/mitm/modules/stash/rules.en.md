# <span class="concord-new-title">Rules</span> <span class="concord-new-badge">✦ New in Concord</span> {#rules}

## <span class="concord-new-title">Rule-line form</span> {#rule-line-form}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

Each `rules` entry is one rule line, with syntax as in Surge's `[Rule]`.

## <span class="concord-new-title">Position and order</span> {#rules-position-order}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

The rules are placed before the profile's own rules and matched in list order.

## <span class="concord-new-title">`RULE-SET,<name>,<policy>`</span> {#rule-set-reference}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Type: list, each entry one rule string. Omitted: no rules join.

Any other policy name is an outbound in the profile.

## <span class="concord-new-title">DIRECT</span> {#direct}

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
```

`DIRECT` is a direct connection.

## <span class="concord-new-title">REJECT</span> {#reject}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`REJECT` and its kin are rejections.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

The `RULE-SET` payload is the name of a rule set declared in [`rule-providers`](rule-providers.md#rule-providers).

### <span class="concord-new-title">Policy</span> {#rule-set-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Its policy decides the outbound for connections matching that set.
