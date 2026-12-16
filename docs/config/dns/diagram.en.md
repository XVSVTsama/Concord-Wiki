# Resolution flow

## Example configuration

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

## Flow

DNS queries come from the `dns.listen` listener or TUN DNS hijacking and are handled according to `enhanced-mode`.

Internal domain resolution happens when a connection needs to resolve a domain. Direct exits use `direct-nameserver`, proxy node domains use `proxy-server-nameserver`, and when these are not configured, the main resolution group (`nameserver-policy`, `nameserver`, `fallback`) is used, as for other domains.

```mermaid
flowchart TD
  Query[DNS query]
  Hosts{use-hosts and A/AAAA/CNAME query matches hosts}
  HostAnswer[Answer with hosts result]
  Fake{fake-ip mode and not filtered by fake-ip-filter}
  FakeAnswer[Allocate a fake-ip answer]
  Group[Select resolution group]
  Policy{Matches nameserver-policy}
  PolicyNS[Query with the policy's servers]
  FallbackDomain{fallback configured and domain matches<br/>fallback-filter geosite/domain}
  FallbackOnly[Query with fallback only]
  Main[Query with nameserver]
  Check{Result IP matches fallback-filter<br/>geoip/ipcidr, or query failed/result empty}
  Fallback[Use fallback result]
  Answer[Return resolution result]

  Query --> Hosts
  Hosts -- yes --> HostAnswer
  Hosts -- no --> Fake
  Fake -- yes --> FakeAnswer
  Fake -- no --> Group
  Group --> Policy
  Policy -- yes --> PolicyNS --> Answer
  Policy -- no --> FallbackDomain
  FallbackDomain -- yes --> FallbackOnly --> Answer
  FallbackDomain -- no --> Main
  Main --> Check
  Check -- yes --> Fallback --> Answer
  Check -- no --> Answer
```

### hosts

When a `hosts` value is an alias domain, the alias target is queried instead and a CNAME record is included in the answer; internal domain resolution likewise checks `hosts` first

### fake-ip

In fake-ip mode, A/AAAA queries are answered with an allocated fake-ip; with no corresponding address pool (such as an A query when only `fake-ip-range6` is configured), an empty resolution is returned. SVCB/HTTPS queries return an empty resolution; other types continue to the upstream query. Domains filtered by `fake-ip-filter` are queried for real IPs

### redir-host / normal

`redir-host` mode returns real IPs and records the IP-to-domain mapping; `normal` mode does not record it

### ipv6

When either the top-level `ipv6` or `dns.ipv6` is `false`, upstream AAAA queries return an empty resolution; a hosts match is still answered from hosts

### nameserver

Servers within the same resolution group are queried concurrently, and the first usable result is taken. A/AAAA/CNAME results are cached by TTL

### fallback

With `fallback` configured, A/AAAA/CNAME queries choose between the `nameserver` and `fallback` results according to `fallback-filter`; `fallback-lazy-query` decides whether both are queried concurrently or `fallback` is queried only when needed. Other types use only `nameserver` (or the matched policy servers)

### default-nameserver

The DNS servers' own domains are resolved by `default-nameserver`
