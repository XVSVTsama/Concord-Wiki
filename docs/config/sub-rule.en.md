# Sub-rules

`sub-rules` defines named rule sets that the main rules can reference through `SUB-RULE`.

Each entry's key is the sub-rule name and its value is a list of rule strings; see [routing rules](rules/index.md) for rule syntax.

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

A reference in the main rules is written `SUB-RULE,(condition),sub-rule-name`.

When a connection satisfies the condition in parentheses, matching enters the corresponding sub-rule list and evaluates it rule by rule; the matched rule ultimately decides the outbound.

If no rule in the sub-rule list matches, matching returns to the parent rule list and continues.

Multiple conditions can be combined inside the parentheses.

A sub-rule can also reference other sub-rules with `SUB-RULE`, but the references must not form a cycle; a cyclic reference reports an error when loading the configuration.



A main rule referencing a non-existent sub-rule name fails to load. If the reference target is actually the name of a proxy or proxy group, the rule is accepted, but check output records that it never matches and the rule will not match. References nested in sub-rules, as well as the `rule` field of `listeners`, report an error on load when they point to a non-existent name.

The `rule` field of `listeners` takes the name of the starting sub-rule. When the `target-sub-rule` of the `rematch` outbound cannot find the corresponding sub-rule, it falls back to the main rule list to continue matching.

Connections using these entry points start matching from the specified sub-rule list.
