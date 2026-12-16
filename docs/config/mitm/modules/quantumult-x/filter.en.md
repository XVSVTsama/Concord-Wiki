# <span class="concord-new-title">Filter rules</span> <span class="concord-new-badge">✦ New in Concord</span> {#filter}

A filter rule decides which policy a connection takes, by domain,
IP, and similar conditions. One per line:

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

The full form is `<type>,<payload>,<policy>[,options…]`.
Types are case-insensitive; the policy is required.

| Type | Matches as Surge | Payload |
|---|---|---|
| `host` | `DOMAIN` | Domain |
| `host-suffix` | `DOMAIN-SUFFIX` | Domain suffix |
| `host-keyword` | `DOMAIN-KEYWORD` | Domain keyword |
| `host-wildcard` | `DOMAIN-WILDCARD` | Domain with `*` |
| `ip-cidr` | `IP-CIDR` | IPv4 CIDR |
| `ip6-cidr` | `IP-CIDR6` | IPv6 CIDR |
| `geoip` | `GEOIP` | Country code |
| `ip-asn` | `IP-ASN` | ASN |
| `user-agent` | `USER-AGENT` | User-Agent match string |

- Module rules go before the profile's rules.
- The policy `proxy` has the same effect as `PROXY`; other
  policies and options are as in Surge's `[Rule]` (such as
  `reject`, `direct`, and names mapped through
  `module-policy`).
