# Sub-rules

`sub-rules` defines named rule lists that can be referenced from the main rules with `SUB-RULE`.

Keys are sub-rule names; values are lists of rule strings. The rule syntax is the same as in the main rules; see [routing rules](rules/index.md).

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

When a connection satisfies the condition in parentheses, matching proceeds through the corresponding sub-rule list in order. The matched rule decides the outbound.

Multiple conditions can be combined inside the parentheses, with the same syntax as logic rules.

A sub-rule can itself reference other sub-rules with `SUB-RULE`. Sub-rules must not reference each other cyclically; a cyclic reference causes an error when the configuration is loaded.

Referencing a non-existent sub-rule name inside a sub-rule also causes an error when the configuration is loaded.

If the target of a `SUB-RULE` in the main rules is not a sub-rule name but the name of an existing proxy or proxy group, that rule never matches and a hint is shown. If the target is neither, loading the configuration fails with an error.

The `rule` field of `listeners` also takes a sub-rule name. So does the `target-sub-rule` field of the rematch outbound.

Connections from the corresponding inbound or outbound start matching from that sub-list.
