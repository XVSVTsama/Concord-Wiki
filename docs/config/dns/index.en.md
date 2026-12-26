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

See [DNS types](./type.md) for how server lists are written, and [resolution flow](./diagram.md) for the resolution process.

## enable

Whether to enable the built-in DNS. Disabled by default, in which case system DNS resolution is used; once enabled, `nameserver` (including `system://` appended by `append-system`) must not be empty.

When enabled, the `listen` address (when non-empty), TUN queries whose destination matches `tun.dns-hijack`, and queries sent by `dns`-type outbounds enter the same processing chain. When disabled, nothing is listened on; the latter two still answer, but only system DNS and `hosts` are used, without fake-ip, redir-host, `nameserver-policy`, or `fallback`.

## cache-algorithm

The available cache eviction algorithms are:

- `lru`: Least Recently Used, the default; when omitted or set to another value, it is treated as `lru`.
- `arc`: Adaptive Replacement Cache, selected only when written as lowercase `arc`.

## cache-max-size

DNS cache capacity, counted in entries. The default `0` uses the built-in capacity of 4096; a positive value sets that value.

## prefer-h3

Enables HTTP/3 preference for `https://` upstreams: the first query tries HTTP/3 and HTTP/2 at the same time and uses the protocol that answers first for subsequent queries, probing again after a failure or timeout. Disabled by default.

## listen

Listen address of the DNS service; both UDP and TCP are enabled, in `address:port` format. Default empty, no listener.

## listen-routing-mark

Sets the routing mark of the DNS listening socket; default `0` means not set.

## ipv6

Whether to query upstream for and return AAAA records; disabled by default. Taking effect also requires the top-level `ipv6` to be `true`, which defaults to `true`.

In the DNS query chain, when either one is `false`, upstream AAAA queries return an empty answer; `hosts` answers configured directly are unaffected, and IPv6 hints are stripped from SVCB/HTTPS answers. Internal resolution is affected only by the top-level `ipv6`.

## ipv6-timeout

When querying A and AAAA together, the upper limit for continuing to wait for the AAAA result after the A result returns, in milliseconds; default `100`; `0` is treated as 100 milliseconds.

## enhanced-mode

Enhanced mode can be `normal`, `fake-ip`, or `redir-host`; default `redir-host`; effective only when `dns.enable: true`.

- `normal`: returns the upstream resolution result directly and does not save the IP-to-domain correspondence.
- `redir-host`: returns real IPs and records the correspondence, so later connections can recover the domain from the IP. The mapping records only global unicast IPs; IPs answered directly by `hosts` are not subject to this restriction.
- `fake-ip`: allocates addresses from `fake-ip-range` (and `fake-ip-range6`) and records the mapping, recovering the domain from that address at connection time. A/AAAA queries allocate a fake-ip from the corresponding address pool and return an empty answer when there is no such pool or allocation fails; SVCB/HTTPS queries return an empty answer directly without forwarding upstream, and other record types continue with real upstream queries. For domains filtered by `fake-ip-filter` that undergo real queries, all IP hints are stripped from their SVCB/HTTPS answers.

## fake-ip-range

The IPv4 address range used by fake-ip mode; must be an IPv4 CIDR; default `198.18.0.1/16`.

## fake-ip-range6

The IPv6 address range used by fake-ip mode; must be an IPv6 CIDR; default empty. This field is not read when the top-level `ipv6` is `false`; allocating IPv6 fake-ips also requires `dns.ipv6: true`.

In fake-ip mode the two address ranges cannot both be empty; when `fake-ip-range6` is disabled by the top-level `ipv6`, it counts as empty.

## fake-ip-filter

fake-ip filter list; by default includes `dns.msftncsi.com`, `www.msftncsi.com`, and `www.msftconnecttest.com`.

In `blacklist` and `whitelist` modes, domain wildcards are supported: `*.example.com` matches one level of subdomain, `+.example.com` matches the domain itself and all subdomains, `.example.com` matches all subdomains, and `*` can also be placed in a middle level, for example `test.*.example.com`.

Domain sets can also be referenced as `geosite:<set-name>` and `rule-set:<rule-set-name>`, and multiple names can be separated by commas.

