# <span class="concord-new-title">Filter rules</span> <span class="concord-new-badge">✦ New in Concord</span> {#filter}

A filter rule decides which policy a connection takes, by domain, IP, and similar conditions. One per line:

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### <span class="concord-new-title">Full form</span> {#full-form}

```text
<type>,<payload>,<policy>[,options…]
```

Spaces around each part do not count.

### <span class="concord-new-title">Type and policy</span> {#type-and-policy}

Types are case-insensitive. The policy is required.

### <span class="concord-new-title">Judging order</span> {#judging-order}

```text
host-suffix, ads.example.com, reject
host-suffix, example.com, direct
```

Module rules go before the profile's rules, keeping their order in the snippet. A connection is judged in order, and the first matching rule decides the policy.

### <span class="concord-new-title">Policy part</span> {#policy-part}

The policy part's values are in the policy sections below. Any other name is mapped as written, through `module-policy`, to an outbound name in the profile.

### <span class="concord-new-title">Options part</span> {#options-part}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
host-suffix, example.com, proxy, extended-matching
```

Options sit after the policy. See the `no-resolve` and `extended-matching` sections below.

## <span class="concord-new-title">`host`</span> {#host}

```text
host, www.example.com, proxy
```

### <span class="concord-new-title">Payload</span> {#host-payload}

The payload is one domain.

### <span class="concord-new-title">When omitted</span> {#host-omitted}

The type part has no default. The policy part is required, with no default policy.

### <span class="concord-new-title">`DOMAIN` matching</span> {#host-matching}

Matches as Surge's `DOMAIN`. The target domain must equal the payload exactly; subdomains do not match.

### <span class="concord-new-title">`extended-matching`</span> {#host-extended-matching}

```text
host, www.example.com, proxy, extended-matching
```

The options may carry `extended-matching`. The same domain condition also matches the name used for dialing, the sniffed name, and the request's `Host` header.

## <span class="concord-new-title">`host-suffix`</span> {#host-suffix}

```text
host-suffix, example.com, reject
```

### <span class="concord-new-title">Payload</span> {#host-suffix-payload}

The payload is one domain suffix.

### <span class="concord-new-title">When omitted</span> {#host-suffix-omitted}

The type part has no default. The policy part is required, with no default policy.

### <span class="concord-new-title">`DOMAIN-SUFFIX` matching</span> {#host-suffix-matching}

Matches as Surge's `DOMAIN-SUFFIX`. The target domain equals the payload or is a subdomain of it.

### <span class="concord-new-title">Matching and not matching</span> {#host-suffix-examples}

```text
example.com
ads.example.com
badexample.com
```

The example matches `example.com` and `ads.example.com`. It does not match `badexample.com`.

### <span class="concord-new-title">`extended-matching`</span> {#host-suffix-extended-matching}

The options may carry `extended-matching`. It is judged against the same names as in the `host` section.

## <span class="concord-new-title">`host-keyword`</span> {#host-keyword}

```text
host-keyword, ads, reject
```

### <span class="concord-new-title">Payload</span> {#host-keyword-payload}

The payload is a piece of text appearing in the domain.

### <span class="concord-new-title">When omitted</span> {#host-keyword-omitted}

The type part has no default. The policy part is required, with no default policy.

### <span class="concord-new-title">`DOMAIN-KEYWORD` matching</span> {#host-keyword-matching}

Matches as Surge's `DOMAIN-KEYWORD`. The target domain contains the payload text; it need not sit on a label boundary.

### <span class="concord-new-title">`extended-matching`</span> {#host-keyword-extended-matching}

The options may carry `extended-matching`. It is judged against the same names as in the `host` section.

## <span class="concord-new-title">`host-wildcard`</span> {#host-wildcard}

```text
host-wildcard, *.example.com, proxy
```

### <span class="concord-new-title">Payload</span> {#host-wildcard-payload}

The payload is a domain with wildcards.

### <span class="concord-new-title">`*` and `?`</span> {#host-wildcard-chars}

`*` matches zero or more characters. `?` matches one character.

### <span class="concord-new-title">When omitted</span> {#host-wildcard-omitted}

The type part has no default. The policy part is required, with no default policy.

### <span class="concord-new-title">`DOMAIN-WILDCARD` matching</span> {#host-wildcard-matching}

Matches as Surge's `DOMAIN-WILDCARD`. `*` can match across `.`.

### <span class="concord-new-title">`extended-matching`</span> {#host-wildcard-extended-matching}

The options may carry `extended-matching`. It is judged against the same names as in the `host` section.

## <span class="concord-new-title">`ip-cidr`</span> {#ip-cidr}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

### <span class="concord-new-title">Payload</span> {#ip-cidr-payload}

The payload is an IPv4 CIDR, or a single IPv4 address. A single address counts as `/32`.

### <span class="concord-new-title">Without `no-resolve`</span> {#ip-cidr-omitted}

Without `no-resolve`, a domain target is first resolved to an IP. It is then judged against the payload range.

### <span class="concord-new-title">`IP-CIDR` matching</span> {#ip-cidr-matching}

Matches the target IP as Surge's `IP-CIDR`.

### <span class="concord-new-title">`no-resolve` option</span> {#ip-cidr-no-resolve}

The `no-resolve` option may follow the policy. See its section below.

## <span class="concord-new-title">`ip6-cidr`</span> {#ip6-cidr}

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

### <span class="concord-new-title">Payload</span> {#ip6-cidr-payload}

The payload is an IPv6 CIDR, or a single IPv6 address. A single address counts as `/128`.

### <span class="concord-new-title">Without `no-resolve`</span> {#ip6-cidr-omitted}

Without `no-resolve`, a domain target is first resolved to an IP. It is then judged against the payload range.

### <span class="concord-new-title">`IP-CIDR6` matching</span> {#ip6-cidr-matching}

Matches the target IPv6 address as Surge's `IP-CIDR6`.

### <span class="concord-new-title">`no-resolve` option</span> {#ip6-cidr-no-resolve}

The `no-resolve` option may follow the policy. See its section below.

## <span class="concord-new-title">`geoip`</span> {#geoip}

```text
geoip, CN, direct
```

### <span class="concord-new-title">Payload</span> {#geoip-payload}

The payload is a country code.

### <span class="concord-new-title">Without `no-resolve`</span> {#geoip-omitted}

Without `no-resolve`, a domain target is first resolved to an IP. It is then judged by its country.

### <span class="concord-new-title">`GEOIP` matching</span> {#geoip-matching}

Matches as Surge's `GEOIP`. The target IP's country equals the payload.

### <span class="concord-new-title">`no-resolve` option</span> {#geoip-no-resolve}

The `no-resolve` option may follow the policy. See its section below.

## <span class="concord-new-title">`ip-asn`</span> {#ip-asn}

```text
ip-asn, 13335, proxy
```

### <span class="concord-new-title">Payload</span> {#ip-asn-payload}

The payload is an ASN number.

### <span class="concord-new-title">Without `no-resolve`</span> {#ip-asn-omitted}

Without `no-resolve`, a domain target is first resolved to an IP. It is then judged by its ASN.

### <span class="concord-new-title">`IP-ASN` matching</span> {#ip-asn-matching}

Matches the target IP's ASN as Surge's `IP-ASN`. It is based on `ASN.mmdb`.

### <span class="concord-new-title">While `ASN.mmdb` is not loaded</span> {#ip-asn-not-loaded}

While that file is not yet loaded, the line does not match.

### <span class="concord-new-title">`no-resolve` option</span> {#ip-asn-no-resolve}

The `no-resolve` option may follow the policy. See its section below.

## <span class="concord-new-title">`user-agent`</span> {#user-agent}

```text
user-agent, *HttpDNS*, reject
```

### <span class="concord-new-title">Payload</span> {#user-agent-payload}

The payload is a User-Agent match string. Matching is case-sensitive.

### <span class="concord-new-title">`*` and `?`</span> {#user-agent-chars}

`*` matches zero or more characters. `?` matches one character.

### <span class="concord-new-title">When omitted</span> {#user-agent-omitted}

The type part has no default. The policy part is required, with no default policy.

### <span class="concord-new-title">`USER-AGENT` matching</span> {#user-agent-matching}

Matches the HTTP request's `User-Agent` header as Surge's `USER-AGENT`.

### <span class="concord-new-title">Place in the rule table</span> {#user-agent-position}

The line's place in the rule table is as for other filter rules: before the profile's rules. It is judged in snippet line order.

## <span class="concord-new-title">`no-resolve`</span> {#no-resolve}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### <span class="concord-new-title">Position</span> {#no-resolve-position}

The value is the literal `no-resolve` among the options. It sits after the policy part.

### <span class="concord-new-title">When omitted</span> {#no-resolve-omitted}

When omitted, four types trigger DNS resolution for a domain target and judge by the resolved IP:

- `ip-cidr`
- `ip6-cidr`
- `geoip`
- `ip-asn`

### <span class="concord-new-title">A domain target</span> {#no-resolve-domain}

With this option, a domain target is not resolved for this line. A target that is itself an IP is judged as usual.

### <span class="concord-new-title">When an earlier rule resolved</span> {#no-resolve-earlier}

If an earlier rule already triggered resolution, this line still judges by the result.

### <span class="concord-new-title">Scope</span> {#no-resolve-scope}

The option acts only on the four types above, which judge by target IP.

## <span class="concord-new-title">`extended-matching`</span> {#extended-matching}

```text
host-suffix, example.com, proxy, extended-matching
```

### <span class="concord-new-title">Position</span> {#extended-matching-position}

The value is the literal `extended-matching` among the options. It sits after the policy part.

### <span class="concord-new-title">When omitted</span> {#extended-matching-omitted}

When omitted, the domain condition is judged by the target domain only.

### <span class="concord-new-title">The four types</span> {#extended-matching-types}

With this option, the domain condition of four types matches the names in the next section:

- `host`
- `host-suffix`
- `host-keyword`
- `host-wildcard`

### <span class="concord-new-title">Names matched</span> {#extended-matching-names}

Besides the target domain, it matches:

- the name used for dialing
- the sniffed name (SNI needs sniffing on)
- the request's `Host` header (when the MITM engine routes requests one by one)

A match on any of them matches the line.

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
