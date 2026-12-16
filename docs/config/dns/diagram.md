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

## 流程

解析入口分为两类：

- DNS 查询：来自 `dns.listen` 监听或 TUN 的 DNS 劫持，按 `enhanced-mode` 处理。
- 内部域名解析：连接需要解析域名时进行。直连出口使用 `direct-nameserver`（未配置时使用主解析组），代理节点服务器域名使用 `proxy-server-nameserver`（未配置时使用主解析组），其余使用主解析组（`nameserver-policy`、`nameserver`、`fallback`）。

```mermaid
flowchart TD
  Query[DNS 查询]
  Hosts{use-hosts 且 hosts 命中}
  HostAnswer[以 hosts 结果应答]
  Fake{fake-ip 模式且未被 fake-ip-filter 过滤}
  FakeAnswer[分配 fake-ip 应答]
  Group[选择解析组]
  Policy{命中 nameserver-policy}
  PolicyNS[使用 policy 指定服务器查询]
  FallbackDomain{配置 fallback 且域名命中<br/>fallback-filter 的 geosite/domain}
  FallbackOnly[只使用 fallback 查询]
  Main[使用 nameserver 查询]
  Check{结果 IP 命中 fallback-filter<br/>的 geoip/ipcidr，或查询失败/结果为空}
  Fallback[使用 fallback 结果]
  Answer[返回解析结果]

  Query --> Hosts
  Hosts -- 是 --> HostAnswer
  Hosts -- 否 --> Fake
  Fake -- 是 --> FakeAnswer
  Fake -- 否 --> Group
  Group --> Policy
  Policy -- 是 --> PolicyNS --> Answer
  Policy -- 否 --> FallbackDomain
  FallbackDomain -- 是 --> FallbackOnly --> Answer
  FallbackDomain -- 否 --> Main
  Main --> Check
  Check -- 是 --> Fallback --> Answer
  Check -- 否 --> Answer
```

说明：

- `hosts` 值为别名域名时，改查别名目标并在应答中附带 CNAME 记录。内部域名解析同样先查 `hosts`。
- fake-ip 模式下，A/AAAA 查询分配 fake-ip 应答；SVCB/HTTPS 查询返回空解析；其他类型查询继续向上游查询。被 `fake-ip-filter` 过滤的域名按真实 IP 查询。
- `redir-host` 模式下返回真实 IP，并记录 IP 与域名的对应关系；`normal` 模式不记录。
- `dns.ipv6` 为 `false` 时，AAAA 查询返回空解析。
- 同一解析组内的服务器并发查询，首个可用结果生效；结果按 TTL 缓存。
- 配置 `fallback` 后，A/AAAA 查询按 `fallback-filter` 在 `nameserver` 与 `fallback` 结果之间取舍；`fallback-lazy-query` 为 `false` 时两者并发查询，为 `true` 时先查 `nameserver`、需要时再查 `fallback`。非 A/AAAA 查询只使用 `nameserver`（或命中的 policy 服务器）。
- DNS 服务器自身的域名由 `default-nameserver` 解析。
