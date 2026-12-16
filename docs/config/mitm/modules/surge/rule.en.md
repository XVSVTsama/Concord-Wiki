# <span class="concord-new-title">Rules, rule sets and IP Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#rule}

Each line is `type,payload,policy[,options…]`.

Lines go before the configuration's own rules, in module order and then line order.

Omitting this section leaves the configuration's own rules unchanged.

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

### <span class="concord-new-title">Comments</span>

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT // comment
DOMAIN-SUFFIX,ads.example.com,REJECT # comment
DOMAIN-SUFFIX,ads.example.com,REJECT ; comment
```

A `//`, `#`, or `;` after a space at the end of a line starts a comment.

### <span class="concord-new-title">Payload in double quotes</span>

```text
[Rule]
URL-REGEX,"^https://ads\.example\.com/a,b",REJECT
```

A payload in double quotes may contain commas.

### <span class="concord-new-title">Case of types and options</span>

```text
[Rule]
domain-suffix,example.com,Proxy,EXTENDED-MATCHING
```

Types and options are case-insensitive.

### <span class="concord-new-title">Port payloads</span>

```text
[Rule]
DEST-PORT,443,Proxy
DEST-PORT,80-90,Proxy
DEST-PORT,80/443,Proxy
DEST-PORT,>=8000,Proxy
DEST-PORT,>8000,Proxy
DEST-PORT,<=8000,Proxy
DEST-PORT,<8000,Proxy
DEST-PORT,=>8000,Proxy
DEST-PORT,=<8000,Proxy
```

Port payloads have the forms above.

`=>` and `=<` are synonyms of `>=` and `<=`.

### <span class="concord-new-title">Position of policy and options</span>

```text
[Rule]
DOMAIN-SUFFIX,example.com
IP-CIDR,10.0.0.0/8,no-resolve
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

The policy follows the payload; omitted, it is `DIRECT`.

With the policy omitted, options may follow the payload directly.

Options follow the policy.

### <span class="concord-new-title">Policy name matching</span>

```text
[Rule]
DOMAIN-SUFFIX,example.com,direct
DOMAIN-SUFFIX,example.net,Proxy
```

Built-in policy names are case-insensitive.

Other names match `module-policy` and configuration outbounds as written.

The final outbound is the configuration outbound mapped in `module-policy`, or the outbound of the same name when there is no mapping.

### <span class="concord-new-title">URL at the start of a line</span>

```text
[Rule]
https://cdn.test/rules.list,REJECT
```

A line starting with a URL is likewise a rule-set rule, with the policy after the URL.

## <span class="concord-new-title">DIRECT</span> {#direct}

```text
[Rule]
DOMAIN-SUFFIX,example.com,DIRECT
```

Direct.

## <span class="concord-new-title">REJECT</span> {#reject}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT
```

Reject.

## <span class="concord-new-title">REJECT-NO-DROP</span> {#reject-no-drop}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-NO-DROP
```

Reject.

## <span class="concord-new-title">REJECT-DROP</span> {#reject-drop}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-DROP
```

Reject, silently dropped.

## <span class="concord-new-title">REJECT-TINYGIF</span> {#reject-tinygif}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-TINYGIF
```

Reject; MITM HTTP requests are answered with a tiny GIF.

## <span class="concord-new-title">REJECT-IMG</span> {#reject-img}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-IMG
```

Reject; MITM HTTP requests are answered with a tiny GIF.

## <span class="concord-new-title">REJECT-DICT</span> {#reject-dict}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-DICT
```

Reject; MITM HTTP requests are answered with `{}`.

## <span class="concord-new-title">REJECT-ARRAY</span> {#reject-array}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-ARRAY
```

Reject; MITM HTTP requests are answered with `[]`.

## <span class="concord-new-title">REJECT-200</span> {#reject-200}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-200
```

Reject; MITM HTTP requests are answered with an empty 200 response.

## <span class="concord-new-title">REJECT-VIDEO</span> {#reject-video}

```text
[Rule]
DOMAIN-SUFFIX,example.com,REJECT-VIDEO
```

Reject; MITM HTTP requests are answered with an empty 200 response.

## <span class="concord-new-title">DOMAIN</span> {#domain}

```text
[Rule]
DOMAIN,api.example.com,Proxy
```

The payload is a full domain name; it matches that domain itself.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">DOMAIN-SUFFIX</span> {#domain-suffix}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy
```

The payload is a domain suffix; it matches that domain and its subdomains.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">DOMAIN-KEYWORD</span> {#domain-keyword}

```text
[Rule]
DOMAIN-KEYWORD,example,Proxy
```

The payload is a keyword; it matches when the domain contains that substring.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">DOMAIN-WILDCARD</span> {#domain-wildcard}

```text
[Rule]
DOMAIN-WILDCARD,*.example.com,Proxy
```

The payload is a wildcard pattern with `*`; domains match by that pattern.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">DOMAIN-REGEX</span> {#domain-regex}

```text
[Rule]
DOMAIN-REGEX,^api\d+\.example\.com$,Proxy
```

