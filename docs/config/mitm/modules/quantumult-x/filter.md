# <span class="concord-new-title">过滤规则</span> <span class="concord-new-badge">✦ Concord 新增</span> {#filter}

过滤规则按域名、IP 等条件决定连接走哪条策略。一行一条：

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

完整形式是 `<类型>,<载荷>,<策略>[,选项…]`。
类型不分大小写，策略必填。

| 类型 | 匹配同 Surge | 载荷 |
|---|---|---|
| `host` | `DOMAIN` | 域名 |
| `host-suffix` | `DOMAIN-SUFFIX` | 域名后缀 |
| `host-keyword` | `DOMAIN-KEYWORD` | 域名关键词 |
| `host-wildcard` | `DOMAIN-WILDCARD` | 带 `*` 的域名 |
| `ip-cidr` | `IP-CIDR` | IPv4 CIDR |
| `ip6-cidr` | `IP-CIDR6` | IPv6 CIDR |
| `geoip` | `GEOIP` | 国家代码 |
| `ip-asn` | `IP-ASN` | ASN |
| `user-agent` | `USER-AGENT` | User-Agent 匹配串 |

- 模块规则排在配置规则之前。
- 策略 `proxy` 的作用同 `PROXY`，其余策略与选项同 Surge 的
  `[Rule]`（如 `reject`、`direct`、经 `module-policy` 映射的名字）。
