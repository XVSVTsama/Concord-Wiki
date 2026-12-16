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

是否启用，默认 `false`。为 `false` 时使用系统 DNS 解析。启用时 `nameserver` 不能为空。

## cache-algorithm

DNS 缓存算法：

- `lru`：Least Recently Used，默认值（未填写或填写其他值时均为此算法）
- `arc`：Adaptive Replacement Cache

## cache-max-size

DNS 缓存容量（条目数），默认 `0`，即使用默认容量 4096。填写正数时按该数值设置容量。

## prefer-h3

默认 `false`。为 `true` 时，`https://` 的 DNS over HTTPS 查询优先使用 HTTP/3。

## listen

DNS 服务监听地址，格式为 `地址:端口`，同时监听 UDP 与 TCP。默认空，即不开启监听。

## listen-routing-mark

默认 `0`。DNS 监听 socket 的 routing mark，`0` 表示不设置。

## ipv6

是否解析 IPv6，默认 `false`。为 `false` 时，AAAA 查询返回空解析。实际生效还要求顶层 `ipv6` 为 `true`。

## ipv6-timeout

单位毫秒，默认 `100`。同时查询 A 与 AAAA 时，A 结果返回后最多再等待该时长收取 AAAA 结果；填写 `0` 时按 100 毫秒处理。

## enhanced-mode

可选值 `normal`/`fake-ip`/`redir-host`，默认 `redir-host`。

- `normal`：直接返回上游解析结果，不记录 IP 与域名的对应关系。
- `redir-host`：返回真实 IP，并记录 IP 与域名的对应关系，后续连接可由 IP 还原域名。
- `fake-ip`：为域名分配 `fake-ip-range`（及 `fake-ip-range6`）内的地址并记录对应关系，连接时由该地址还原域名。

## fake-ip-range

fake-ip 模式下的 IPv4 地址段，默认 `198.18.0.1/16`，须为 IPv4 CIDR。

## fake-ip-range6

fake-ip 模式下的 IPv6 地址段，须为 IPv6 CIDR，默认空。仅在顶层 `ipv6` 与 `dns.ipv6` 均为 `true` 时分配 IPv6 fake-ip。

fake-ip 模式下 `fake-ip-range` 与 `fake-ip-range6` 不能同时为空。

## fake-ip-filter

fake-ip 过滤列表，默认包含 `dns.msftncsi.com`、`www.msftncsi.com`、`www.msftconnecttest.com` 三个域名。

`blacklist`/`whitelist` 模式下，每项为域名通配（`*.example.com` 匹配一级子域名，`+.example.com` 匹配域名本身及所有子域名，`.example.com` 匹配所有子域名），或引入域名集合：`geosite:<集合名>`、`rule-set:<规则集名>`，集合名可用逗号分隔多个。

## fake-ip-filter-mode

可选 `blacklist`/`whitelist`/`rule`，默认 `blacklist`。

- `blacklist`：命中 `fake-ip-filter` 的域名返回真实 IP，其余域名返回 fake-ip。
- `whitelist`：只有命中 `fake-ip-filter` 的域名返回 fake-ip，其余域名返回真实 IP。
- `rule`：`fake-ip-filter` 按规则逐行书写，自上而下首条命中决定结果；无命中时返回 fake-ip。规则类型仅限域名类：`DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`DOMAIN-REGEX`、`DOMAIN-WILDCARD`、`GEOSITE`、`RULE-SET`、`MATCH`，目标只能是 `fake-ip` 或 `real-ip`。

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

fake-ip 查询返回的 TTL（秒），默认 `1`，小于 1 时按 1 处理。非必要情况下请勿修改。

## use-hosts

默认 `true`。DNS 服务应答 A/AAAA 查询时，是否先查询配置中的 [hosts](./hosts.md)。

## use-system-hosts

默认 `true`。启用 `dns` 时，是否同时查询系统 hosts 文件。

## append-system

默认 `false`。为 `true` 时，在 `nameserver` 末尾追加 `system://`；列表中已有 `system` 或 `system://` 时不重复追加。

## respect-rules

默认 `false`。为 `true` 时，`nameserver`、`nameserver-policy` 与 `fallback` 的 DNS 连接遵守[路由规则](../rules/index.md)。启用时必须配置 `proxy-server-nameserver`。

## default-nameserver

默认 DNS 服务器，用于解析其他 DNS 服务器自身的域名。至少填写一个，且每项须为纯 IP 地址（可带端口或使用加密 DNS 写法）或 `system`。

默认值：`114.114.114.114`、`223.5.5.5`、`8.8.8.8`、`1.0.0.1`。

## nameserver-policy

指定域名查询使用的解析服务器，命中时只使用该条目的服务器，不再使用 `nameserver` 与 `fallback`。

键的写法：

- 域名通配：`*.example.com`、`+.example.com`、`.example.com` 或完整域名；完整域名优先于 `*` 通配，`*` 通配优先于 `+` 通配。
- `geosite:<集合名>`：匹配 geosite 集合内的域名。
- `rule-set:<规则集名>`：匹配域名规则集内的域名。
- 以上键均可用逗号分隔多个，如 `geosite:cn,private` 或 `a.com,b.com`。

