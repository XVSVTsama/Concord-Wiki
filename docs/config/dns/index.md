---
description: "Concord DNS 配置：上游服务器、fake-ip、hosts、nameserver-policy 与解析流程。"
---

# DNS

```{.yaml linenums="1"}
dns:
  enable: true
  cache-algorithm: arc
  cache-max-size: 0
  prefer-h3: false
  use-hosts: true
  use-system-hosts: true
  append-system: false
  respect-rules: false
  listen: 0.0.0.0:1053
  listen-routing-mark: 0
  ipv6: false
  ipv6-timeout: 100
  default-nameserver:
    - 223.5.5.5
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  # fake-ip-range6: fdfe:dcba:9876::1/64
  fake-ip-filter-mode: blacklist
  fake-ip-filter:
    - '*.lan'
  fake-ip-ttl: 1
  nameserver-policy:
    '+.arpa': '10.0.0.1'
    'geosite:cn':
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
    'rule-set:cn':
      - https://doh.pub/dns-query
  nameserver:
    - https://doh.pub/dns-query
    - https://dns.alidns.com/dns-query
  fallback:
    - tls://8.8.4.4
    - tls://1.1.1.1
  proxy-server-nameserver:
    - https://doh.pub/dns-query
  proxy-server-nameserver-policy:
    'www.yournode.com': '114.114.114.114'
  direct-nameserver:
    - system
  direct-nameserver-follow-policy: false
  fallback-filter:
    geoip: true
    geoip-code: CN
    geosite:
      - gfw
    ipcidr:
      - 240.0.0.0/4
      - 0.0.0.0/32
      - 127.0.0.1/32
      - 100.64.0.0/10
    domain:
      - '+.google.com'
      - '+.facebook.com'
      - '+.youtube.com'
  fallback-lazy-query: false
```

各服务器列表的写法见 [DNS 类型](./type.md)，解析顺序见 [解析流程](./diagram.md)。

## enable

是否启用，默认关闭。如为 `false`，则使用系统 DNS 解析。启用时 `nameserver` 不能为空。

## cache-algorithm

支持的算法：

- `lru`：Least Recently Used，默认值（未填写或填写其他值时同）
- `arc`：Adaptive Replacement Cache

## cache-max-size

DNS 缓存容量（条目数），默认 `0`（使用默认容量 4096）；填正数时按该数值设置。

## prefer-h3

DOH 优先使用 HTTP/3，默认关闭。

## listen

DNS 服务监听，支持 UDP、TCP，格式为 `地址:端口`。默认空，不开启监听。

## listen-routing-mark

DNS 监听 socket 的 routing mark，默认 `0`（不设置）。

## ipv6

是否解析 IPv6，默认关闭。为 `false` 时 AAAA 查询返回空解析；生效还要求顶层 `ipv6` 为 `true`。

## ipv6-timeout

单位毫秒，默认 `100`。同时查询 A 与 AAAA 时，A 结果返回后最多再等该时长收取 AAAA 结果；填 `0` 按 100 毫秒处理。

## enhanced-mode

可选值 `normal`/`fake-ip`/`redir-host`，默认 `redir-host`。

- `normal`：直接返回上游解析结果，不记录 IP 与域名的对应关系
- `redir-host`：返回真实 IP 并记录对应关系，后续连接可由 IP 还原域名
- `fake-ip`：分配 `fake-ip-range`（及 `fake-ip-range6`）内的地址并记录对应关系，连接时由该地址还原域名

## fake-ip-range

fake-ip 下的 IPv4 段设置，须为 IPv4 CIDR，默认 `198.18.0.1/16`。

## fake-ip-range6

fake-ip 下的 IPv6 段设置，须为 IPv6 CIDR，默认空。仅在顶层 `ipv6` 与 `dns.ipv6` 均为 `true` 时分配 IPv6 fake-ip。

fake-ip 模式下两者不能同时为空。

## fake-ip-filter

fake-ip 过滤，默认包含 `dns.msftncsi.com`、`www.msftncsi.com`、`www.msftconnecttest.com`。

