# IP 重写 {#ip-rewrite}

`[IP Rewrite]` 的每一行最终都会变成一条普通模块规则：依据地址族选用 `IP-CIDR` 或 `IP-CIDR6`，动作 `reject` 对应 `REJECT`，`drop` 对应 `REJECT-DROP`，并自动附上 `no-resolve`。转换后的规则与其他模块规则一起排在配置规则之前，依书写先后匹配；它只是普通规则集合的一部分，既不是独立的 IP 层前置钩子，也不区分 VIF 流量与代理服务器流量。

```text
[IP Rewrite]
203.0.113.0/24 = reject
2001:db8::/32 = drop
```

地址如果没有写前缀长度，会按单个主机地址补齐完整位长；`reflect` 动作不被支持，所在行会被忽略。

## `reject` {#reject}

该动作生成策略为 `REJECT` 的规则。

## `drop` {#drop}

该动作生成策略为 `REJECT-DROP` 的规则。