值支持字符串或数组。

## proxy-server-nameserver

代理节点域名解析服务器，仅用于解析代理节点的服务器域名。不填写时，节点域名按 `nameserver-policy`、`nameserver` 与 `fallback` 的配置解析。

## proxy-server-nameserver-policy

格式同 `nameserver-policy`，仅用于节点域名解析。填写时 `proxy-server-nameserver` 不能为空。

## direct-nameserver

直连出口解析域名时使用的 DNS 服务器。不填写时按 `nameserver-policy`、`nameserver` 与 `fallback` 的配置解析。

## direct-nameserver-follow-policy

默认 `false`。为 `true` 时，`direct-nameserver` 的查询先匹配 `nameserver-policy`；仅在配置了 `direct-nameserver` 时生效。

## nameserver

默认的域名解析服务器。默认值：

```{.yaml linenums="1"}
dns:
  nameserver:
    - https://doh.pub/dns-query
    - tls://223.5.5.5:853
```

同一列表内的服务器并发查询，首个可用结果生效。

## fallback

后备域名解析服务器，一般使用境外 DNS 以保证结果可信。仅对 A/AAAA 查询生效，判定方式见 `fallback-filter`。

## fallback-filter

后备解析的筛选条件，仅在配置了 `fallback` 时读取。域名类条件（`geosite`、`domain`）命中的查询只使用 `fallback` 解析；其余查询先看 `nameserver` 的结果，结果中的 IP 命中 IP 类条件（`geoip`、`ipcidr`）或 `nameserver` 查询失败、结果为空时，使用 `fallback` 的结果。

默认值：`geoip: false`、`geoip-code` 为空、`geosite`/`ipcidr`/`domain` 均为空，即不筛选。

### geoip

是否启用 GeoIP 判断，默认 `false`。启用时须同时填写 `geoip-code`，否则该项筛选跳过。

### geoip-code

国家缩写，如 `CN`。`nameserver` 结果中出现该国家以外的公网 IP 时，改用 `fallback` 的结果。填写 `lan` 时，非局域网 IP 均触发 `fallback`。

### geosite

geosite 集合名列表。匹配到集合内域名的查询只使用 `fallback` 解析。

### ipcidr

IP 或 `IP/掩码` 列表。`nameserver` 的结果命中这些网段时，改用 `fallback` 的结果。

### domain

域名通配列表。匹配到这些域名的查询只使用 `fallback` 解析。

## fallback-lazy-query

默认 `false`，此时 `nameserver` 与 `fallback` 并发查询，再按 `fallback-filter` 取舍。为 `true` 时，先查询 `nameserver` 并判断结果是否满足 `fallback-filter`，需要时才发起 `fallback` 查询。

## 附加参数 {#additional-params}

服务器地址后可用 `#` 附加参数，多个参数用 `&` 连接。除指定代理/接口、`ecs` 与 `name-cert-verify` 外，其余参数的值均为 `true`/`false`，只有 `true` 生效。

### 示例

```{.yaml linenums="1"}
dns:
  nameserver:
    - 'https://8.8.8.8/dns-query#proxy&ecs=1.1.1.1/24&ecs-override=true'
```

其中 `proxy` 为出站名称，表示经该出站连接此 DNS 服务器。

### DNS 指定代理/接口进行连接

`#<名称>` 优先按已有出站（代理或代理组）名称匹配，经该出站连接；名称不是已有出站时，作为接口名绑定连接。

`#RULES` 表示遵守路由规则连接，等同于对该服务器启用 [respect-rules](#respect-rules)。

经代理查询时应配置 `proxy-server-nameserver`，以免节点域名解析与代理连接互相等待。

### h3

`h3=true` 强制该 `https://` 服务器使用 HTTP/3 建立 DNS over HTTPS 连接，使用前需确保服务器支持 HTTP/3。

### skip-cert-verify

`skip-cert-verify=true` 跳过 TLS 证书验证，适用于 `tls://`、`https://`、`quic://` 服务器。

### name-cert-verify

`name-cert-verify=<域名>` 仅修改证书校验的目标域名，不修改 SNI，适用于 `tls://`、`https://`、`quic://` 服务器。

### ecs

`ecs=<IP 或 IP/掩码>` 指定查询携带的 EDNS Client Subnet 地址。

### ecs-override

`ecs-override=true` 强制覆盖查询中已有的 Client Subnet 地址；不填写时仅在查询未携带时添加。

### disable-ipv4

`disable-ipv4=true` 时，A 查询直接返回空解析，回应中的 A 记录也被移除。

### disable-ipv6

`disable-ipv6=true` 时，AAAA 查询直接返回空解析，回应中的 AAAA 记录也被移除。

### disable-qtype-\<int\>

`disable-qtype-<类型编号>=true` 时，该类型的查询直接返回空解析，回应中的该类型记录也被移除。例如 `disable-qtype-65=true` 屏蔽 HTTPS（TYPE65）记录。

### disable-reuse

`disable-reuse=true` 时，`tls://` 服务器每次查询新建连接，不复用已有连接。