## fake-ip-filter-mode

Filter mode can be `blacklist`, `whitelist`, or `rule`; default `blacklist`.

- `blacklist`: domains matching `fake-ip-filter` return real IPs, and the rest return fake-ip.
- `whitelist`: only domains matching `fake-ip-filter` return fake-ip, and the rest return real IPs.
- `rule`: `fake-ip-filter` is written as rules, one per line, matched from top to bottom; the first matching rule decides the result, and if none matches, fake-ip is returned. Only rule types `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-REGEX`, `DOMAIN-WILDCARD`, `GEOSITE`, `RULE-SET`, and `MATCH` are allowed, and the target can only be `fake-ip` or `real-ip`.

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

Configures the TTL (in seconds) returned for fake-ip queries; default `1`; values less than 1 are treated as 1.

## use-hosts

Whether to use the configured [hosts](./hosts.md) in DNS answers; enabled by default.

This option controls only the `hosts` stage in the DNS query chain; internal domain resolution queries `hosts` first but does not allocate fake-ip or record the IP-to-domain mapping, and is not controlled by this option.

## use-system-hosts

Whether to query the system hosts file; enabled by default; takes effect only when `dns` is enabled.

## append-system

Appends `system://` at the end of `nameserver`; disabled by default; if the list already contains `system` or `system://`, it is not added again.

## respect-rules

Whether connections to the DNS servers used by `nameserver`, `nameserver-policy`, and `fallback` follow the [routing rules](../rules/index.md); disabled by default. When enabled, `proxy-server-nameserver` must be configured.

## default-nameserver

Bootstrap servers used to resolve the domain names of other DNS servers; at least one entry is required.

Each entry can be a pure IP or `system`, may carry a port, and may use an encrypted DNS form, but the host part must still be an IP, for example `tls://223.5.5.5:853`.

If omitted, these four addresses are used: `114.114.114.114`, `223.5.5.5`, `8.8.8.8`, and `1.0.0.1`.

On Linux, if systemd-resolved's stub forwards queries to this core's TUN, `system://` instead uses its listed non-TUN upstreams; only when the system DNS consists entirely of this core TUN's own addresses does it fall back to resolving with this key. For details, see the [system type](./type.md#system).

## nameserver-policy

Specifies resolution servers individually for particular domains. On a match, only that entry's servers are used, taking priority over `nameserver` and `fallback`.

Keys can be domain wildcards, `geosite:<set-name>`, or `rule-set:<rule-set-name>`, all of which can list several entries separated by commas, for example `geosite:cn,private` and `a.com,b.com`.

Among domain wildcards, a full domain takes priority over `*` wildcards, and `*` wildcards take priority over `+` wildcards; `*` can also be in a middle level. Keys of different types are matched in written order, and the first matching entry takes effect.

Values can be a single string or an array.

## proxy-server-nameserver

Servers dedicated to resolving proxy node domain names; when not configured, `nameserver-policy`, `nameserver`, and `fallback` are followed. When configured, this group does not use `fallback` and can be combined with `proxy-server-nameserver-policy`.

## proxy-server-nameserver-policy

Same format as `nameserver-policy`, used only for proxy node domain resolution; it takes effect only when `proxy-server-nameserver` is non-empty, and configuring this item alone while that list is empty causes loading to fail.

## direct-nameserver

DNS servers used to resolve target domain names for direct outbounds; when not configured, `nameserver-policy`, `nameserver`, and `fallback` are followed. When configured, this group does not use `fallback`.

## direct-nameserver-follow-policy

Whether direct resolution follows `nameserver-policy`; disabled by default; takes effect only when `direct-nameserver` is configured.

## nameserver

Default domain resolution servers; when omitted, the following built-in values are used:

```{.yaml linenums="1"}
dns:
  nameserver:
    - https://doh.pub/dns-query
    - tls://223.5.5.5:853
```

Servers in the same list are queried concurrently, and the first usable result obtained is used; errors, SERVFAIL, and REFUSED do not count as usable results, while NXDOMAIN and empty answers do.

