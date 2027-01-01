---
description: "Concord routing rules: rules, matching order, all rule types and modifiers, and built-in policies."
---

# Routing rules

All rules are placed in the `rules` list; the basic structure of each line is `type,condition,target[,additional-parameters]`.

The target can be a node name, a proxy group name, or a [built-in policy](#内置策略) name; rule types are case-insensitive. `MATCH` requires no condition and is written `MATCH,target`.

```{.yaml linenums="1"}
rules:
- DOMAIN,ad.com,REJECT
- DOMAIN-SUFFIX,google.com,auto
- DOMAIN-KEYWORD,google,auto
- DOMAIN-WILDCARD,*.google.com,auto
- DOMAIN-REGEX,^abc.*com,PROXY
- GEOSITE,youtube,PROXY

- IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
- IP-CIDR6,2620:0:2d0:200::7/32,auto
- IP-SUFFIX,8.8.8.8/24,PROXY
- IP-ASN,13335,DIRECT
- GEOIP,CN,DIRECT

- SRC-GEOIP,cn,DIRECT
- SRC-IP-ASN,9808,DIRECT
- SRC-IP-CIDR,192.168.1.201/32,DIRECT
- SRC-IP-SUFFIX,192.168.1.201/8,DIRECT

- DST-PORT,80,DIRECT
- SRC-PORT,7777,DIRECT

- IN-PORT,7890,PROXY
- IN-TYPE,SOCKS/HTTP,PROXY
- IN-USER,user1,PROXY
- IN-NAME,ss,PROXY
- REMATCH-NAME,rematch1,PROXY

- PROCESS-PATH,/usr/bin/wget,PROXY
- PROCESS-PATH,C:\Program Files\Google\Chrome\Application\chrome.exe,PROXY
- PROCESS-PATH-WILDCARD,/usr/*/wget,PROXY
- PROCESS-PATH-REGEX,.*bin/wget,PROXY
- PROCESS-PATH-REGEX,(?i).*Application\\chrome.*,PROXY

- PROCESS-NAME,curl,PROXY
- PROCESS-NAME,chrome.exe,PROXY
- PROCESS-NAME,com.termux,PROXY
- PROCESS-NAME-WILDCARD,*telegram*,PROXY
- PROCESS-NAME-REGEX,curl$,PROXY
- PROCESS-NAME-REGEX,(?i)Telegram,PROXY
- PROCESS-NAME-REGEX,.*telegram.*,PROXY
- UID,1001,DIRECT

- NETWORK,udp,DIRECT
- DSCP,4,DIRECT

- URL-REGEX,"^https://example\.com/ads/",REJECT-TINYGIF
- USER-AGENT,*HttpDNS*,REJECT
- SCRIPT,ad-check,REJECT

- RULE-SET,providername,proxy
- AND,((DOMAIN,baidu.com),(NETWORK,UDP)),DIRECT
- OR,((NETWORK,UDP),(DOMAIN,baidu.com)),REJECT
- NOT,((DOMAIN,baidu.com)),PROXY
- SUB-RULE,(NETWORK,tcp),sub-rule

- MATCH,auto
```

### DOMAIN

Matches when the domain in the rule is exactly the same as the requested domain.

### DOMAIN-SUFFIX

Matches by domain suffix; the scope includes the suffix domain itself and its subdomains.

For example, the condition `google.com` matches `www.google.com`, `mail.google.com`, and `google.com`, but not `content-google.com`.

### DOMAIN-KEYWORD

Checks whether the domain contains the given keyword.

### DOMAIN-WILDCARD

Matches using a wildcard pattern, supporting `*` (zero or more characters) and `?` (exactly one character).

Here `*` can cross `.`, unlike the wildcard rules for `domain` entries in rule collections that are limited to one label.

### DOMAIN-REGEX

Matches domains with a regular expression, case-insensitive by default. Commas can appear inside the regular expression; when parsing, the field after the last comma is taken as the target.

The expression matches with Rust `regex` semantics; `.NET`-only syntax (such as the `(?n)` option or a `\cA` control-character escape) is not supported, and such a pattern fails profile loading.

### GEOSITE

Queries the domains contained in a category of the GeoSite data, for example `GEOSITE,youtube,PROXY`.

Prefixing the category with `!` means negation, for example `GEOSITE,!cn,PROXY`. After the category, `@attribute` can be used to match only records carrying a specific attribute, for example `GEOSITE,google@ads,PROXY`; when multiple `@attribute` are written consecutively, the entry must have all of these attributes at the same time.

### IP-CIDR

Matches whether the target IP falls within the given network range; both IPv4 and IPv6 ranges are supported.

### IP-CIDR6

`IP-CIDR6` behaves the same as `IP-CIDR` and likewise accepts IPv4 and IPv6 ranges; it is only an alias of `IP-CIDR`.

### IP-SUFFIX

Matches the target IP by the specified number of trailing bits of the address, written as the address plus `/bits`; both IPv4 and IPv6 are supported.

### IP-ASN

Matches the target IP by ASN, with data from `ASN.mmdb`; when that file has not yet been loaded, this rule does not match, and even placing it inside `NOT` does not turn it into a match.

### GEOIP

Matches the target IP by country code, with data from mmdb. Prefixing the code with `!` reverses the result, such as `GEOIP,!CN,PROXY`; `LAN` is used to match LAN addresses.

### SRC-GEOIP

Matches the source IP by country code; `!` negation and `LAN` are likewise supported.

### SRC-IP-ASN

Matches the source IP by ASN and likewise depends on `ASN.mmdb`; when the file has not finished loading, it does not match.

### SRC-IP-CIDR

Matches whether the source IP is within the given network range.

### SRC-IP-SUFFIX

Matches the source IP address by the number of trailing bits.

### DST-PORT

Matches the target port that the request is going to access. It can be written as a single port, a `start-end` range, or multiple ports or ranges joined with `/`, for example `80/443` and `1000-2000`.

### SRC-PORT

Matches the client port that initiates the request.

### IN-PORT

Matches the [inbound port](../inbound/listeners/index.md#port) listened on when the request enters.

### IN-TYPE

Matches which [inbound type](../inbound/listeners/index.md#type) the request comes from. Multiple types can be separated with `/`.

Allowed values: `HTTP`, `HTTPS`, `SOCKS`, `SOCKS4`, `SOCKS5`, `SHADOWSOCKS`, `SNELL`, `VMESS`, `VLESS`, `REDIR`, `TPROXY`, `TROJAN`, `TUNNEL`, `TUN`, `TUIC`, `HYSTERIA2`, `ANYTLS`, `MIERU`, `SUDOKU`, `TRUSTTUNNEL`, `SHADOWQUIC`, `INNER`. `SOCKS` matches both `SOCKS4` and `SOCKS5`.

### IN-USER

Matches the username used for authentication of the [inbound](../inbound/listeners/index.md); multiple names can be separated with `/`.

### IN-NAME

Matches the [inbound name](../inbound/listeners/index.md#name); multiple names can be separated with `/`.

### REMATCH-NAME

Matches the name written by the [`rematch`](../proxies/rematch.md) outbound; case-sensitive, and multiple values can be separated with `/`.

### PROCESS-PATH

Compares by complete process path, case-insensitively.

### PROCESS-PATH-WILDCARD

Compares by wildcard pattern of the process path, case-insensitively: `*` matches zero or more characters and `?` matches one character.

### PROCESS-PATH-REGEX

Matches the process path with a regular expression, case-insensitive by default. The regular expression itself may contain commas; when parsing, the content after the last comma is taken as the target.

The expression matches with Rust `regex` semantics; `.NET`-only syntax (such as `(?n)` or `\cA`) is not supported, and such a pattern fails profile loading.

### PROCESS-NAME

Compares by process name, case-insensitively. On the Android platform it can match application package names.

### PROCESS-NAME-WILDCARD

Compares by wildcard pattern of the process name, case-insensitively; on Android it can likewise match package names. `*` matches zero or more characters and `?` matches one character.

### PROCESS-NAME-REGEX

Matches the process name with a regular expression, case-insensitive by default; on Android it can likewise be used for package names. Commas may appear in the regular expression, and the target is taken from the field after the last comma.

The expression matches with Rust `regex` semantics; `.NET`-only syntax (such as `(?n)` or `\cA`) is not supported, and such a pattern fails profile loading.

### UID

Matches a Linux user ID. A single ID, a `start-end` range, or multiple IDs and ranges separated by `/` can be written, for example `1000-1999`. When UID is `0`, this rule does not match.

### NETWORK

Matches the network type; the value is `tcp` or `udp`.

### DSCP

Matches the DSCP mark of IP packets, with values 0–63; a single value, a `start-end` range, or multiple values and ranges separated by `/` can be written. Only the TProxy UDP inbound reads DSCP from raw packets; for other inbounds the value is 0.

### URL-REGEX {#url-regex}

Checks the full URL of an HTTP request with a regular expression; a successful match anywhere counts; case-sensitive by default. When parsing, only control-character escapes in the form `\cX` are normalized.

When the condition contains a comma, wrap the whole condition in double quotes, for example `URL-REGEX,"^https://a\.com/(x|y),?z",REJECT`.

The match is based on the request read by the MITM engine. When the request has not yet been read, this rule is in an undetermined state: it does not match, but the matching flow continues onward; even when wrapped in `NOT`, the undetermined state is not treated as a match.

### USER-AGENT {#user-agent}

Matches the `User-Agent` request header of an HTTP request with wildcards, supporting `*` and `?`, case-sensitive.

If the condition contains a comma, likewise wrap the whole condition in double quotes.

While the request has not yet been read by the MITM engine, it is in an undetermined state, like `URL-REGEX`. For connections established through the `CONNECT` method of an HTTP proxy, before the real request is read, the `User-Agent` of the `CONNECT` request itself is used for the decision.

### SCRIPT {#script}

`SCRIPT,script-name,target` delegates the decision of whether it matches to the `rule` script with the same name.

Scripts can be declared in `mitm.script`, or in a module's `[Script]` section in the form `<name> = type=rule,script-path=…`. At runtime the script reads `$request` and returns its result via `$done({matched})`.

Within the same connection, the same script runs at most once; when the MITM engine routes requests one by one, it runs at most once per request. When written inside a logic rule, it is written `SCRIPT,script-name` without a target.

Scripts run only when `mitm` is enabled; if no corresponding declaration is found, the rule never matches. If the script does not exist, throws an exception, times out, or returns something other than a boolean, it is likewise treated as not matching.

With `requires-resolve`, the hostname is resolved first, and all discovered addresses are passed to the script via `dnsResult`, for example `SCRIPT,ad-check,REJECT,requires-resolve`.

### RULE-SET

`RULE-SET` references a named rule collection; the collection itself is declared in [rule-providers](../rule-providers/index.md).

### Logic rules

`LOGIC_TYPE,((payload1),(payload2)),Proxy`

Here *payload1* and *payload2* are complete rule conditions, including the rule type and parameters, for example `DOMAIN,google.com`. Logic rules can nest inside each other; `NOT` accepts only one sub-rule, and `MATCH` and `SUB-RULE` cannot be written inside a logic rule.

### SUB-RULE

Transfers to the corresponding [sub-rule](sub-rule.md) to continue matching; only one condition can be written inside the parentheses.

### MATCH

Matches all requests unconditionally.


## Priority

Rules are strictly tried from top to bottom in list order; the first match takes priority.

In the main list, matching continues past a matched rule only when its target is `PASS`, or when a UDP request matches an outbound that does not support UDP (`PASS-RULE` behaves the same way inside a sub-rule); any other match ends matching.

When no rule matches, `DIRECT` is used by default.

## Built-in policies {#内置策略}

Built-in policies such as `DIRECT` and `REJECT` can be used directly as rule targets; see [Built-in Outbounds](../proxies/built-in.md) for full behavior.

## Additional parameters

Additional parameters follow the target and are likewise separated by commas.

### no-resolve

Used for rules related to the target IP (such as `IP-CIDR`, `GEOIP`, `IP-ASN`, `RULE-SET`).

By default, such rules first resolve the domain to obtain the target IP; with `no-resolve`, no resolution is initiated for this rule.

If earlier rules have already triggered resolution and obtained an address, rules with `no-resolve` still use this known address for matching.

### src

Likewise for target-IP rules. With it, matching compares the source IP instead of the target IP, and the target domain is not resolved for matching.

### extended-matching

Available on the four rule types `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, and `DOMAIN-WILDCARD`.

Besides the target domain, the match scope also includes the name used when actually dialing and the name sniffed from traffic; sniffing out an SNI requires the sniffing feature to be enabled first. When the MITM engine routes requests one by one, the `Host` in request headers also participates in matching. A match on any one of these names counts.

### requires-resolve

Used for `SCRIPT` rules: the hostname is resolved first, and all obtained addresses are passed to the script; see [SCRIPT](#script) for details.
