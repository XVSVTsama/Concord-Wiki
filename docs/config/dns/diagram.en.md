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

## Query sources

With `dns.enable: true` and a non-empty `dns.listen`, DNS queries are listened for.

When TUN is running, queries whose destination address matches `tun.dns-hijack` enter the same processing chain.

Queries from outbounds of type `dns` enter the same processing chain.

With `dns.enable: false`, nothing is listened for; TUN hijacking and `dns` outbounds still answer, using only system DNS and `hosts`, without fake-ip, redir-host, `nameserver-policy`, or `fallback`.

`enhanced-mode` defaults to `redir-host` and takes effect only when `dns.enable: true`.

## Internal domain resolution

Direct exits use `direct-nameserver`; proxy node domains use `proxy-server-nameserver`.

When the corresponding item is not configured, the main resolution group is used: `nameserver-policy`, `nameserver`, `fallback`.

The `proxy-server-nameserver` group uses `proxy-server-nameserver-policy`, with no `fallback`.

The `direct-nameserver` group has no `fallback`; with `direct-nameserver-follow-policy: true`, it shares `nameserver-policy`.

Internal resolution checks `hosts` first, allocates no fake-ip, and records no IP-to-domain mapping. `use-hosts` does not affect the `hosts` lookup in internal resolution.

## Flow

```mermaid
flowchart TD
  Query[DNS query]
  Hosts{use-hosts and IN-class A/AAAA/CNAME query matches hosts}
  HostAnswer[Answer with hosts result]
  Fake{fake-ip mode and not filtered by fake-ip-filter}
  FakeAnswer[Allocate a fake-ip answer]
  Cache{Cache hit}
  Policy{Matches nameserver-policy}
  PolicyNS[Query with policy servers]
  FallbackDomain{fallback configured and IN-class A/AAAA/CNAME domain matches<br/>fallback-filter geosite/domain}
  FallbackOnly[Query with fallback only]
  Main[Query with nameserver]
  Check{nameserver fails, returns no IP, or any IP triggers<br/>fallback-filter geoip/ipcidr}
  Fallback[Use fallback result]
  Answer[Return resolution result]

  Query --> Hosts
  Hosts -- yes --> HostAnswer
  Hosts -- no --> Fake
  Fake -- yes --> FakeAnswer
  Fake -- no --> Cache
  Cache -- yes --> Answer
  Cache -- no --> Policy
  Policy -- yes --> PolicyNS --> Answer
  Policy -- no --> FallbackDomain
  FallbackDomain -- yes --> FallbackOnly --> Answer
  FallbackDomain -- no --> Main
  Main --> Check
  Check -- yes --> Fallback --> Answer
  Check -- no --> Answer
```

### hosts

`use-hosts` defaults to `true`. It controls only the `hosts` stage of the DNS query chain.

For A/AAAA queries, the alias chain is followed within the `hosts` table; if the chain ends in an IP, the answer is the IP directly, with no CNAME attached.

If the alias at the end of the chain is not in the table, the final target is queried instead. The answer includes the CNAME from the original name to the final target. `hosts` is not checked again.

CNAME queries match only alias entries. Only the CNAME is returned; the target is not queried.

On an address family mismatch, an empty answer is returned. The upstream query does not continue.

In internal resolution, if an alias points outside the table, the original name is queried. The alias target is not queried instead.

### fake-ip

A/AAAA queries are answered with an allocated fake-ip; with no corresponding address pool or on allocation failure, an empty answer is returned.

SVCB/HTTPS queries return an empty answer and are not forwarded upstream.

Other types are queried for real upstream.

Domains filtered by `fake-ip-filter` are queried for real; all IP hints are stripped from SVCB/HTTPS answers.

### redir-host / normal

`redir-host` and real queries in fake-ip mode record the IP-to-domain mapping; `normal` does not.

The mapping records only global unicast IPs; IPs in `hosts` answers are not limited to global unicast.

### ipv6

Top-level `ipv6` defaults to `true`; `dns.ipv6` defaults to `false`.

In the DNS query chain, if either is `false`, upstream AAAA queries return an empty answer, `hosts` matches are still answered from `hosts`, and IPv6 hints are stripped from SVCB/HTTPS answers.

Internal resolution considers only top-level `ipv6`.

### nameserver

Servers in the same resolution group are queried concurrently, and the first usable result is taken; errors, SERVFAIL, and REFUSED are not usable, while NXDOMAIN and empty answers are usable.

Results of all types are cached by TTL, except TXT for `_acme-challenge`; the TTL is the minimum across the answer sections, and a TTL of 0 is not cached.

The cache is isolated by resolution group; expired entries are answered with TTL 1 and refreshed in the background.

### fallback

`fallback` participates only in IN-class A/AAAA/CNAME queries; on a `nameserver-policy` match, only the policy servers are queried.

When the domain matches `geosite`/`domain` in `fallback-filter`, only `fallback` is queried.

Otherwise `nameserver` is queried: the result is kept if it is non-empty and no IP triggers the filter; on failure, no IP, or any IP triggering the filter, the `fallback` result is used, and if `fallback` fails, the whole query fails.

With `geoip-code: CN`, an IP outside CN triggers the filter, an IP with no country record also triggers it, and LAN addresses do not; an `ipcidr` match triggers the filter.

`fallback-lazy-query` defaults to `false`: `nameserver` and `fallback` are queried concurrently, and the choice is made after evaluation; with `true`, `fallback` is queried only when needed.

### default-nameserver

The domains of the upstream servers in each resolution group are resolved by `default-nameserver`; its entries are plain IPs or `system`.
