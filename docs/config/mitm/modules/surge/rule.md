# 规则 {#rule}

`[Rule]` 里的规则位于配置自身规则之前，逐行自上而下匹配，最先命中的一行决定策略；全部未命中时才交给配置原有规则继续匹配。`FINAL`、`MATCH` 以及设备专用规则都不会被接受，模块规则因此不能拿它们充当默认策略。

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy
DOMAIN-KEYWORD,ads,REJECT
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
RULE-SET,https://example.com/list.txt,Proxy
```

一般情况下，一行写成 `类型,载荷,策略` 三段，策略留空则落到 `DIRECT`。当载荷自身带逗号时，需要用双引号包住载荷。类型和选项名称不区分大小写，策略既可以是代理、策略组，也可以是 `DIRECT` 或 REJECT 系列的写法。更多选项接在策略之后；行内注释可使用 `#`、`;` 或 `//`。

## 常用类型 {#types}

| 类型 | 匹配内容 |
| --- | --- |
| `DOMAIN` | 主机名完全相等 |
| `DOMAIN-SUFFIX` | 主机名本身及其所有子域 |
| `DOMAIN-KEYWORD` | 主机名中是否包含给定关键字 |
| `DOMAIN-WILDCARD` | 主机名与通配模式匹配 |
| `DOMAIN-REGEX` | 用正则表达式匹配域名 |
| `IP-CIDR` / `IP-CIDR6` | 匹配 IPv4 / IPv6 网段 |
| `GEOIP` | 目标地址所属国家或地区 |
| `IP-ASN` | 目标地址归属的 ASN |
| `GEOSITE` | 指定的 geosite 分类集合 |
| `USER-AGENT` | HTTP 请求的 User-Agent |
| `URL-REGEX` | 用正则表达式匹配请求 URL |
| `DEST-PORT` / `SRC-PORT` | 目标端口 / 来源端口 |
| `SRC-IP` | 客户端来源地址 |
| `IN-PORT` | 请求进入 Surge 时使用的端口 |
| `PROTOCOL` | 连接使用的协议 |
| `NETWORK` | 连接所属的网络类型 |
| `PROCESS-NAME` / `PROCESS-PATH` | 发起连接的进程名 / 进程路径 |
| `SCRIPT` | 由 `rule` 脚本返回的结果 |
| `RULE-SET` | 引用一个规则集 |
| `AND` / `OR` / `NOT` | 按逻辑组合多个条件 |

## 常用选项 {#options}

- `no-resolve`：在匹配 IP、GeoIP、ASN 或规则集条目时不做 DNS 解析。
- `extended-matching`：让 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-WILDCARD` 额外检查拨号时使用的名字、嗅探得到的名字以及 MITM 请求中的 Host 头；没有经过嗅探时，SNI 不会参与判断。该选项不会作用于 `RULE-SET`、`URL-REGEX` 和 `DOMAIN-SET`。
- `requires-resolve`：执行 `SCRIPT` 规则前先完成地址解析。
- `update-interval=<秒>`：设定 URL 规则集或域名集的更新时间间隔。键名区分大小写；省略该键时采用宿主默认值，写 0 或负数则不自动更新。
- `pre-matching`：解析时会接受，当前不产生实际效果。

```text
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
RULE-SET,https://example.com/list.txt,REJECT,update-interval=43200
```

作为 IP 类规则的目标是域名时，匹配过程中可能顺带触发一次 DNS 查询；加上 `no-resolve` 时不触发该解析。
