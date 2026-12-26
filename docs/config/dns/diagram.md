# 解析流程

## 示例配置

```{.yaml linenums="1"}
dns:
  enable: true
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  nameserver:
    - https://doh.pub/dns-query
  fallback:
    - https://8.8.8.8/dns-query
  direct-nameserver:
    - system
  proxy-server-nameserver:
    - https://doh.pub/dns-query
  nameserver-policy:
    "geosite:cn,private":
      - https://doh.pub/dns-query
      - https://dns.alidns.com/dns-query
  fallback-filter:
    geoip: true
    geoip-code: CN
    geosite:
      - gfw
    ipcidr:
      - 240.0.0.0/4
    domain:
      - '+.google.com'
      - '+.facebook.com'
      - '+.youtube.com'

rules:
- DOMAIN-SUFFIX,google.com,PROXY
- GEOIP,CN,DIRECT
- MATCH,PROXY
```

## 流程

```mermaid
%%{init: {"flowchart": {"curve": "linear"}}}%%
flowchart TD
  subgraph IN["入口"]
  Listen["dns.listen<br/>UDP/TCP"]
  Admit["入口预检<br/>QR=1 忽略；NOTIMP / FORMERR"]
  Hijack["TUN dns-hijack<br/>UDP/TCP"]
  DnsOut["dns 出站<br/>TCP/UDP"]
  end
  subgraph SRV["服务器查询"]
  Hosts["hosts<br/>use-hosts + IN A/AAAA/CNAME<br/>脚本 / 值 / 别名"]
  Mesh["mesh 认领"]
  Mode["enhanced-mode"]
  FakeFilter["fake-ip-filter-mode<br/>blacklist：命中 → 真实<br/>whitelist：命中 → fake-ip<br/>rule：首条命中决定 real/fake<br/>未命中 → fake-ip"]
  FakeReply["fake-ip 应答<br/>A/AAAA：池分配；TTL fake-ip-ttl<br/>无池 / 失败 → 空<br/>SVCB/HTTPS：空"]
  Real["真实解析<br/>IPv6 关闭：AAAA 空、SVCB/HTTPS 剥 IPv6 hint<br/>redir-host / fake-ip：映射全局单播 IP（normal 不映射）"]
  Resp["响应<br/>UDP：按 EDNS 上限裁剪（≤2048）+ TC<br/>TCP：完整帧<br/>错误：SERVFAIL + EDNS"]
  Reverse["TUN TCP/UDP 连接映射 IP<br/>连接时按 IP 反查；fake-ip 缺记录失败<br/>恢复域名后进入规则"]
  end
  subgraph INT["内部解析与连接"]
  Rule["规则匹配"]
  IPOut["IP 去向"]
  RuleNeed["规则需要 IP"]
  DirectTarget["直连目标域名（TCP/UDP）"]
  ProxyTarget["代理目标"]
  Local["内部 hosts / mesh<br/>不分配 fake-ip、不记录映射"]
  PickGroup["按调用方选择解析组"]
  DirectG["direct-nameserver 组<br/>TCP/UDP 直连目标均按此组解析<br/>缓存 →（仅 direct-nameserver-follow-policy 时主 policy）→ 并发<br/>无 fallback"]
  ProxyG["proxy-server-nameserver 组<br/>缓存 → proxy-server-nameserver-policy → 并发<br/>无 fallback"]
  ProxyServer["代理服务器域名"]
  Direct["直连连接"]
  ProxyConn["代理连接"]
  end
  subgraph MAIN["主解析组"]
  Cache["主解析组缓存<br/>命中 / 过期 TTL 1 + 后台刷新<br/>未命中继续"]
  Policy["nameserver-policy<br/>按配置顺序分块；首个命中<br/>连续域名块（trie）<br/>精确 → * → +<br/>geosite / rule-set：独立块"]
  Fallback["fallback<br/>IN A/AAAA/CNAME 且已配置"]
  FBDomain["域名命中 fallback-filter<br/>geosite / domain"]
  NSBatch["所选服务器列表<br/>全部并发；首个可用<br/>不可用：传输错误<br/>SERVFAIL / REFUSED<br/>可用：NXDOMAIN / 空应答<br/>rcode:// 立即返回"]
  FBBatch["fallback 列表<br/>全部并发；首个可用<br/>判定同 nameserver 列表"]
  FBConcurrent["fallback-lazy-query<br/>false：nameserver 与 fallback 并发<br/>true：先 nameserver，按需 fallback<br/>主可用：有 IP 且全部不命中 geoip/ipcidr"]
  IPs["得到 IP"]
  end
  Listen --> Admit
  Admit -->|通过预检| Hosts
  Admit -->|NOTIMP / FORMERR| Resp
  Hijack -->|无预检| Hosts
  DnsOut -->|无预检| Hosts
  Hosts -->|应答| Resp
  Hosts -->|未命中 / 别名| Mesh
  Mesh -->|认领| Resp
  Mesh -->|未认领| Mode
  Mode -->|fake-ip| FakeFilter
  Mode -->|redir-host / normal| Real
  FakeFilter -->|跳过，剥 SVCB/HTTPS 全部 hint| Real
  FakeFilter -->|fake-ip| FakeReply
  FakeReply -->|A/AAAA / SVCB / HTTPS| Resp
  FakeReply -->|其他类型| Real
  FakeReply -->|TUN 连接| Reverse
  Real -->|进入主组| Cache
  Cache -->|命中 / 过期| IPs
  Cache -->|未命中| Policy
  Policy -->|命中，仅该列表| NSBatch
  Policy -->|未命中| Fallback
  Fallback -->|不适用| NSBatch
  Fallback -->|适用| FBDomain
  FBDomain -->|是| FBBatch
  FBDomain -->|否| FBConcurrent
  NSBatch -->|首个可用| IPs
  FBBatch -->|首个可用| IPs
  FBConcurrent -->|主可用取主| IPs
  IPs -->|返回应答| Resp
  Rule -->|需要 IP| RuleNeed
  Rule -->|直连 / 未命中| DirectTarget
  Rule -->|代理| ProxyTarget
  RuleNeed --> Local
  DirectTarget --> Local
  ProxyTarget -->|解析服务器| ProxyServer
  ProxyTarget -->|TCP：域名交代理远端解析<br/>UDP：普通代理本地解析<br/>已有 IP 复用，否则主组| ProxyConn
  ProxyServer --> Local
  Local -->|命中| IPOut
  Local -->|未命中| PickGroup
  PickGroup -->|规则 / 未配置专用组| Cache
  PickGroup -->|直连（TCP/UDP）且配置 direct-nameserver| DirectG
  PickGroup -->|配置 proxy-server-nameserver| ProxyG
  DirectG -->|IP| Direct
  ProxyG -->|IP| ProxyConn
  IPs -->|IP| IPOut
  IPOut -->|规则继续| Rule
  IPOut -->|直连| Direct
  IPOut -->|代理服务器| ProxyConn
  Reverse ~~~ Rule
```
### TCP / UDP 解析差异

- **代理目标为域名**：TCP 在目标仍是域名时保留域名，由代理远端解析；为 IP 规则做的本地查询不改变它。普通代理的 UDP 先本地解析成 IP（只取一个地址；规则阶段已有 IP 时复用，否则走主解析组）；自带名字解析的出站（如 WireGuard、OpenVPN、EasyTier、mesh）均属例外。
- **直连目标为域名**：TCP 和 UDP 都本地解析；`direct-nameserver` 对两者都生效。UDP 只取一个地址，TCP 可尝试多个。
- **规则需要 IP**：触发该条件时，TCP 和 UDP 都在规则匹配阶段本地解析；得到的 IP 也可用于后续 UDP 目标的本地解析。
- **其余步骤**：`nameserver-policy`、fallback、缓存、并发查询、TUN 的 fake-ip/redir-host 映射反查，以及 `proxy-server-nameserver`，不区分客户端是 TCP 还是 UDP。