The payload is a regular expression matched against the domain.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">IP-CIDR</span> {#ip-cidr}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
```

The payload is a destination address or CIDR; the prefix length may be omitted, and a single address counts as a host route.

`no-resolve` applies to this type.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">IP-CIDR6</span> {#ip-cidr6}

```text
[Rule]
IP-CIDR6,fd7a::/16,DIRECT,no-resolve
```

The payload is a destination IPv6 address or CIDR; the prefix length may be omitted, and a single address counts as a host route.

`no-resolve` applies to this type.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">SRC-IP</span> {#src-ip}

```text
[Rule]
SRC-IP,192.168.1.10,DIRECT
```

The payload is a source address or CIDR; the prefix length may be omitted, and a single address counts as a host route.

The final rule's type is `SRC-IP-CIDR`.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">SRC-IP-CIDR</span> {#src-ip-cidr}

```text
[Rule]
SRC-IP-CIDR,192.168.1.0/24,DIRECT
```

The payload is a source address or CIDR; the prefix length may be omitted, and a single address counts as a host route.

The final rule's type is `SRC-IP-CIDR`, as with `SRC-IP`.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">DEST-PORT</span> {#dest-port}

```text
[Rule]
DEST-PORT,>=8000,Proxy
```

The payload is a destination port, as a single value, range, multiple values, or a comparison; see the head of this page.

The final rule's type is `DST-PORT`.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">DST-PORT</span> {#dst-port}

```text
[Rule]
DST-PORT,443,Proxy
```

The payload is a destination port, as a single value, range, multiple values, or a comparison; see the head of this page.

The final rule's type is `DST-PORT`, as with `DEST-PORT`.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">SRC-PORT</span> {#src-port}

```text
[Rule]
SRC-PORT,1024-65535,DIRECT
```

The payload is a source port, as a single value, range, multiple values, or a comparison; see the head of this page.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">IN-PORT</span> {#in-port}

```text
[Rule]
IN-PORT,7890,DIRECT
```

The payload is an inbound port, as a single value, range, multiple values, or a comparison; see the head of this page.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">PROCESS-NAME</span> {#process-name}

```text
[Rule]
PROCESS-NAME,example-app,DIRECT
```

The payload is a process name; matching is by process name.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">PROCESS-PATH</span> {#process-path}

```text
[Rule]
PROCESS-PATH,/usr/bin/example-app,DIRECT
```

The payload is a process path; matching is by process path.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">GEOIP</span> {#geoip}

```text
[Rule]
GEOIP,CN,DIRECT,no-resolve
```

The payload is a country code; matching is by the GeoIP result for the destination address.

`no-resolve` applies to this type.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">IP-ASN</span> {#ip-asn}

```text
[Rule]
IP-ASN,13335,DIRECT,no-resolve
```

The payload is an ASN number; matching is by the ASN the destination address belongs to.

`no-resolve` applies to this type.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">GEOSITE</span> {#geosite}

```text
[Rule]
GEOSITE,cn,DIRECT
```

The payload is a geosite name; domains match by that geosite set.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">NETWORK</span> {#network}

```text
[Rule]
NETWORK,UDP,DIRECT
NETWORK,TCP,DIRECT
```

The payload is `TCP` or `UDP`; matching is by the connection's network type.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">PROTOCOL</span> {#protocol}

```text
[Rule]
PROTOCOL,UDP,DIRECT
PROTOCOL,TCP,DIRECT
AND,((PROTOCOL,QUIC),(DEST-PORT,443)),Proxy
```

The payload is `TCP` or `UDP`; matching is by the connection's network type.

The final rule's type is `NETWORK`.

Inside a logical rule, `PROTOCOL,QUIC` matches the same traffic as `PROTOCOL,UDP`.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">URL-REGEX</span> {#url-regex}

```text
[Rule]
URL-REGEX,^https://ads\.example\.com/,REJECT
```

The payload is a URL regular expression matched against the request URL; the payload may contain commas.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">USER-AGENT</span> {#user-agent}

```text
[Rule]
USER-AGENT,ExampleApp*,REJECT
```

The payload is a User-Agent pattern matched against the request's User-Agent; the payload may contain commas.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">SCRIPT</span> {#script}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

The payload is the name of a `rule` script, which answers whether the rule matches; see [Scripts](script.md#rule).

`requires-resolve` applies to this type.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
```

### <span class="concord-new-title">Payload forms</span>

