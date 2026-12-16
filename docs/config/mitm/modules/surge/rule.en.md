# <span class="concord-new-title">Rules</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#rule}

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

Lines come before the configuration's own rules, modules in module order and lines in line order, omitting this section leaving the configuration's own rules unchanged; comments start with `//`, `#` or `;`, a double-quoted payload may contain commas, types and options are case-insensitive, an omitted policy means `DIRECT` (an option may follow the payload directly), and a line starting with a URL is likewise a rule-set rule.

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT // comment
URL-REGEX,"^https://ads\.example\.com/a,b",REJECT
domain-suffix,example.com,Proxy,EXTENDED-MATCHING
IP-CIDR,10.0.0.0/8,no-resolve
https://cdn.test/rules.list,REJECT
```

A port payload may be a single port, a range (`80-90`), several values (`80/443`) or a comparison (`>=8000`, `>8000`, `<=8000`, `<8000`, with `=>` and `=<` meaning `>=` and `<=`); built-in policy names are case-insensitive, other names match `module-policy` and configuration outbounds literally, and the final outbound is the configuration outbound mapped in `module-policy`, or the outbound of the same name when there is no mapping.

## <span class="concord-new-title">DIRECT</span> {#direct}

```text
DOMAIN-SUFFIX,example.com,DIRECT
```

Direct connection.

## <span class="concord-new-title">REJECT</span> {#reject}

```text
DOMAIN-SUFFIX,example.com,REJECT
```

Reject.

## <span class="concord-new-title">REJECT-NO-DROP</span> {#reject-no-drop}

```text
DOMAIN-SUFFIX,example.com,REJECT-NO-DROP
```

Reject.

## <span class="concord-new-title">REJECT-DROP</span> {#reject-drop}

```text
DOMAIN-SUFFIX,example.com,REJECT-DROP
```

Reject, silently dropping.

## <span class="concord-new-title">REJECT-TINYGIF</span> {#reject-tinygif}

```text
DOMAIN-SUFFIX,example.com,REJECT-TINYGIF
```

Reject; an MITM HTTP request is answered with a tiny GIF.

## <span class="concord-new-title">REJECT-IMG</span> {#reject-img}

```text
DOMAIN-SUFFIX,example.com,REJECT-IMG
```

Reject; an MITM HTTP request is answered with a tiny GIF.

## <span class="concord-new-title">REJECT-DICT</span> {#reject-dict}

```text
DOMAIN-SUFFIX,example.com,REJECT-DICT
```

Reject; an MITM HTTP request is answered with `{}`.

## <span class="concord-new-title">REJECT-ARRAY</span> {#reject-array}

```text
DOMAIN-SUFFIX,example.com,REJECT-ARRAY
```

Reject; an MITM HTTP request is answered with `[]`.

## <span class="concord-new-title">REJECT-200</span> {#reject-200}

```text
DOMAIN-SUFFIX,example.com,REJECT-200
```

Reject; an MITM HTTP request is answered with an empty 200 response.

## <span class="concord-new-title">REJECT-VIDEO</span> {#reject-video}

```text
DOMAIN-SUFFIX,example.com,REJECT-VIDEO
```

Reject; an MITM HTTP request is answered with an empty 200 response.

## <span class="concord-new-title">DOMAIN</span> {#domain}

```text
DOMAIN,api.example.com,Proxy
```

The payload is a full domain, matching that domain itself.

## <span class="concord-new-title">DOMAIN-SUFFIX</span> {#domain-suffix}

```text
DOMAIN-SUFFIX,example.com,Proxy
```

The payload is a domain suffix, matching that domain and its subdomains.

## <span class="concord-new-title">DOMAIN-KEYWORD</span> {#domain-keyword}

```text
DOMAIN-KEYWORD,example,Proxy
```

The payload is a keyword, matching when the domain contains that substring.

## <span class="concord-new-title">DOMAIN-WILDCARD</span> {#domain-wildcard}

```text
DOMAIN-WILDCARD,*.example.com,Proxy
```

The payload is a wildcard pattern with `*`, matching domains by the pattern.

## <span class="concord-new-title">DOMAIN-REGEX</span> {#domain-regex}

```text
DOMAIN-REGEX,^api\d+\.example\.com$,Proxy
```

The payload is a regular expression, matching when the domain matches it.

## <span class="concord-new-title">IP-CIDR</span> {#ip-cidr}

```text
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
```

The payload is a destination address or CIDR (prefix length optional, a single address counting as a host route), and `no-resolve` applies to this type.

## <span class="concord-new-title">IP-CIDR6</span> {#ip-cidr6}

```text
IP-CIDR6,fd7a::/16,DIRECT,no-resolve
```

The payload is a destination IPv6 address or CIDR (prefix length optional, a single address counting as a host route), and `no-resolve` applies to this type.

## <span class="concord-new-title">SRC-IP</span> {#src-ip}

```text
SRC-IP,192.168.1.10,DIRECT
```

The payload is a source address or CIDR (prefix length optional, a single address counting as a host route), and the final rule's type is `SRC-IP-CIDR`.

## <span class="concord-new-title">SRC-IP-CIDR</span> {#src-ip-cidr}

```text
SRC-IP-CIDR,192.168.1.0/24,DIRECT
```

The payload is a source address or CIDR (prefix length optional, a single address counting as a host route), and the final rule's type is `SRC-IP-CIDR`, the same as `SRC-IP`.

## <span class="concord-new-title">DEST-PORT</span> {#dest-port}

```text
DEST-PORT,>=8000,Proxy
```

The payload is a destination port, and the final rule's type is `DST-PORT`.

## <span class="concord-new-title">DST-PORT</span> {#dst-port}

```text
DST-PORT,443,Proxy
```

The payload is a destination port, and the final rule's type is `DST-PORT`, the same as `DEST-PORT`.

## <span class="concord-new-title">SRC-PORT</span> {#src-port}

```text
SRC-PORT,1024-65535,DIRECT
```

The payload is a source port.

## <span class="concord-new-title">IN-PORT</span> {#in-port}

```text
IN-PORT,7890,DIRECT
```

The payload is an inbound port.

## <span class="concord-new-title">PROCESS-NAME</span> {#process-name}

```text
PROCESS-NAME,example-app,DIRECT
```

The payload is a process name, matching by process name.

## <span class="concord-new-title">PROCESS-PATH</span> {#process-path}

```text
PROCESS-PATH,/usr/bin/example-app,DIRECT
```

The payload is a process path, matching by process path.

## <span class="concord-new-title">GEOIP</span> {#geoip}

```text
GEOIP,CN,DIRECT,no-resolve
```

The payload is a country code, matching by the GeoIP result for the destination address, and `no-resolve` applies to this type.

## <span class="concord-new-title">IP-ASN</span> {#ip-asn}

```text
IP-ASN,13335,DIRECT,no-resolve
```

The payload is an ASN number, matching by the ASN of the destination address, and `no-resolve` applies to this type.

## <span class="concord-new-title">GEOSITE</span> {#geosite}

```text
GEOSITE,cn,DIRECT
```

The payload is a geosite name, matching domains by that geosite set.

## <span class="concord-new-title">NETWORK</span> {#network}

```text
NETWORK,UDP,DIRECT
NETWORK,TCP,DIRECT
```

The payload is `TCP` or `UDP`, matching by the connection's network type.

## <span class="concord-new-title">PROTOCOL</span> {#protocol}

```text
PROTOCOL,UDP,DIRECT
PROTOCOL,TCP,DIRECT
AND,((PROTOCOL,QUIC),(DEST-PORT,443)),Proxy
```

The payload is `TCP` or `UDP`, matching by the connection's network type, the final rule's type is `NETWORK`, and inside a logical rule `PROTOCOL,QUIC` matches the same traffic as `PROTOCOL,UDP`.

## <span class="concord-new-title">URL-REGEX</span> {#url-regex}

```text
URL-REGEX,^https://ads\.example\.com/,REJECT
```

The payload is a URL regular expression, matching by the request URL, and may contain commas.

## <span class="concord-new-title">USER-AGENT</span> {#user-agent}

```text
USER-AGENT,ExampleApp*,REJECT
```

The payload is a User-Agent pattern, matching by the request User-Agent, and may contain commas.

## <span class="concord-new-title">SCRIPT</span> {#script}

```text
SCRIPT,pick,Proxy,requires-resolve
```

The payload is the name of a `rule` script, which answers whether the rule matches (see [Scripts](script.md#rule)), and `requires-resolve` applies to this type.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```text
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,LAN,DIRECT
RULE-SET,SYSTEM,DIRECT
RULE-SET,Mine,REJECT
RULE-SET,rules.list,REJECT
```

The payload is a rule-set source (a URL is a remote rule set, `LAN` and `SYSTEM` are built-in sets, `Mine` is the inline set declared by `[Ruleset Mine]`, a relative path is a file given by `attachments`), and this line matches when a rule in the set matches; `no-resolve` and, for URL sources, `update-interval=<seconds>` apply to this type, and the final rule is a configuration rule provider plus one `RULE-SET` rule.

## <span class="concord-new-title">DOMAIN-SET</span> {#domain-set}

```text
DOMAIN-SET,https://cdn.test/domains.list,REJECT
```

The payload is a domain-set source written as in `RULE-SET`, the file holding one domain per line; `no-resolve` and, for URL sources, `update-interval=<seconds>` apply to this type, and the final rule is a domain-behavior configuration rule provider plus one `RULE-SET` rule.

## <span class="concord-new-title">AND</span> {#and}

```text
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
```

The payload is a group of sub-rules, this line matching when all sub-rules match, sub-rule types being those of this page and carrying no policy.

## <span class="concord-new-title">OR</span> {#or}

```text
OR,((DOMAIN-SUFFIX,example.com),(DOMAIN-SUFFIX,example.net)),Proxy
```

The payload is a group of sub-rules, this line matching when any sub-rule matches, sub-rule types being those of this page and carrying no policy.

## <span class="concord-new-title">NOT</span> {#not}

```text
NOT,((DOMAIN-SUFFIX,example.com)),Proxy
```

The payload is one sub-rule, this line matching when that sub-rule does not match, sub-rule types being those of this page and carrying no policy.

## <span class="concord-new-title">no-resolve</span> {#no-resolve}

```text
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
GEOIP,CN,DIRECT,no-resolve
```

Applies to `IP-CIDR`, `IP-CIDR6`, `GEOIP`, `IP-ASN` and rule-set rules; with this option matching the line does not trigger DNS resolution, and without it resolution may be triggered.

## <span class="concord-new-title">extended-matching</span> {#extended-matching}

```text
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

With this option the domain matches against both the SNI and the Host header, and without it by the usual domain matching.

## <span class="concord-new-title">requires-resolve</span> {#requires-resolve}

```text
SCRIPT,pick,Proxy,requires-resolve
```

Applies to [`SCRIPT`](#script) rules; with this option the script can read the resolved address, and without it cannot.

## <span class="concord-new-title">update-interval</span> {#update-interval}

```text
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=-1
```

Applies to URL-sourced [`RULE-SET`](#rule-set) and [`DOMAIN-SET`](#domain-set), the value being the update interval in seconds, a negative value meaning no updates, and omission meaning the host default.
