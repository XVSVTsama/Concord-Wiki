# 子规则

`sub-rules` 定义具名的规则列表，可在主规则中以 `SUB-RULE` 引用。

键为子规则名，值为规则字符串列表。见[路由规则](rules/index.md)。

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

## 引用方式

主规则写 `SUB-RULE,(条件),子规则名`。

连接满足括号内条件时，进入对应子规则列表逐条匹配。由命中的规则决定出站。

子规则列表没有命中时，返回父规则列表继续匹配。

括号内可组合多个条件。

子规则内部也可再用 `SUB-RULE` 引用其他子规则。子规则之间不得循环引用。



主规则引用不存在的子规则名时会报错。若目标名称已被代理或策略组占用，该规则可以被接受，但永远不会命中；嵌套子规则和 `listeners` 的 `rule` 字段引用不存在的名称时会报错。

`listeners` 的 `rule` 字段填写子规则名。rematch 出站的 `target-sub-rule` 字段在找不到对应子规则时，回退到主规则继续匹配。

对应入站或出站的连接，从指定的子列表开始匹配。
