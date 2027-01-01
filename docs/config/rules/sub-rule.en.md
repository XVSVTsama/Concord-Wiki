# Sub-rules

`sub-rules` defines named rule sets that the main rules can reference through `SUB-RULE`.

Each entry's key is the sub-rule name and its value is a list of rule strings; see [routing rules](index.md) for rule syntax.

```{.yaml linenums="1"}
sub-rules:
  rule1:
    - DOMAIN-SUFFIX,baidu.com,DIRECT
    - DOMAIN-SUFFIX,ads.example.com,PASS-RULE # skip this branch, stay in the sub-rule
    - DOMAIN-SUFFIX,skip.example.com,PASS # leave the sub-rule, resume the main list; no match does the same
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
  - SUB-RULE,(OR,((DOMAIN-SUFFIX,example.org),(NETWORK,UDP))),sub-rule2
  - SUB-RULE,(NOT,((DOMAIN-SUFFIX,example.net))),sub-rule2
  - DOMAIN-SUFFIX,openai.com,use-rule1
  - MATCH,DIRECT

proxies:
  - name: use-rule1
    type: rematch
    target-sub-rule: rule1 # jump to a sub-rule via rematch

listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    rule: rule1 # start matching from rule1
```