`blacklist`/`whitelist` 模式下，值支持域名通配：`*.example.com` 匹配一级子域名，`+.example.com` 匹配域名本身及所有子域名，`.example.com` 匹配所有子域名，`*` 也可位于中间一级，如 `test.*.example.com`。

也可引入域名集合 `geosite:<集合名>`、`rule-set:<规则集名>`，集合名可用逗号分隔多个。

## fake-ip-filter-mode

可选 `blacklist`/`whitelist`/`rule`，默认 `blacklist`。

- `blacklist`：命中 `fake-ip-filter` 的域名返回真实 IP，其余返回 fake-ip
- `whitelist`：只有命中才返回 fake-ip，其余返回真实 IP
- `rule`：`fake-ip-filter` 按规则逐行书写，自上而下首条命中决定结果，无命中时返回 fake-ip。规则类型仅限域名类 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-REGEX`、`DOMAIN-WILDCARD`、`GEOSITE`、`RULE-SET`、`MATCH`，目标只能是 `fake-ip` 或 `real-ip`

```{.yaml linenums="1"}
dns:
  enhanced-mode: fake-ip
  fake-ip-filter-mode: rule
  fake-ip-filter:
    - RULE-SET,reject-domain,real-ip
    - GEOSITE,gfw,fake-ip
    - DOMAIN,www.baidu.com,real-ip
    - DOMAIN-SUFFIX,qq.com,real-ip
    - DOMAIN-SUFFIX,jd.com,fake-ip
    - MATCH,fake-ip
```

## fake-ip-ttl

配置 fake-ip 查询返回的 TTL（秒），默认 `1`，小于 1 时按 1 处理，非必要情况下请勿修改。

## use-hosts

是否回应配置中的 [hosts](./hosts.md)，默认开启。

## use-system-hosts

是否查询系统 hosts，默认开启。仅在启用 `dns` 时生效。

## append-system

在 `nameserver` 末尾追加 `system://`，默认关闭；列表中已有 `system` 或 `system://` 时不重复追加。

## respect-rules

`nameserver`、`nameserver-policy` 与 `fallback` 的 DNS 连接遵守[路由规则](../rules/index.md)，默认关闭。启用时必须配置 `proxy-server-nameserver`。

## default-nameserver

默认 DNS，用于解析 DNS 服务器的域名。至少填写一个。

每项须为纯 IP 或 `system`，可带端口，也可使用加密 DNS 写法，但主机部分仍须为 IP，如 `tls://223.5.5.5:853`。

默认值为 `114.114.114.114`、`223.5.5.5`、`8.8.8.8`、`1.0.0.1`。

## nameserver-policy

指定域名查询的解析服务器，优先于 `nameserver`/`fallback` 查询，命中时只使用该条目的服务器。

键支持域名通配、`geosite:<集合名>` 与 `rule-set:<规则集名>`，均可用逗号分隔多个，如 `geosite:cn,private`、`a.com,b.com`。

域名通配中完整域名优先于 `*` 通配，`*` 通配优先于 `+` 通配，`*` 也可位于中间一级。不同类的键按书写顺序匹配，首个命中的生效。

值支持字符串/数组。

## proxy-server-nameserver

代理节点域名解析服务器，仅用于解析代理节点的域名，如果不填则遵循 `nameserver-policy`、`nameserver` 和 `fallback` 的配置。

## proxy-server-nameserver-policy

格式同 `nameserver-policy`，仅用于节点域名解析，当且仅当 `proxy-server-nameserver` 不为空时生效。

## direct-nameserver

用于 direct 出口域名解析的 DNS 服务器，如果不填则遵循 `nameserver-policy`、`nameserver` 和 `fallback` 的配置。

## direct-nameserver-follow-policy

是否遵循 `nameserver-policy`，默认不遵守，仅当 `direct-nameserver` 不为空时生效。

## nameserver

默认的域名解析服务器。默认值：

```{.yaml linenums="1"}
dns:
  nameserver:
    - https://doh.pub/dns-query
    - tls://223.5.5.5:853
```

同一列表内的服务器并发查询，取首个可用结果。