Results of all types are cached according to TTL, except TXT queries for `_acme-challenge`; the cache TTL is the minimum across the answer sections, and a TTL of 0 is not cached. Each resolution group has its own cache; expired entries are answered with TTL 1 while a refresh is started in the background.

## fallback

Fallback domain resolution servers; effective only for IN-class A/AAAA/CNAME queries, with the specific decision determined by `fallback-filter`.

## fallback-filter

Controls under what conditions `fallback` is used; actually takes effect only when `fallback` is configured. Matching queries use the `fallback` result, or query only `fallback`.

Queries matching domain conditions (`geosite`, `domain`) are sent only to `fallback`. For other queries, if the addresses returned by `nameserver` match IP conditions (`geoip`, `ipcidr`), or the `nameserver` query fails or returns no address, the `fallback` result is used instead.

By default `geoip: false`, `geoip-code` is empty, and `geosite`/`ipcidr`/`domain` are all empty, so no filtering is done by default.

### geoip

Whether to enable the geoip check; disabled by default. When enabled but `geoip-code` is empty, it only issues a warning and skips the geoip check; other conditions still take effect as usual.

### geoip-code

Fill in a country or region code, for example `CN`.

As long as a public address returned by `nameserver` does not belong to the country/region specified by `geoip-code` (including cases where the database has no record), the `fallback` result is used; LAN addresses do not trigger it. When `lan` is specified, all non-LAN addresses trigger it.

### geosite

Fill in a GeoSite set name; when the queried domain belongs to the set, resolution is sent only to `fallback`, without asking `nameserver`.

### ipcidr

Written as an IP or `IP/mask`; when an address returned by `nameserver` matches these ranges, the `fallback` resolution result is used.

### domain

Domain wildcard list. Queries matching these domains are resolved directly with `fallback`, without using `nameserver`.

## fallback-lazy-query

Default `false`: `nameserver` and `fallback` are queried concurrently and then chosen between according to `fallback-filter`. When set to `true`, the `nameserver` result is first checked against `fallback-filter`, and the `fallback` query is issued only when needed.

## Additional parameters {#additional-params}

The following parameters can be appended after `#` of any DNS server address; multiple parameters are joined with `&`, and parameter values are percent-decoded first.

Except for specifying an outbound, `ecs`, and `name-cert-verify`, the values of all other parameters are boolean (`true`/`false`), and only `true` takes effect.

### Example

```{.yaml linenums="1"}
dns:
  nameserver:
    - 'https://8.8.8.8/dns-query#proxy&ecs=1.1.1.1/24&ecs-override=true'
```

In the example, `proxy` is an outbound name, meaning this DNS server is connected to through that outbound.

### Connecting DNS through a specified proxy/interface

A standalone name after `#` is first resolved as an existing outbound (proxy or proxy group); if no outbound with that name exists, it is used as a network interface name to bind the socket.

`#RULES` makes connections to this server follow routing rules, equivalent to enabling [respect-rules](#respect-rules) individually for it.

### h3

Forces HTTP/3; valid only for `https://` servers, and establishes the DoH connection directly with HTTP/3.

### skip-cert-verify

Skips TLS certificate verification; applies to `tls://`, `https://`, and `quic://` servers.

### name-cert-verify

Only changes the name used for certificate DNSName verification, without changing SNI; applies to `tls://`, `https://`, and `quic://` servers.

### ecs

Specifies the subnet address carried by DNS queries; can be written as an IP or `IP/mask`.

### ecs-override

When `true`, forcibly overrides any subnet address already present in the query; when omitted, it is added only if the original query carries no subnet.

### disable-ipv4

Discards A records: A queries directly get an empty answer, and A records in other answers are also removed.

### disable-ipv6

Discards AAAA records: AAAA queries directly get an empty answer, and AAAA records in other answers are also removed.

### disable-qtype-\<int\>

Blocks answers of the specified DNS type; for example, `disable-qtype-65=true` blocks HTTPS (TYPE65) resolution: queries of that type directly return an empty answer, and records of that type in other answers are also removed. Unknown type numbers are ignored.

### disable-reuse

Applies to `tls://` servers: opens a new connection for every query instead of reusing an existing one.
