# <span class="concord-new-title">Filter rules</span> <span class="concord-new-badge">✦ New in Concord</span> {#filter}

A filter rule decides which policy a connection takes, by domain,
IP, and similar conditions. One per line:

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

The full form is `<type>,<payload>,<policy>[,options…]`; spaces
around each part do not count. Types are case-insensitive and the
policy is required. Module rules go before the profile's rules,
keeping their order in the snippet; a connection is judged in
order, and the first matching rule decides the policy.

The policy part takes these values: lowercase `proxy` has the
same effect as `PROXY`; `direct` and the `reject` family
(`reject`, `reject-drop`, `reject-no-drop`, `reject-tinygif`,
`reject-dict`, `reject-array`, `reject-200`) are
case-insensitive and act as in Surge's `[Rule]`; any other name
is mapped as written, through `module-policy`, to an outbound
name in the profile. Options sit after the policy; see the
`no-resolve` and `extended-matching` sections below.

| Type | Matches as Surge | Payload |
|---|---|---|
| `host` | `DOMAIN` | Domain |
| `host-suffix` | `DOMAIN-SUFFIX` | Domain suffix |
| `host-keyword` | `DOMAIN-KEYWORD` | Domain keyword |
| `host-wildcard` | `DOMAIN-WILDCARD` | Domain with `*`, `?` |
| `ip-cidr` | `IP-CIDR` | IPv4 address or CIDR |
| `ip6-cidr` | `IP-CIDR6` | IPv6 address or CIDR |
| `geoip` | `GEOIP` | Country code |
| `ip-asn` | `IP-ASN` | ASN |
| `user-agent` | `USER-AGENT` | User-Agent match string |

## <span class="concord-new-title">Exact domain match (host)</span> {#host}

Payload: one domain. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host, www.example.com, proxy
```

Matches as Surge's `DOMAIN`: the target domain must equal the
payload exactly; subdomains do not match. The options may carry
`extended-matching`, which makes the same domain condition also
match the name used for dialing, the sniffed name, and the
request's `Host` header.

## <span class="concord-new-title">Domain suffix match (host-suffix)</span> {#host-suffix}

Payload: one domain suffix. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host-suffix, example.com, reject
```

Matches as Surge's `DOMAIN-SUFFIX`: the target domain equals the
payload or is a subdomain of it. The example matches
`example.com` and `ads.example.com`, not `badexample.com`. The
options may carry `extended-matching`, judged against the same
names as in the `host` section.

## <span class="concord-new-title">Domain keyword match (host-keyword)</span> {#host-keyword}

Payload: a piece of text appearing in the domain. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host-keyword, ads, reject
```

Matches as Surge's `DOMAIN-KEYWORD`: the target domain contains
the payload text; it need not sit on a label boundary. The
options may carry `extended-matching`, judged against the same
names as in the `host` section.

## <span class="concord-new-title">Domain wildcard match (host-wildcard)</span> {#host-wildcard}

Payload: a domain with wildcards; `*` matches zero or more characters, `?` matches one character. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host-wildcard, *.example.com, proxy
```

Matches as Surge's `DOMAIN-WILDCARD`; `*` can match across `.`.
The options may carry `extended-matching`, judged against the
same names as in the `host` section.

## <span class="concord-new-title">IPv4 CIDR match (ip-cidr)</span> {#ip-cidr}

Payload: an IPv4 CIDR, or a single IPv4 address, which counts as `/32`. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged against the payload range.

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

Matches the target IP as Surge's `IP-CIDR`. The `no-resolve`
option may follow the policy; see its section below.

## <span class="concord-new-title">IPv6 CIDR match (ip6-cidr)</span> {#ip6-cidr}

Payload: an IPv6 CIDR, or a single IPv6 address, which counts as `/128`. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged against the payload range.

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

Matches the target IPv6 address as Surge's `IP-CIDR6`. The
`no-resolve` option may follow the policy; see its section
below.

## <span class="concord-new-title">Country of the IP (geoip)</span> {#geoip}

Payload: a country code. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged by its country.

```text
geoip, CN, direct
```

Matches as Surge's `GEOIP`: the target IP's country equals the
payload. The `no-resolve` option may follow the policy; see its
section below.

## <span class="concord-new-title">ASN of the IP (ip-asn)</span> {#ip-asn}

Payload: an ASN number. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged by its ASN.

```text
ip-asn, 13335, proxy
```

Matches the target IP's ASN as Surge's `IP-ASN`, based on
`ASN.mmdb`; while that file is not yet loaded, the line does not
match. The `no-resolve` option may follow the policy; see its
section below.

## <span class="concord-new-title">User-Agent match (user-agent)</span> {#user-agent}

Payload: a User-Agent match string; `*` matches zero or more characters, `?` matches one character, case-sensitively. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
user-agent, *HttpDNS*, reject
```

Matches the HTTP request's `User-Agent` header as Surge's
`USER-AGENT`. The line's place in the rule table is as for other
filter rules: before the profile's rules, judged in snippet line
order.

## <span class="concord-new-title">No DNS resolution (no-resolve)</span> {#no-resolve}

Values: the literal `no-resolve` among the options, after the policy part. When omitted: the four types `ip-cidr`, `ip6-cidr`, `geoip`, and `ip-asn` trigger DNS resolution for a domain target and judge by the resolved IP.

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

With this option, a domain target is not resolved for this line;
a target that is itself an IP is judged as usual. If an earlier
rule already triggered resolution, this line still judges by the
result. The option acts only on the four types above, which
judge by target IP.

## <span class="concord-new-title">Extended matching (extended-matching)</span> {#extended-matching}

Values: the literal `extended-matching` among the options, after the policy part. When omitted: the domain condition is judged by the target domain only.

```text
host-suffix, example.com, proxy, extended-matching
```

With this option, the domain condition of the four types `host`,
`host-suffix`, `host-keyword`, and `host-wildcard` matches, besides
the target domain, the name used for dialing and the sniffed name
(SNI needs sniffing on); when the MITM engine routes requests one
by one, it also matches the request's `Host` header. A match on
any of them matches the line.
