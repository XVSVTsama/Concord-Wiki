# 规则集 {#ruleset}

`RULE-SET` 把若干条规则归到同一个策略下使用。它的载荷可以是远程 URL、内置的 `LAN`/`SYSTEM`、由 `[Ruleset <name>]` 声明的内联段，或模块 `attachments` 中提供的附件；多个模块若写了同名的内联规则集，会汇总成同一个集合。

```text
[Ruleset Streaming]
DOMAIN-SUFFIX,netflix.com
DOMAIN-SUFFIX,netflix.net
IP-CIDR,203.0.113.0/24,no-resolve

[Rule]
RULE-SET,Streaming,StreamingProxy
RULE-SET,https://example.com/streaming.list,Proxy
RULE-SET,LAN,DIRECT
```

## 来源顺序 {#sources}

解析规则集载荷时，依次按以下优先级识别：先看是否为 URL，再看是否等于内置的 `SYSTEM` 或 `LAN`，接着查有没有同名 `[Ruleset <name>]` 内联段，最后才到模块附件里寻找。

## 规则集文件 {#file}

外部规则集文件每行只写一条规则，不携带策略；可以包含注释，也能在单行末尾写选项：

```text
# 注释
DOMAIN-SUFFIX,example.com
IP-CIDR,203.0.113.0/24,no-resolve
IP-ASN,13335
```

规则集文件里不允许出现 `FINAL` 或 `MATCH`。无法解析的行会被忽略，同时记下警告。

## 选项 {#options}

- `no-resolve`：集合内所有规则匹配时都不触发 DNS 解析。
- `update-interval=<秒>`：配置 URL 规则集的重新下载周期；键名区分大小写。省略时使用宿主默认值，写 0 或负数则不自动更新。
- `extended-matching` 可以写在行上，但对规则集不起作用，集合内部的域名规则不会因此去检查 SNI 或 Host。

```text
RULE-SET,https://example.com/social.list,Proxy,no-resolve,update-interval=43200
```

`[Ruleset <name>]` 内联段沿用 `[Rule]` 的规则写法，区别在于每行不需要写策略。
