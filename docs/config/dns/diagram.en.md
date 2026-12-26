# Resolution flow

## Example configuration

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

## Flow

```mermaid
%%{init: {"flowchart": {"curve": "linear"}}}%%
flowchart TD
  subgraph IN["Entry"]
  Listen["dns.listen<br/>UDP/TCP"]
  Admit["Ingress precheck<br/>QR=1 ignored; NOTIMP / FORMERR"]
  Hijack["TUN dns-hijack<br/>UDP/TCP"]
  DnsOut["dns outbound<br/>TCP/UDP"]
  end
  subgraph SRV["Server queries"]
  Hosts["hosts<br/>use-hosts + IN A/AAAA/CNAME<br/>script / value / alias"]
  Mesh["mesh claim"]
  Mode["enhanced-mode"]
  FakeFilter["fake-ip-filter-mode<br/>blacklist: hit → real<br/>whitelist: hit → fake<br/>rule: first hit sets real/fake<br/>no hit → fake"]
  FakeReply["fake-ip reply<br/>A/AAAA: pool allocation; TTL fake-ip-ttl<br/>no pool / failure → empty<br/>SVCB/HTTPS: empty"]
  Real["Real resolution<br/>IPv6 off: AAAA empty, strip IPv6 hint from SVCB/HTTPS<br/>redir-host / fake-ip: map global unicast IP (normal: no map)"]
  Resp["Response<br/>UDP: trim to EDNS limit (≤2048) + TC / TCP: full frame<br/>error: SERVFAIL + EDNS"]
  Reverse["TUN TCP/UDP connection to mapped IP<br/>reverse lookup at connect; fake-ip without record fails<br/>restored domain enters rules"]
  end
  subgraph INT["Internal resolution & connections"]
  Rule["Rule matching"]
  IPOut["IP destinations"]
  RuleNeed["Rule needs IP"]
  DirectTarget["Direct target domain (TCP/UDP)"]
  ProxyTarget["Proxy target"]
  Local["Internal hosts / mesh<br/>no fake-ip allocation or mapping"]
  PickGroup["Select group by caller"]
  DirectG["direct-nameserver group<br/>TCP and UDP direct targets resolve here<br/>cache → (main policy only with direct-nameserver-follow-policy) → concurrent<br/>no fallback"]
  ProxyG["proxy-server-nameserver group<br/>cache → proxy-server-nameserver-policy → concurrent<br/>no fallback"]
  ProxyServer["Proxy server domain"]
  Direct["Direct connection"]
  ProxyConn["Proxy connection"]
  end
  subgraph MAIN["Main resolution group"]
  Cache["Main group cache<br/>hit / expired: TTL 1 + background refresh<br/>miss continues"]
  Policy["nameserver-policy<br/>blocks in config order; first match<br/>consecutive domain block (trie)<br/>exact → * → +<br/>geosite / rule-set: independent blocks"]
  Fallback["fallback<br/>IN A/AAAA/CNAME and configured"]
  FBDomain["Domain matches fallback-filter<br/>geosite / domain"]
  NSBatch["Selected server list<br/>all concurrent; first usable<br/>unusable: transport error<br/>SERVFAIL / REFUSED<br/>usable: NXDOMAIN / empty<br/>rcode:// returns immediately"]
  FBBatch["fallback list<br/>all concurrent; first usable<br/>same rules as nameserver list"]
  FBConcurrent["fallback-lazy-query<br/>false: nameserver and fallback concurrent<br/>true: nameserver first, fallback on demand<br/>main usable: has IPs and none match geoip/ipcidr"]
  IPs["IP obtained"]
  end
  Listen --> Admit
  Admit -->|precheck passes| Hosts
  Admit -->|NOTIMP / FORMERR| Resp
  Hijack -->|no precheck| Hosts
  DnsOut -->|no precheck| Hosts
  Hosts -->|answer| Resp
  Hosts -->|miss / alias| Mesh
  Mesh -->|claimed| Resp
  Mesh -->|not claimed| Mode
  Mode -->|fake-ip| FakeFilter
  Mode -->|redir-host / normal| Real
  FakeFilter -->|skip; strip all SVCB/HTTPS hints| Real
  FakeFilter -->|fake-ip| FakeReply
  FakeReply -->|A/AAAA / SVCB / HTTPS| Resp
  FakeReply -->|other types| Real
  FakeReply -->|TUN connection| Reverse
  Real -->|enter main group| Cache
  Cache -->|hit / expired| IPs
  Cache -->|miss| Policy
  Policy -->|matched, only this list| NSBatch
  Policy -->|miss| Fallback
  Fallback -->|not applicable| NSBatch
  Fallback -->|applicable| FBDomain
  FBDomain -->|yes| FBBatch
  FBDomain -->|no| FBConcurrent
  NSBatch -->|first usable| IPs
  FBBatch -->|first usable| IPs
  FBConcurrent -->|use main if usable| IPs
  IPs -->|return answer| Resp
  Rule -->|needs IP| RuleNeed
  Rule -->|direct / no match| DirectTarget
  Rule -->|proxy| ProxyTarget
  RuleNeed --> Local
  DirectTarget --> Local
  ProxyTarget -->|resolve server| ProxyServer
  ProxyTarget -->|TCP: domain to proxy, remote resolution<br/>UDP: ordinary proxy, local resolution<br/>known IP reused, else main group| ProxyConn
  ProxyServer --> Local
  Local -->|hit| IPOut
  Local -->|miss| PickGroup
  PickGroup -->|rule / no dedicated group| Cache
  PickGroup -->|direct, TCP/UDP, with direct-nameserver configured| DirectG
  PickGroup -->|proxy-server-nameserver configured| ProxyG
  DirectG -->|IP| Direct
  ProxyG -->|IP| ProxyConn
  IPs -->|IP| IPOut
  IPOut -->|rule continues| Rule
  IPOut -->|direct| Direct
  IPOut -->|proxy server| ProxyConn
  Reverse ~~~ Rule
```

### TCP / UDP resolution differences

- **Proxy target is a domain**: While the target is still a domain, TCP keeps the domain and lets the proxy resolve it remotely; a local lookup made for IP-based rules does not replace it. An ordinary proxy resolves a UDP target locally first (one address only; an IP from rule matching is reused, otherwise the main group is used). Outbounds with their own name resolution (such as WireGuard, OpenVPN, EasyTier, mesh) are exceptions.
- **Direct target is a domain**: Both TCP and UDP resolve locally; `direct-nameserver` applies to both. UDP uses one address, while TCP may try several.
- **Rules need an IP**: When this applies, both protocols resolve locally during rule matching; the resulting IP can also be reused for later UDP target resolution.
- **Other steps**: `nameserver-policy`, fallback, cache, concurrent lookups, TUN fake-ip/redir-host reverse mapping, and `proxy-server-nameserver` do not differ by client TCP/UDP.
