# 解析流程

## 示例配置

```{.yaml linenums="1"}
dns:
  enable: true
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
```

## 查询来源

`dns.enable: true` 且 `dns.listen` 非空时监听 DNS 查询。

TUN 运行时，目的地址命中 `tun.dns-hijack` 的查询进入同一处理链。

`dns` 类型出站的查询进入同一处理链。

`dns.enable: false` 时不监听；TUN 劫持与 `dns` 出站仍应答，只使用系统 DNS 与 `hosts`，不使用 fake-ip、redir-host、`nameserver-policy` 与 `fallback`。

`enhanced-mode` 默认 `redir-host`，仅 `dns.enable: true` 时生效。

## 内部域名解析

直连出口使用 `direct-nameserver`，代理节点域名使用 `proxy-server-nameserver`。

未配置对应项时使用主解析组：`nameserver-policy`、`nameserver`、`fallback`。

`proxy-server-nameserver` 组使用 `proxy-server-nameserver-policy`，无 `fallback`。

`direct-nameserver` 组无 `fallback`；`direct-nameserver-follow-policy: true` 时共享 `nameserver-policy`。

内部解析先查 `hosts`，不分配 fake-ip，不记录 IP 与域名映射。`use-hosts` 不影响内部解析的 `hosts` 查询。

## 流程

```mermaid
flowchart TD
  Query[DNS 查询]
  Hosts{use-hosts 且 IN 类 A/AAAA/CNAME 查询命中 hosts}
  HostAnswer[以 hosts 结果应答]
  Fake{fake-ip 模式且未被 fake-ip-filter 过滤}
  FakeAnswer[分配 fake-ip 应答]
  Cache{缓存命中}
  Policy{命中 nameserver-policy}
  PolicyNS[使用 policy 指定服务器查询]
  FallbackDomain{配置 fallback 且 IN 类 A/AAAA/CNAME 域名命中<br/>fallback-filter 的 geosite/domain}
  FallbackOnly[只使用 fallback 查询]
  Main[使用 nameserver 查询]
  Check{nameserver 失败、无 IP，或任一 IP 触发<br/>fallback-filter 的 geoip/ipcidr}
  Fallback[使用 fallback 结果]
  Answer[返回解析结果]

  Query --> Hosts
  Hosts -- 是 --> HostAnswer
  Hosts -- 否 --> Fake
  Fake -- 是 --> FakeAnswer
  Fake -- 否 --> Cache
  Cache -- 是 --> Answer
  Cache -- 否 --> Policy
  Policy -- 是 --> PolicyNS --> Answer
  Policy -- 否 --> FallbackDomain
  FallbackDomain -- 是 --> FallbackOnly --> Answer
  FallbackDomain -- 否 --> Main
  Main --> Check
  Check -- 是 --> Fallback --> Answer
  Check -- 否 --> Answer
```

### hosts

`use-hosts` 默认 `true`，只控制 DNS 查询链的 `hosts` 阶段。

A/AAAA 查询的别名链在 `hosts` 表内跟随；链尾为 IP 时直接以 IP 应答，不附 CNAME。

链尾别名不在表内时改查最终目标，应答附原名到最终目标的 CNAME，不再查 `hosts`。

CNAME 查询只命中别名条目，只返回 CNAME，不查目标。

地址族不匹配时返回空应答，不继续上游查询。

内部解析的别名指向表外时按原名查询，不改查别名目标。

### fake-ip

A/AAAA 查询分配 fake-ip 应答；无对应地址池或分配失败时返回空应答。

SVCB/HTTPS 查询返回空应答，不转发上游。

其他类型向上游真实查询。

被 `fake-ip-filter` 过滤的域名真实查询；SVCB/HTTPS 应答剥除全部 IP hints。

### redir-host / normal

`redir-host` 与 fake-ip 模式的真实查询记录 IP 与域名映射，`normal` 不记录。

映射只记录全局单播 IP；`hosts` 应答的 IP 不限于全局单播。

### ipv6

顶层 `ipv6` 默认 `true`，`dns.ipv6` 默认 `false`。

DNS 查询链中任一为 `false` 时，上游 AAAA 查询返回空应答，`hosts` 命中仍按 `hosts` 应答，SVCB/HTTPS 应答剥除 IPv6 hints。

内部解析只看顶层 `ipv6`。

### nameserver

同一解析组内的服务器并发查询，取首个可用结果；错误、SERVFAIL、REFUSED 不算可用，NXDOMAIN 与空应答算可用。

全部类型结果按 TTL 缓存，`_acme-challenge` 的 TXT 除外；TTL 取应答各段最小值，TTL 为 0 时不缓存。

缓存按解析组隔离；过期条目以 TTL 1 应答并后台刷新。

### fallback

`fallback` 只参与 IN 类 A/AAAA/CNAME 查询；命中 `nameserver-policy` 时只查 policy 服务器。

域名命中 `fallback-filter` 的 `geosite`/`domain` 时只查 `fallback`。

其余情况查 `nameserver`：结果非空且全部 IP 均不触发过滤时保留；失败、无 IP 或任一 IP 触发时使用 `fallback` 结果，`fallback` 失败时整体失败。

`geoip-code: CN` 时，IP 不在 CN 触发过滤，无国家记录也触发，局域网地址不触发；`ipcidr` 命中触发过滤。

`fallback-lazy-query` 默认 `false`：`nameserver` 与 `fallback` 并发查询，判定后取舍；`true` 时需要时才查 `fallback`。

### default-nameserver

各解析组上游服务器的域名由 `default-nameserver` 解析；其条目为纯 IP 或 `system`。
