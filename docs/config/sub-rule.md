# 子规则

`sub-rules` 用来定义具名的规则集合，主规则可以通过 `SUB-RULE` 引用这些集合。

每一项的键为子规则名称，值为规则字符串列表；规则写法见[路由规则](rules/index.md)。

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

主规则中的引用写作 `SUB-RULE,(条件),子规则名`。

连接满足括号内的条件时，匹配会进入对应的子规则列表并逐条判断，最终由命中的规则决定出站。

如果子规则列表没有规则命中，匹配会回到父规则列表继续执行。

括号内可以组合多个条件。

子规则内部也能再用 `SUB-RULE` 引用其他子规则，但引用关系不能形成环；循环引用会在加载配置时报错。



主规则引用不存在的子规则名会加载失败。若引用目标实际是某个代理或策略组的名称，规则会被接受，但检查输出会记录其永不命中且该规则不会匹配。嵌套在子规则中的引用以及 `listeners` 的 `rule` 字段指向不存在的名称时，加载会报错。

`listeners` 的 `rule` 字段填写起始子规则的名称。`rematch` 出站的 `target-sub-rule` 找不到对应子规则时，会回退到主规则列表继续匹配。

使用这些入口的连接会从指定的子规则列表开始匹配。
