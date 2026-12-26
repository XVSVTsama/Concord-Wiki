# Filter rules {#filter}

Quantumult X filter rules are a comma-separated line: first the type and payload, then the policy, and finally options as needed. When read, they are converted into Concord rules; the type determines how to match, and the policy determines what happens on a match.

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### Full form {#full-form}

```text
<类型>,<载荷>,<策略>[,选项…]
```

Whitespace at both ends of each part is stripped. Type, payload, and policy must be written in order, with options following the policy separated by commas.

### Type and policy {#type-and-policy}

Type comparison is case-insensitive, and there is no default type; the policy must also be present and cannot be omitted to get a default value. `final` is not among the available types; such lines are ignored because of the rule-position semantics.

### Judging order {#judging-order}

```text
host-suffix, ads.example.com, reject
host-suffix, example.com, direct
```

Rules in the snippet are placed as a whole before the profile's own rules, keeping their order in the source text. A connection is judged in rule order, and the first matching rule decides the policy.

### Policy part {#policy-part}

The policy part can be one of the built-in policies listed below or any name; names other than the built-in ones are passed as written to `module-policy` to be mapped to an outbound in the profile.

### Options part {#options-part}

The `force-cellular`, `multi-interface`, `multi-interface-balance`, and `via-interface` options are discarded when reading and do not enter the profile (even written in the `=` form, they are discarded by key name). The remaining options are passed as-is to the rule reader; the effects of `no-resolve` and `extended-matching` are described below.

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
host-suffix, example.com, proxy, extended-matching
```

## `host` {#host}

```text
host, www.example.com, proxy
```

### Payload {#host-payload}

The payload is a hostname, the target domain to match; it cannot contain whitespace, commas, or parentheses.

### When omitted {#host-omitted}

The payload is required; omitting it or leaving it empty makes the line impossible to convert into a valid rule, so it is ignored.

### `DOMAIN` matching {#host-matching}

Compared as Surge's `DOMAIN`: it matches only when the target domain is exactly equal to the payload; subdomains do not match.

### `extended-matching` {#host-extended-matching}

```text
host, www.example.com, proxy, extended-matching
```

With `extended-matching`, besides the current target domain, the domain condition also tries the dialing name, the sniffed name, and the `Host` header read when MITM routes requests one by one; see the option of the same name below for details.

## `host-suffix` {#host-suffix}

```text
host-suffix, example.com, reject
```

### Payload {#host-suffix-payload}

The payload is a domain suffix, usually written as the domain itself without a leading dot.

### When omitted {#host-suffix-omitted}

The payload is required; if missing or empty, the line is ignored.

### `DOMAIN-SUFFIX` matching {#host-suffix-matching}

By Surge's `DOMAIN-SUFFIX` rule: it matches when the target domain equals the payload itself or is a subdomain of the payload.

### Matching and not matching {#host-suffix-examples}

```text
example.com
ads.example.com
badexample.com
```

With `example.com` as the payload, `example.com` and `ads.example.com` match, and `badexample.com` does not match.

### `extended-matching` {#host-suffix-extended-matching}

With this option, the suffix condition also tries the dialing name, the sniffed name, and the `Host` header read when MITM routes requests.

## `host-keyword` {#host-keyword}

```text
host-keyword, ads, reject
```

### Payload {#host-keyword-payload}

The payload is a piece of text appearing in the domain; it need not sit on a label boundary.

### When omitted {#host-keyword-omitted}

The payload is required; if empty or containing a comma, the line is ignored.

### `DOMAIN-KEYWORD` matching {#host-keyword-matching}

Handled as Surge's `DOMAIN-KEYWORD`: it matches as long as the target domain contains this text; the matching position is not restricted by label boundaries.

### `extended-matching` {#host-keyword-extended-matching}

When this option is enabled, the keyword condition also checks the dialing name, the sniffed name, and the `Host` header when MITM routes requests one by one.

## `host-wildcard` {#host-wildcard}

```text
host-wildcard, *.example.com, proxy
```

### Payload {#host-wildcard-payload}

The payload is a hostname pattern with wildcards.

### `*` and `?` {#host-wildcard-chars}

In the pattern, `*` matches zero or more arbitrary characters, and `?` matches exactly one character.

### When omitted {#host-wildcard-omitted}

The payload is required; if missing, the line cannot be read and is ignored.

### `DOMAIN-WILDCARD` matching {#host-wildcard-matching}

Wildcard matching follows Surge's `DOMAIN-WILDCARD`; `*` can match across `.`.

### `extended-matching` {#host-wildcard-extended-matching}

When this option is enabled, besides the current domain, the wildcard condition also matches the dialing name, the sniffed name, and the `Host` header when MITM routes requests.

## `ip-cidr` {#ip-cidr}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
ip-cidr, 203.0.113.10, direct
```

