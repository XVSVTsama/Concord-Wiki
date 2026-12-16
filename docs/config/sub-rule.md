# 子规则

`sub-rules` 定义具名的规则列表，可在主规则中以 `SUB-RULE` 引用。

键为子规则名，值为规则字符串列表。规则语法与主规则相同，见[路由规则](rules/index.md)。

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

括号内可组合多个条件，语法与逻辑规则相同。

子规则内部也可再用 `SUB-RULE` 引用其他子规则。子规则之间不得循环引用，循环引用会在加载配置时报错。

子规则内部引用不存在的子规则名，也会在加载配置时报错。

主规则的 `SUB-RULE` 目标不是子规则名、而是已有的代理或策略组名时，该规则永不命中，并给出提示。目标两者都不是时，加载配置报错。

`listeners` 的 `rule` 字段同样填写子规则名。rematch 出站的 `target-sub-rule` 字段也是。

对应入站或出站的连接，从该子列表开始匹配。
