# Rules {#rule}

Rules in `[Rule]` are located before the configuration's own rules and match line by line from top to bottom; the first matching line determines the policy, and only when nothing matches are they handed over to the configuration's original rules to continue matching. `FINAL`, `MATCH` and device-specific rules are not accepted, so module rules cannot use them as a default policy.

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy
DOMAIN-KEYWORD,ads,REJECT
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
RULE-SET,https://example.com/list.txt,Proxy
```

In general, a line is written as three parts, `type,payload,policy`; an empty policy falls back to `DIRECT`. When the payload itself contains commas, enclose the payload in double quotes. Type and option names are case-insensitive; the policy may be a proxy, a policy group, `DIRECT` or a REJECT-family form. More options follow the policy; inline comments may use `#`, `;` or `//`.

## Common types {#types}

| Type | Matches |
| --- | --- |
| `DOMAIN` | Hostname exactly equal |
| `DOMAIN-SUFFIX` | The hostname itself and all its subdomains |
| `DOMAIN-KEYWORD` | Whether the hostname contains the given keyword |
| `DOMAIN-WILDCARD` | Hostname matches a wildcard pattern |
| `DOMAIN-REGEX` | Matches the domain with a regular expression |
| `IP-CIDR` / `IP-CIDR6` | Matches IPv4 / IPv6 network ranges |
| `GEOIP` | Country or region to which the target address belongs |
| `IP-ASN` | ASN to which the target address belongs |
| `GEOSITE` | The specified geosite category set |
| `USER-AGENT` | User-Agent of the HTTP request |
| `URL-REGEX` | Matches the request URL with a regular expression |
| `DEST-PORT` / `SRC-PORT` | Destination port / source port |
| `SRC-IP` | Client source address |
| `IN-PORT` | Port used when the request enters Surge |
| `PROTOCOL` | Protocol used by the connection |
| `NETWORK` | Network type to which the connection belongs |
| `PROCESS-NAME` / `PROCESS-PATH` | Name / path of the process that initiated the connection |
| `SCRIPT` | Result returned by the `rule` script |
| `RULE-SET` | References a rule set |
| `AND` / `OR` / `NOT` | Logically combines multiple conditions |

## Common options {#options}

- `no-resolve`: no DNS resolution is performed when matching IP, GeoIP, ASN or rule-set entries.
- `extended-matching`: makes `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD` and `DOMAIN-WILDCARD` additionally check the name used when dialing, the sniffed name and the Host header of MITM requests; when no sniffing has occurred, SNI does not participate in the decision. This option does not apply to `RULE-SET`, `URL-REGEX` or `DOMAIN-SET`.
- `requires-resolve`: completes address resolution before executing a `SCRIPT` rule.
- `update-interval=<seconds>`: sets the update interval for URL rule sets or domain sets. The key name is case-sensitive; when the key is omitted, the host default is used, while writing 0 or a negative number disables automatic updates.
- `pre-matching`: accepted during parsing; currently produces no actual effect.

```text
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
RULE-SET,https://example.com/list.txt,REJECT,update-interval=43200
```

When the target of an IP-type rule is a domain name, matching may incidentally trigger a DNS query; when `no-resolve` is added, that resolution is not triggered.