### Payload {#ip-cidr-payload}

The payload is an IPv4 CIDR; a single IPv4 address alone is treated as `/32`.

### When `no-resolve` is omitted {#ip-cidr-omitted}

When `no-resolve` is not written, a domain target first triggers DNS resolution, and then the resolved IP is used to judge whether it falls in the network segment.

### `IP-CIDR` matching {#ip-cidr-matching}

Compares as Surge's `IP-CIDR` whether the target IP belongs to the payload network segment.

### `no-resolve` option {#ip-cidr-no-resolve}

When `no-resolve` is written, a domain target is not resolved for this line; only a target that is already an IP is compared against the network segment.

## `ip6-cidr` {#ip6-cidr}

```text
ip6-cidr, 2001:db8::/32, direct
ip6-cidr, 2001:db8::1, direct
```

### Payload {#ip6-cidr-payload}

The payload is an IPv6 CIDR; a single IPv6 address alone is treated as `/128`.

### When `no-resolve` is omitted {#ip6-cidr-omitted}

When `no-resolve` is not written, a domain target resolves an address first, and then the result is checked against whether it falls in the IPv6 network segment.

### `IP-CIDR6` matching {#ip6-cidr-matching}

Compares the target IPv6 address as Surge's `IP-CIDR6`.

### `no-resolve` option {#ip6-cidr-no-resolve}

When `no-resolve` is written, domain targets are not resolved; when the target is itself an IP, comparison proceeds as usual.

## `geoip` {#geoip}

```text
geoip, CN, direct
```

### Payload {#geoip-payload}

The payload is a country or region code, such as `CN`.

### When `no-resolve` is omitted {#geoip-omitted}

When `no-resolve` is not written, a domain target resolves an IP first, and then judgment is by the country of that IP.

### `GEOIP` matching {#geoip-matching}

Queries the country of the target IP as Surge's `GEOIP`; it matches when the result agrees with the payload.

### `no-resolve` option {#geoip-no-resolve}

When `no-resolve` is written, no resolution is triggered for a domain target; only a target that is itself an IP is judged by country.

## `ip-asn` {#ip-asn}

```text
ip-asn, 13335, proxy
```

### Payload {#ip-asn-payload}

The payload is an ASN number, written as plain digits.

### When `no-resolve` is omitted {#ip-asn-omitted}

When `no-resolve` is not written, a domain target is resolved to an IP first, and then judgment is by the ASN of that IP.

### `IP-ASN` matching {#ip-asn-matching}

Reads `ASN.mmdb` as Surge's `IP-ASN`, comparing whether the ASN of the target IP is the payload number.

### While `ASN.mmdb` is not loaded {#ip-asn-not-loaded}

When the database is not yet loaded, this line is treated as not matching.

### `no-resolve` option {#ip-asn-no-resolve}

When `no-resolve` is written, domain targets are not resolved; when the target is itself an IP, judgment is still by ASN.

## `user-agent` {#user-agent}

```text
user-agent, *HttpDNS*, reject
```

### Payload {#user-agent-payload}

The payload is a wildcard string used to match the `User-Agent` header; comparison is case-sensitive, and `*` and `?` work the same as in `host-wildcard`.

### `*` and `?` {#user-agent-chars}

`*` represents zero or more characters, and `?` represents one character; the entire `User-Agent` header string must match this wildcard pattern.

### When omitted {#user-agent-omitted}

