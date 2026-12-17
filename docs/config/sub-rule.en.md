# Sub-rules

`sub-rules` defines named rule lists that can be referenced from the main rules with `SUB-RULE`.

Keys are sub-rule names; values are lists of rule strings. The rules use the same syntax as the main rules; see [routing rules](rules/index.md).

```{.yaml linenums="1"}
sub-rules:
  rule1:
    - DOMAIN-SUFFIX,baidu.com,DIRECT
    - MATCH,PROXY
  sub-rule2:
    - IP-CIDR,1.1.1.1/32,REJECT
    - IP-CIDR,8.8.8.8/32,ss1
    - DOMAIN,dns.alidns.com,REJECT

rules:
- SUB-RULE,(DOMAIN-SUFFIX,example.com),rule1
- MATCH,DIRECT
```

## Referencing

In the main rules, write `SUB-RULE,(condition),sub-rule-name`.

When a connection satisfies the condition in parentheses, matching proceeds through the corresponding sub-rule list in order. The matched rule decides the outbound; if no sub-rule matches, matching returns to the parent rules.

Multiple conditions can be combined inside the parentheses.

A sub-rule can itself reference other sub-rules with `SUB-RULE`.

Referencing a non-existent sub-rule name inside a sub-rule causes an error when the configuration is loaded. The `rule` field of `listeners` also takes a sub-rule name.

If the target of a `SUB-RULE` in the main rules is not a sub-rule name but the name of an existing proxy or proxy group, that rule is accepted but never matches. If the target is neither, loading the configuration fails with an error.

The `target-sub-rule` field of the rematch outbound also takes a sub-rule name. If it cannot be found, rematching falls back to the main rules.

Connections from the corresponding inbound or outbound start matching from that sub-list.
