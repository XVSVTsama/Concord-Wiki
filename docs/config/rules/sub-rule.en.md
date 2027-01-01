# Sub-rules

`sub-rules` defines named rule sets that the main rules can reference through `SUB-RULE`.

Each entry's key is the sub-rule name and its value is a list of rule strings; see [routing rules](index.md) for rule syntax.

```{.yaml linenums="1"}
sub-rules:
  rule1:
    - DOMAIN-SUFFIX,baidu.com,DIRECT # no match: return to the parent list
  sub-rule2:
    - IP-CIDR,1.1.1.1/32,REJECT
    - IP-CIDR,8.8.8.8/32,ss1
    - DOMAIN,dns.alidns.com,REJECT
  rule2:
    - SUB-RULE,(NETWORK,UDP),rule1 # reference inside a sub-rule
    - MATCH,PROXY

rules:
  - SUB-RULE,(DOMAIN-SUFFIX,example.com),rule1
  - SUB-RULE,(AND,((DOMAIN-SUFFIX,example.com),(NETWORK,TCP))),rule2
  - MATCH,DIRECT

listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    rule: rule1 # start matching from rule1
```
