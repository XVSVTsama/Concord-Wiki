# <span class="concord-new-title">规则集</span> {#ruleset}

`RULE-SET` 将一组规则绑定到同一个策略。来源可以是内建集合、`[Ruleset <name>]` 内联段、本地文件或 URL。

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

## 来源顺序
#sources

规则集名称按以下顺序解析：内建 `SYSTEM` 或 `LAN`；配置中的 `[Ruleset <name>]`；`http://`、`https://` URL 或本地文件路径。

## 规则集文件
#file

外部文件每行一条不带策略的规则，允许注释和行级选项：

```text
# 注释
DOMAIN-SUFFIX,example.com
IP-CIDR,203.0.113.0/24,no-resolve
IP-ASN,13335
```

`FINAL` 不能放入规则集文件。无效行会被跳过并记录警告。

## 选项
#options

- `no-resolve`：让集合内规则都不触发 DNS 解析。
- `extended-matching`：让集合中的域名规则检查 SNI 和 HTTP Host。
- `update-interval=<秒>`：设置 URL 重新下载间隔，默认 86400 秒；负数停用自动更新。

```text
RULE-SET,https://example.com/social.list,Proxy,no-resolve,extended-matching,update-interval=43200
```

内联规则集使用与 `[Rule]` 相同的规则语法，但每行省略策略。