The payload is required; if empty or invalid, the line is ignored.

### `USER-AGENT` matching {#user-agent-matching}

Reads the HTTP request's `User-Agent` header as Surge's `USER-AGENT` and performs a case-sensitive wildcard comparison; judgment is possible only after the request has been read.

### Place in the rule table {#user-agent-position}

Like other filter rules, it is placed before the profile's rules and judged in rule-table order; no result can be given before the HTTP request is read.

## `no-resolve` {#no-resolve}

```text
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

### Position {#no-resolve-position}

Written in the options part after the policy part, separated by commas like other options.

### When omitted {#no-resolve-omitted}

When this option is not written, the four rule types `ip-cidr`, `ip6-cidr`, `geoip`, and `ip-asn` trigger DNS resolution when encountering a domain target, and then judge by the resolved IP.

### A domain target {#no-resolve-domain}

When `no-resolve` is written, this line does not initiate resolution for a domain target; when the target is itself an IP address, comparison is still by IP.

### When an earlier rule resolved {#no-resolve-earlier}

If an earlier rule has already triggered resolution for this target, this line judges by the existing resolution result without querying again.

### Scope {#no-resolve-scope}

This option is meaningful only for the four IP-related rule types `ip-cidr`, `ip6-cidr`, `geoip`, and `ip-asn`; written on other types it does not change matching behavior.

## `extended-matching` {#extended-matching}

```text
host-suffix, example.com, proxy, extended-matching
```

### Position {#extended-matching-position}

Likewise written in the options part after the policy, separated by commas.

### When omitted {#extended-matching-omitted}

When omitted, the domain condition is judged only by the current target name: if a name has already been sniffed out, the sniffed name is used, and the dialing name or `Host` header is not tried.

### The four types {#extended-matching-types}

This option applies only to the four line types `host`, `host-suffix`, `host-keyword`, and `host-wildcard`; when enabled, the domain condition of these lines also checks the names listed in the next section.

### Names matched {#extended-matching-names}

The names actually tried include the current target domain (the sniffed name when a sniffing result exists), the original name used for dialing, and the `Host` header read when the MITM engine routes requests one by one; if any name satisfies the condition, the line matches. The SNI name is available only when sniffing is enabled.

## Policies {#policy}

Built-in policy names are compared case-insensitively: `direct` and the various `reject` variants correspond to Surge's policies of the same name, and lowercase `proxy` is specially mapped to `PROXY`. Other spellings are kept as written and handed to `module-policy` for mapping; when unmapped, they are handled as an outbound of the same name.

### `proxy` {#proxy}

```text
ip-cidr, 203.0.113.0/24, proxy
```

Uses the outbound named `PROXY`.

### `direct` {#direct}

```text
host-suffix, example.com, direct
```

Connects directly without going through a proxy.

### `reject` {#reject}

```text
host-suffix, ads.example.com, reject
```

Rejects the connection; when the MITM engine answers a request matching this policy, it returns an empty 404 response.

### `reject-drop` {#reject-drop}

```text
host-suffix, ads.example.com, reject-drop
```

Silently drops the connection without producing a response.

### `reject-no-drop` {#reject-no-drop}

```text
host-suffix, ads.example.com, reject-no-drop
```

Rejects as `REJECT` does, and keeps the built-in name `REJECT-NO-DROP` in the connection chain.

### `reject-tinygif` {#reject-tinygif}

```text
host-suffix, ads.example.com, reject-tinygif
```

When matched as a policy, the MITM engine returns status code 200 and a 1×1 GIF.

### `reject-dict` {#reject-dict}

```text
host-suffix, ads.example.com, reject-dict
```

When matched as a policy, the MITM engine returns status code 200 with body `{}` and content type `application/json`.

### `reject-array` {#reject-array}

```text
host-suffix, ads.example.com, reject-array
```

When matched as a policy, the MITM engine returns status code 200 with body `[]` and content type `application/json`.

### `reject-200` {#reject-200}

```text
host-suffix, ads.example.com, reject-200
```

When matched as a policy, the MITM engine returns status code 200 with an empty body.