- A URL: a remote rule set
- `LAN`, `SYSTEM`: built-in sets
- `Mine`: the inline set declared by `[Ruleset Mine]`
- A relative path: a file given in `attachments`

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT
RULE-SET,LAN,DIRECT
RULE-SET,SYSTEM,DIRECT
RULE-SET,Mine,REJECT
RULE-SET,rules.list,REJECT
```

The payload names a rule-set source; this line matches when a rule in the set matches.

`no-resolve` and, for URL sources, `update-interval=<seconds>` apply to this type.

The final form is a configuration rule provider plus one `RULE-SET` rule.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">DOMAIN-SET</span> {#domain-set}

```text
[Rule]
DOMAIN-SET,https://cdn.test/domains.list,REJECT
```

The payload names a domain-set source, in the same forms as `RULE-SET`; a file holds one domain per line.

`no-resolve` and, for URL sources, `update-interval=<seconds>` apply to this type.

The final form is a configuration rule provider with domain behavior plus one `RULE-SET` rule.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">AND</span> {#and}

```text
[Rule]
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
```

The payload is a parenthesized group of sub-rules, `((type,payload),(type,payload))`; this line matches when all sub-rules match.

Sub-rule types are the types on this page; sub-rules carry no policy.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">OR</span> {#or}

```text
[Rule]
OR,((DOMAIN-SUFFIX,example.com),(DOMAIN-SUFFIX,example.net)),Proxy
```

The payload is a parenthesized group of sub-rules, `((type,payload),(type,payload))`; this line matches when any sub-rule matches.

Sub-rule types are the types on this page; sub-rules carry no policy.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">NOT</span> {#not}

```text
[Rule]
NOT,((DOMAIN-SUFFIX,example.com)),Proxy
```

The payload is one parenthesized sub-rule, `((type,payload))`; this line matches when that sub-rule does not match.

Sub-rule types are the types on this page; sub-rules carry no policy.

The line goes before the configuration's own rules, in module order and then line order.

With the policy omitted it is `DIRECT`, and options may follow the payload directly.

## <span class="concord-new-title">no-resolve</span> {#no-resolve}

```text
[Rule]
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
GEOIP,CN,DIRECT,no-resolve
```

An option after the policy; with the policy omitted it may follow the payload directly.

### <span class="concord-new-title">Applicable types</span>

- `IP-CIDR`
- `IP-CIDR6`
- `GEOIP`
- `IP-ASN`
- Rule-set rules

### <span class="concord-new-title">With this option</span>

With this option, matching this line does not trigger DNS resolution.

### <span class="concord-new-title">Omitted</span>

Omitted, matching may trigger resolution.

## <span class="concord-new-title">extended-matching</span> {#extended-matching}

```text
[Rule]
DOMAIN-SUFFIX,example.com,Proxy,extended-matching
```

An option after the policy; with the policy omitted it may follow the payload directly.

### <span class="concord-new-title">With this option</span>

With this option, the domain matches both the SNI and the Host header.

### <span class="concord-new-title">Omitted</span>

Omitted, the domain is matched in the usual way.

## <span class="concord-new-title">requires-resolve</span> {#requires-resolve}

```text
[Rule]
SCRIPT,pick,Proxy,requires-resolve
```

An option after the policy; with the policy omitted it may follow the payload directly.

### <span class="concord-new-title">Applicable types</span>

It applies to [`SCRIPT`](#script) rules.

### <span class="concord-new-title">With this option</span>

With this option, the script can read the resolved address.

### <span class="concord-new-title">Omitted</span>

Omitted, the script does not get that resolved address.

## <span class="concord-new-title">update-interval</span> {#update-interval}

```text
[Rule]
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=86400
RULE-SET,https://cdn.test/rules.list,REJECT,update-interval=-1
```

An option of the form `update-interval=<seconds>`, after the policy.

### <span class="concord-new-title">Applicable types</span>

It applies to URL-sourced [`RULE-SET`](#rule-set) and [`DOMAIN-SET`](#domain-set).

### <span class="concord-new-title">Value</span>

The value is the update interval in seconds.

A negative value means no updates.

Omitted, the interval is the host default.

## <span class="concord-new-title">`[Ruleset Mine]`</span> {#ruleset}

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

Each line in the section is a rule without a policy, of the types in `[Rule]`; a line may end with `no-resolve`.

### <span class="concord-new-title">Reference form</span>

```text
[Rule]
RULE-SET,Mine,REJECT
```

The reference form is `RULE-SET,<name>,<policy>`.

The policy decides the outbound when a rule in the set matches.

`no-resolve` on lines in the set still applies.

### <span class="concord-new-title">Sections of the same name</span>

When sections of the same name appear in several modules, the final set is one set holding every module's lines.

### <span class="concord-new-title">Omitted</span>

Omitting this section means no inline set.

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

Each line is `address[/prefix] = action`; the prefix length may be omitted, and a single address counts as a host route.

### <span class="concord-new-title">Position</span>

The lines go before the configuration's own rules, together with the `[Rule]` lines as module rules.

### <span class="concord-new-title">Case of actions</span>

Actions are case-insensitive.

### <span class="concord-new-title">Omitted</span>

Omitting this section means no such rules.

## <span class="concord-new-title">reject</span> {#ip-rewrite-reject}

```text
[IP Rewrite]
10.0.0.0/8 = reject
10.1.0.0/8 = REJECT
```

Reject, corresponding to the `REJECT` policy.

## <span class="concord-new-title">drop</span> {#ip-rewrite-drop}

```text
[IP Rewrite]
192.168.1.10 = drop
```

Silently dropped, corresponding to the `REJECT-DROP` policy.
