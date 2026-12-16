---
description: "Concord DNS settings: upstream servers, fake-ip, hosts, nameserver-policy and the resolution flow."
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

For how to write each server list, see [DNS types](./type.md); for the resolution order, see [resolution flow](./diagram.md).

## enable

Whether to enable. Disabled by default. If `false`, system DNS resolution is used. When enabled, `nameserver` must not be empty.

## cache-algorithm

Supported algorithms:

- `lru`: Least Recently Used, the default (also used when omitted or set to another value)
- `arc`: Adaptive Replacement Cache

## cache-max-size

DNS cache capacity (number of entries). Default `0` (uses the default capacity of 4096); a positive number sets that capacity.

## prefer-h3

Prefer HTTP/3 for DoH. Disabled by default.

## listen

DNS service listening, supporting UDP and TCP, in `address:port` form. Default empty; no listener is started.

## listen-routing-mark

Routing mark of the DNS listening socket. Default `0` (not set).

## ipv6

Whether to resolve IPv6. Disabled by default. When `false`, AAAA queries return an empty resolution; it also requires the top-level `ipv6` to be `true` to take effect.

## ipv6-timeout

In milliseconds. Default `100`. When A and AAAA are queried together, after the A result returns, wait at most this long to collect the AAAA result; `0` is treated as 100 milliseconds.

## enhanced-mode

Allowed values: `normal`/`fake-ip`/`redir-host`. Default `redir-host`.

- `normal`: return the upstream resolution result directly, without recording the IP-to-domain mapping
- `redir-host`: return real IPs and record the mapping, so later connections can recover the domain from the IP
- `fake-ip`: allocate addresses within `fake-ip-range` (and `fake-ip-range6`) and record the mapping, so the domain is recovered from that address at connection time

## fake-ip-range

The IPv4 range for fake-ip; must be an IPv4 CIDR. Default `198.18.0.1/16`.

## fake-ip-range6

The IPv6 range for fake-ip; must be an IPv6 CIDR. Default empty. IPv6 fake-ips are allocated only when both the top-level `ipv6` and `dns.ipv6` are `true`.

In fake-ip mode, the two ranges cannot both be empty.

## fake-ip-filter

fake-ip filtering; by default includes `dns.msftncsi.com`, `www.msftncsi.com`, and `www.msftconnecttest.com`.

In `blacklist`/`whitelist` mode, values support domain wildcards: `*.example.com` matches one level of subdomain, `+.example.com` matches the domain itself and all subdomains, `.example.com` matches all subdomains, and `*` can also appear in a middle level, as in `test.*.example.com`.

Domain sets can also be included as `geosite:<set-name>` and `rule-set:<rule-provider-name>`; multiple set names can be separated by commas.

## fake-ip-filter-mode

Allowed values: `blacklist`/`whitelist`/`rule`. Default `blacklist`.

- `blacklist`: domains matching `fake-ip-filter` return real IPs; the rest return fake-ips
- `whitelist`: only matching domains return fake-ips; the rest return real IPs
- `rule`: `fake-ip-filter` is written as rules, one per line; the first match from the top decides the result, and with no match a fake-ip is returned. Rule types are limited to the domain types `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-REGEX`, `DOMAIN-WILDCARD`, `GEOSITE`, `RULE-SET`, and `MATCH`, and the target can only be `fake-ip` or `real-ip`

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

Sets the TTL (in seconds) returned for fake-ip queries. Default `1`; values below 1 are treated as 1. Do not change it unless necessary.

## use-hosts

Whether to answer from the configured [hosts](./hosts.md). Enabled by default.

## use-system-hosts

Whether to query the system hosts. Enabled by default. Takes effect only when `dns` is enabled.

## append-system

Append `system://` at the end of `nameserver`. Disabled by default; if the list already contains `system` or `system://`, it is not appended again.

## respect-rules

DNS connections for `nameserver`, `nameserver-policy`, and `fallback` follow the [routing rules](../rules/index.md). Disabled by default. When enabled, `proxy-server-nameserver` must be configured.

## default-nameserver

Default DNS, used to resolve the DNS servers' domains. At least one entry is required.

Each entry must be a plain IP or `system`, may carry a port, and may use the encrypted DNS forms, but the host part must still be an IP, as in `tls://223.5.5.5:853`.

The defaults are `114.114.114.114`, `223.5.5.5`, `8.8.8.8`, and `1.0.0.1`.

## nameserver-policy

Specifies the resolution servers for particular domain queries, taking priority over `nameserver`/`fallback` queries; on a match, only that entry's servers are used.

Keys support domain wildcards, `geosite:<set-name>`, and `rule-set:<rule-provider-name>`, all of which can list several entries separated by commas, such as `geosite:cn,private` and `a.com,b.com`.

Among domain wildcards, a full domain takes priority over `*` wildcards, and `*` wildcards take priority over `+` wildcards; `*` can also appear in a middle level. Keys of different kinds are matched in written order, and the first match takes effect.

