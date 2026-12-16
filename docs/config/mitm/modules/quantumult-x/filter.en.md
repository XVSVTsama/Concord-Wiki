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

The policy part's values are in the policy sections below; any other name is mapped as written, through `module-policy`, to an outbound name in the profile. Options sit after the policy; see the `no-resolve` and `extended-matching` sections below.

## <span class="concord-new-title">`host`</span> {#host}

Payload: one domain. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host, www.example.com, proxy
```

Matches as Surge's `DOMAIN`: the target domain must equal the
payload exactly; subdomains do not match. The options may carry
`extended-matching`, which makes the same domain condition also
match the name used for dialing, the sniffed name, and the
request's `Host` header.

## <span class="concord-new-title">`host-suffix`</span> {#host-suffix}

Payload: one domain suffix. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host-suffix, example.com, reject
```

Matches as Surge's `DOMAIN-SUFFIX`: the target domain equals the
payload or is a subdomain of it. The example matches
`example.com` and `ads.example.com`, not `badexample.com`. The
options may carry `extended-matching`, judged against the same
names as in the `host` section.

## <span class="concord-new-title">`host-keyword`</span> {#host-keyword}

Payload: a piece of text appearing in the domain. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host-keyword, ads, reject
```

Matches as Surge's `DOMAIN-KEYWORD`: the target domain contains
the payload text; it need not sit on a label boundary. The
options may carry `extended-matching`, judged against the same
names as in the `host` section.

## <span class="concord-new-title">`host-wildcard`</span> {#host-wildcard}

Payload: a domain with wildcards; `*` matches zero or more characters, `?` matches one character. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
host-wildcard, *.example.com, proxy
```

Matches as Surge's `DOMAIN-WILDCARD`; `*` can match across `.`.
The options may carry `extended-matching`, judged against the
same names as in the `host` section.

## <span class="concord-new-title">`ip-cidr`</span> {#ip-cidr}

Payload: an IPv4 CIDR, or a single IPv4 address, which counts as `/32`. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged against the payload range.

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

Matches the target IP as Surge's `IP-CIDR`. The `no-resolve`
option may follow the policy; see its section below.

## <span class="concord-new-title">`ip6-cidr`</span> {#ip6-cidr}

Payload: an IPv6 CIDR, or a single IPv6 address, which counts as `/128`. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged against the payload range.

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

Matches the target IPv6 address as Surge's `IP-CIDR6`. The
`no-resolve` option may follow the policy; see its section
below.

## <span class="concord-new-title">`geoip`</span> {#geoip}

Payload: a country code. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged by its country.

```text
geoip, CN, direct
```

Matches as Surge's `GEOIP`: the target IP's country equals the
payload. The `no-resolve` option may follow the policy; see its
section below.

## <span class="concord-new-title">`ip-asn`</span> {#ip-asn}

Payload: an ASN number. When omitted: without `no-resolve`, a domain target is first resolved to an IP and then judged by its ASN.

```text
ip-asn, 13335, proxy
```

Matches the target IP's ASN as Surge's `IP-ASN`, based on
`ASN.mmdb`; while that file is not yet loaded, the line does not
match. The `no-resolve` option may follow the policy; see its
section below.

## <span class="concord-new-title">`user-agent`</span> {#user-agent}

Payload: a User-Agent match string; `*` matches zero or more characters, `?` matches one character, case-sensitively. When omitted: the type part has no default; the policy part is required, with no default policy.

```text
user-agent, *HttpDNS*, reject
```

Matches the HTTP request's `User-Agent` header as Surge's
`USER-AGENT`. The line's place in the rule table is as for other
filter rules: before the profile's rules, judged in snippet line
order.

## <span class="concord-new-title">`no-resolve`</span> {#no-resolve}

Values: the literal `no-resolve` among the options, after the policy part. When omitted: the four types `ip-cidr`, `ip6-cidr`, `geoip`, and `ip-asn` trigger DNS resolution for a domain target and judge by the resolved IP.

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

With this option, a domain target is not resolved for this line;
a target that is itself an IP is judged as usual. If an earlier
rule already triggered resolution, this line still judges by the
result. The option acts only on the four types above, which
judge by target IP.

## <span class="concord-new-title">`extended-matching`</span> {#extended-matching}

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

## <span class="concord-new-title">Policies</span> {#policy}

### <span class="concord-new-title">`proxy`</span> {#proxy}

```text
ip-cidr, 203.0.113.0/24, proxy
```

`proxy` has the same effect as `PROXY`.

### <span class="concord-new-title">`direct`</span> {#direct}

```text
host-suffix, example.com, direct
```

`direct` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.

### <span class="concord-new-title">`reject`</span> {#reject}

```text
host-suffix, ads.example.com, reject
```

`reject` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.

### <span class="concord-new-title">`reject-drop`</span> {#reject-drop}

```text
host-suffix, ads.example.com, reject-drop
```

`reject-drop` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.

### <span class="concord-new-title">`reject-no-drop`</span> {#reject-no-drop}

```text
host-suffix, ads.example.com, reject-no-drop
```

`reject-no-drop` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.

### <span class="concord-new-title">`reject-tinygif`</span> {#reject-tinygif}

```text
host-suffix, ads.example.com, reject-tinygif
```

`reject-tinygif` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.

### <span class="concord-new-title">`reject-dict`</span> {#reject-dict}

```text
host-suffix, ads.example.com, reject-dict
```

`reject-dict` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.

### <span class="concord-new-title">`reject-array`</span> {#reject-array}

```text
host-suffix, ads.example.com, reject-array
```

`reject-array` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.

### <span class="concord-new-title">`reject-200`</span> {#reject-200}

```text
host-suffix, ads.example.com, reject-200
```

`reject-200` is case-insensitive and acts as the policy of the same name in Surge's `[Rule]`.