## fallback

后备域名解析服务器，一般情况下使用境外 DNS，保证结果可信。仅对 A/AAAA/CNAME 查询生效，判定方式见 `fallback-filter`。

## fallback-filter

后备域名解析服务器筛选，仅在配置了 `fallback` 时读取。满足条件的将使用 `fallback` 结果或只使用 `fallback` 解析。

域名类条件（`geosite`、`domain`）命中的查询只使用 `fallback`。其余查询的结果 IP 命中 IP 类条件（`geoip`、`ipcidr`），或 `nameserver` 查询失败、结果为空时，使用 `fallback` 结果。

默认 `geoip: false`、`geoip-code` 为空、`geosite`/`ipcidr`/`domain` 均为空，即不筛选。

### geoip

是否启用 geoip 判断，默认关闭。启用时须同时填写 `geoip-code`，否则该项筛选跳过。

### geoip-code

可选值为国家缩写，如 `CN`。

`nameserver` 结果中出现该国家以外的公网 IP 时，采用 `fallback` 结果。填写 `lan` 时，非局域网 IP 均触发 `fallback`。

### geosite

可选值为对应的 geosite 内包含的集合。匹配到集合内域名的查询只使用 `fallback` 解析，不去使用 `nameserver`。

### ipcidr

书写内容为 IP 或 `IP/掩码`。`nameserver` 解析出这些网段的结果时，采用 `fallback` 的解析结果。

### domain

域名通配列表。匹配到这些域名的查询直接使用 `fallback` 解析，不去使用 `nameserver`。

## fallback-lazy-query

默认值为 `false`，`nameserver` 与 `fallback` 并发查询后按 `fallback-filter` 取舍。为 `true` 时先判断 `nameserver` 的结果是否满足 `fallback-filter`，需要时再发起 `fallback` 查询。

## 附加参数 {#additional-params}

此部分可用于发向公网地址的 DNS 服务器，使用 `#` 附加，使用 `&` 连接不同的参数。

除了指定代理/接口、`ecs` 与 `name-cert-verify`，其余项的值均为 bool（`true`/`false`），只有 `true` 生效。未识别的参数会被忽略。

### 示例

```{.yaml linenums="1"}
dns:
  nameserver:
    - 'https://8.8.8.8/dns-query#proxy&ecs=1.1.1.1/24&ecs-override=true'
```

其中 `proxy` 为出站名称，经该出站连接此 DNS 服务器。

### DNS 指定代理/接口进行连接

优先使用已有出站（代理或代理组），如果不存在该名称的出站则指定接口连接。

`#RULES` 为遵守路由规则进行连接，等同于对该服务器启用 [respect-rules](#respect-rules)。

如需经过代理查询，应配置 `proxy-server-nameserver`，以防出现鸡蛋问题。

### h3

强制 HTTP/3，仅适用于 `https://` 服务器。填写后强制启用 HTTP/3 建立 DOH 连接，使用前需确保 DOH 服务器支持 HTTP/3。

### skip-cert-verify

跳过 TLS 证书验证，适用于 `tls://`、`https://`、`quic://` 服务器。

### name-cert-verify

仅修改证书 DNSName 校验目标，不修改 SNI，适用于 `tls://`、`https://`、`quic://` 服务器。

### ecs

指定 DNS 查询的 subnet 地址（IP 或 `IP/掩码`）。

### ecs-override

强制覆盖 DNS 查询的 subnet 地址；不填写时仅在查询未携带时添加。

### disable-ipv4

丢弃 A 回应：A 查询直接返回空解析，回应中的 A 记录也被移除。

### disable-ipv6

丢弃 AAAA 回应：AAAA 查询直接返回空解析，回应中的 AAAA 记录也被移除。

### disable-qtype-\<int\>

丢弃特定类型的回应，例如 `disable-qtype-65=true` 可以屏蔽 HTTPS（TYPE65）类型的 DNS 解析；该类型的查询直接返回空解析，回应中的该类型记录也被移除。

### disable-reuse

`tls://` 服务器每次查询新建连接，不复用已有连接。