Values may be a string or an array.

## proxy-server-nameserver

Resolution servers for proxy node domains, used only to resolve proxy nodes' domains. If omitted, the `nameserver-policy`, `nameserver`, and `fallback` configuration is followed.

## proxy-server-nameserver-policy

Same format as `nameserver-policy`, used only for node domain resolution, and effective if and only if `proxy-server-nameserver` is non-empty.

## direct-nameserver

DNS servers for resolving domains on direct exits. If omitted, the `nameserver-policy`, `nameserver`, and `fallback` configuration is followed.

## direct-nameserver-follow-policy

Whether to follow `nameserver-policy`. Not followed by default; effective only when `direct-nameserver` is non-empty.

## nameserver

Default domain resolution servers. The defaults are:

```{.yaml linenums="1"}
dns:
  nameserver:
    - https://doh.pub/dns-query
    - tls://223.5.5.5:853
```

Servers within the same list are queried concurrently, and the first usable result is taken.

## fallback

Fallback domain resolution servers; generally overseas DNS, to keep results trustworthy. Effective only for A/AAAA/CNAME queries; see `fallback-filter` for how the decision is made.

## fallback-filter

Fallback resolution server filtering; read only when `fallback` is configured. Queries meeting the conditions use the `fallback` result, or are resolved with `fallback` only.

Queries matching the domain conditions (`geosite`, `domain`) use `fallback` only. For other queries, if the result IP matches an IP condition (`geoip`, `ipcidr`), or the `nameserver` query fails or returns empty, the `fallback` result is used.

By default `geoip: false`, `geoip-code` is empty, and `geosite`/`ipcidr`/`domain` are all empty, meaning no filtering.

### geoip

Whether to enable the geoip check. Disabled by default. When enabled, `geoip-code` must also be given, otherwise this filter is skipped.

### geoip-code

Allowed values are country codes, such as `CN`.

When a public IP outside that country appears in the `nameserver` result, the `fallback` result is adopted. With `lan`, any non-LAN IP triggers `fallback`.

### geosite

Allowed values are sets contained in the corresponding geosite data. Queries matching domains in the set are resolved with `fallback` only, without using `nameserver`.

### ipcidr

Written as an IP or `IP/prefix`. When `nameserver` resolves to a result in these ranges, the `fallback` resolution result is adopted.

### domain

Domain wildcard list. Queries matching these domains are resolved directly with `fallback`, without using `nameserver`.

## fallback-lazy-query

Default `false`: `nameserver` and `fallback` are queried concurrently, then chosen between according to `fallback-filter`. When `true`, the `nameserver` result is first checked against `fallback-filter`, and the `fallback` query is issued only when needed.

## Additional parameters {#additional-params}

This applies to DNS servers reached at public addresses. Parameters are appended with `#` and joined with `&`.

Apart from specifying a proxy/interface, `ecs`, and `name-cert-verify`, all other values are bool (`true`/`false`), and only `true` takes effect. Unrecognized parameters are ignored.

### Example

```{.yaml linenums="1"}
dns:
  nameserver:
    - 'https://8.8.8.8/dns-query#proxy&ecs=1.1.1.1/24&ecs-override=true'
```

Here `proxy` is an outbound name; this DNS server is connected to through that outbound.

### Connecting DNS through a specified proxy/interface

An existing outbound (proxy or proxy group) is used first; if no outbound has that name, the connection is made through the named interface.

`#RULES` connects following the routing rules, equivalent to enabling [respect-rules](#respect-rules) for that server.

To query through a proxy, configure `proxy-server-nameserver`, to avoid a chicken-and-egg problem.

### h3

Forces HTTP/3; applies only to `https://` servers. When given, the DoH connection is forced to HTTP/3; make sure the DoH server supports HTTP/3 before using it.

### skip-cert-verify

Skips TLS certificate verification; applies to `tls://`, `https://`, and `quic://` servers.

### name-cert-verify

Changes only the certificate DNSName verification target, not the SNI; applies to `tls://`, `https://`, and `quic://` servers.

### ecs

Specifies the subnet address for DNS queries (an IP or `IP/prefix`).

### ecs-override

Forcibly overrides the subnet address of DNS queries; if omitted, it is added only when the query does not already carry one.

### disable-ipv4

Discards A answers: A queries return an empty resolution directly, and A records in answers are also removed.

### disable-ipv6

Discards AAAA answers: AAAA queries return an empty resolution directly, and AAAA records in answers are also removed.

### disable-qtype-\<int\>

Discards answers of a specific type; for example, `disable-qtype-65=true` blocks DNS resolution of the HTTPS (TYPE65) type. Queries of that type return an empty resolution directly, and records of that type in answers are also removed.

### disable-reuse

For `tls://` servers, open a new connection for each query instead of reusing an existing one.
