# 子规则

`sub-rules` 用来定义具名的规则集合，主规则可以通过 `SUB-RULE` 引用这些集合。

每一项的键为子规则名称，值为规则字符串列表；规则写法见[路由规则](index.md)。

```{.yaml linenums="1"}
sub-rules:
  rule1:
    - DOMAIN-SUFFIX,baidu.com,DIRECT
    - DOMAIN-SUFFIX,ads.example.com,PASS-RULE # 跳过本条分支，继续子规则
    - DOMAIN-SUFFIX,skip.example.com,PASS # 退出子规则，回主规则继续；未命中同样回父列表
  sub-rule2:
    - IP-CIDR,1.1.1.1/32,REJECT
    - IP-CIDR,8.8.8.8/32,ss1
    - DOMAIN,dns.alidns.com,REJECT
  rule2:
    - SUB-RULE,(NETWORK,UDP),rule1 # 子规则内引用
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
    target-sub-rule: rule1 # 经 rematch 跳转到子规则

listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    rule: rule1 # 从 rule1 开始匹配
```
