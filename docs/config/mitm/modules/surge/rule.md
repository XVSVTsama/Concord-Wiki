# <span class="concord-new-title">规则</span> {#rule}

`[Rule]` 中的规则按从上到下的顺序匹配，第一条命中的规则决定策略。把更具体的规则放在更通用的规则前，并以 `FINAL` 作为默认策略。

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy
DOMAIN-KEYWORD,ads,REJECT
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
RULE-SET,https://example.com/list.txt,Proxy
FINAL,DIRECT
```

每行通常由 `类型,载荷,策略` 组成；载荷含逗号时用引号括起。策略可以是代理、策略组、`DIRECT` 或 REJECT 系列。策略后可追加选项。注释可用 `#`、`;` 或 `//`。

## 常用类型
#types

| 类型 | 匹配内容 |
| --- | --- |
| `DOMAIN` | 完整主机名 |
| `DOMAIN-SUFFIX` | 主机名及其子域名 |
| `DOMAIN-KEYWORD` | 含指定字符串的主机名 |
| `DOMAIN-WILDCARD` | 通配模式匹配的主机名 |
| `IP-CIDR` / `IP-CIDR6` | IPv4 / IPv6 地址范围 |
| `GEOIP` | 目标 IP 的国家或地区 |
| `IP-ASN` | 目标 IP 所属 ASN |
| `USER-AGENT` | HTTP User-Agent |
| `URL-REGEX` | 请求 URL 正则 |
| `DEST-PORT` / `SRC-PORT` | 目标 / 来源端口 |
| `SRC-IP` | 客户端来源地址 |
| `IN-PORT` | 请求进入 Surge 的端口 |
| `PROTOCOL` | 连接协议 |
| `PROCESS-NAME` | macOS 来源进程 |
| `SCRIPT` | `rule` 脚本结果 |
| `RULE-SET` | 规则集 |
| `AND` / `OR` / `NOT` | 逻辑组合 |
| `FINAL` | 其余所有请求 |

## 常用选项
#options

- `no-resolve`：IP、GeoIP、ASN 或规则集匹配时不触发 DNS 解析。
- `extended-matching`：域名规则同时检查 TLS SNI 和 HTTP Host。
- `requires-resolve`：运行 `SCRIPT` 规则前先解析地址。
- `update-interval=<秒>`：设置 URL 规则集或域名集的更新间隔；负数表示停用自动更新。
- `pre-matching`：让支持的 REJECT 规则在连接早期匹配。

```text
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
RULE-SET,https://example.com/list.txt,REJECT,update-interval=43200
```

IP 类型规则遇到域名时可能触发一次 DNS 解析；需要避免解析时使用 `no-resolve`。