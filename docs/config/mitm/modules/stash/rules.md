# 规则 {#rules}

`rules` 的每一项是一行规则，使用规则类型与策略列格式；省略该键时不会并入任何规则。规则按列表顺序逐条匹配：

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

覆写规则会排在目标配置自身规则之前，并按列表顺序逐条匹配；省略策略列时按 `DIRECT` 处理。`FINAL`、`MATCH` 以及依赖设备信息的规则类型会被拒绝。常用类型包括 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR`、`GEOIP`、`RULE-SET`、`NETWORK`、`PROTOCOL` 和 `DST-PORT`；策略列可填写 `DIRECT`、`REJECT` 系列内建策略或出站名称。

## `RULE-SET,extra,DIRECT` {#rule-set}

载荷可以是 [`rule-providers`](rule-providers.md#rule-providers) 中声明的规则集名、一个 URL、内建集合 `LAN` / `SYSTEM`，或模块的附件文件名；命中该规则集的连接按这一行给出的策略选择出站。
