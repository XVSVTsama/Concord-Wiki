---
description: "Concord routing rules: rule syntax, matching order, all rule types and modifiers, and built-in policies."
---

# Routing rules

Rules are written in the `rules` list, each in the form `type,condition,target[,additional-parameters]`.

The target is the name of a node, a proxy group, or a [built-in policy](#内置策略). Type names are case-insensitive. `MATCH` has no condition and takes the form `MATCH,target`.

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

## Priority

Rules are matched from top to bottom; earlier rules take priority.

!!! warning ""
    If a request is UDP and the matched outbound does not support UDP, matching continues downward.

### DOMAIN

Matches a complete domain.

### DOMAIN-SUFFIX

Matches a domain suffix.

Example: `google.com` matches `www.google.com`, `mail.google.com`, and `google.com`, but not `content-google.com`.

### DOMAIN-KEYWORD

Domain keyword matching.

### DOMAIN-WILDCARD

Wildcard matching; only the `*` and `?` wildcards are supported: `*` matches zero or more characters, `?` matches one character.

Here `*` can match across `.`, unlike the wildcards in rule provider `domain` entries.

### DOMAIN-REGEX

Domain regular expression matching. The regex may contain commas; the target is taken from after the last comma.

### GEOSITE

Matches domains in the specified category of the GeoSite data, as in `GEOSITE,youtube,PROXY`.

Prefix the category with `!` to negate it, as in `GEOSITE,!cn,PROXY`. Append `@attribute` after the category to take only entries carrying that attribute, as in `GEOSITE,google@ads,PROXY`; multiple attributes can be appended in sequence.

### IP-CIDR & IP-CIDR6

Matches a target IP address range. `IP-CIDR6` is just an alias of `IP-CIDR`; both accept IPv4 and IPv6 ranges.

### IP-SUFFIX

Matches a target IP suffix range.

### IP-ASN

Matches the ASN of the target IP, based on `ASN.mmdb`; it does not match while that file is not yet loaded.

### GEOIP

Matches the country code of the target IP, based on the mmdb data. Prefix the code with `!` to negate it, as in `GEOIP,!CN,PROXY`; `LAN` matches LAN addresses.

### SRC-GEOIP

Matches the country code of the source IP; `!` negation and `LAN` are likewise supported.

### SRC-IP-ASN

Matches the ASN of the source IP, based on `ASN.mmdb`; it does not match while that file is not yet loaded.

### SRC-IP-CIDR

Matches a source IP address range.

### SRC-IP-SUFFIX

Matches a source IP suffix range.

### DST-PORT

Matches the request's target port: a single port, a `start-end` range, or multiple ports and ranges separated by `/`, such as `80/443` and `1000-2000`.

### SRC-PORT

Matches the request's source port, written the same way as `DST-PORT`.

### IN-PORT

Matches the [inbound port](../inbound/listeners/index.md#port), written the same way as `DST-PORT`.

### IN-TYPE

Matches the [inbound type](../inbound/listeners/index.md#type); multiple types can be separated by `/`.

Allowed values: `HTTP`, `HTTPS`, `SOCKS`, `SOCKS4`, `SOCKS5`, `SHADOWSOCKS`, `SNELL`, `VMESS`, `VLESS`, `REDIR`, `TPROXY`, `TROJAN`, `TUNNEL`, `TUN`, `TUIC`, `HYSTERIA2`, `ANYTLS`, `MIERU`, `SUDOKU`, `TRUSTTUNNEL`, `SHADOWQUIC`, `INNER`. `SOCKS` matches both `SOCKS4` and `SOCKS5`.

### IN-USER

Matches the [inbound](../inbound/listeners/index.md) username; multiple names can be separated by `/`.

### IN-NAME

Matches the [inbound name](../inbound/listeners/index.md#name); multiple names can be separated by `/`.

### REMATCH-NAME

Matches the name written by the [`rematch`](../proxies/rematch.md) outbound; case-sensitive, and multiple names can be separated by `/`.

### PROCESS-PATH

Matches by full process path; case-insensitive.

### PROCESS-PATH-WILDCARD

Matches by process path wildcard; case-insensitive. Only the `*` and `?` wildcards are supported: `*` matches zero or more characters, `?` matches one character.

### PROCESS-PATH-REGEX

Matches by process path regular expression. The regex may contain commas; the target is taken from after the last comma.

### PROCESS-NAME

Matches by process name; case-insensitive. On Android it can match package names.

### PROCESS-NAME-WILDCARD

Matches by process name wildcard; case-insensitive. On Android it can match package names. Only the `*` and `?` wildcards are supported: `*` matches zero or more characters, `?` matches one character.

### PROCESS-NAME-REGEX

Matches by process name regular expression; on Android it can match package names. The regex may contain commas; the target is taken from after the last comma.

### UID

Matches a Linux USER ID: a single ID, a `start-end` range, or multiple IDs and ranges separated by `/`, such as `1000-1999`. A UID of 0 does not match.

### NETWORK

Matches `tcp` or `udp`.

### DSCP

Matches the DSCP mark, with values 0–63: a single value, a `start-end` range, or multiple values and ranges separated by `/`. DSCP is read only on TProxy UDP inbounds.

### <span class="concord-new-field">URL-REGEX</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#url-regex}

Runs a regex match against the full URL of an HTTP request; a match anywhere counts.

When the condition contains a comma, wrap the whole condition in double quotes, as in `URL-REGEX,"^https://a\.com/(x|y),?z",REJECT`.

Judged from the request read by the MITM engine. While the request has not been read yet, the state is undetermined: it does not match, and matching continues downward; wrapped in `NOT`, it does not become a match either.

### <span class="concord-new-field">USER-AGENT</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#user-agent}

Runs a wildcard match against the `User-Agent` header of an HTTP request; only `*` and `?` are supported, and matching is case-sensitive.

When the condition contains a comma, wrap the whole condition in double quotes.

While the request has not been read by the MITM engine yet, the state is undetermined, as with `URL-REGEX`. For connections established through an HTTP proxy `CONNECT`, before the request is read, the `User-Agent` of the `CONNECT` request is used.

### <span class="concord-new-field">SCRIPT</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#script}

`SCRIPT,script-name,target`: the `rule` script of the same name decides whether it matches.

Scripts are declared in `mitm.script`, or by a module's `[Script]` as `<name> = type=rule,script-path=…`. The script reads `$request` and answers with `$done({matched})`.

Within one connection, the same script runs at most once; when the MITM engine routes requests one by one, it runs at most once per request. Inside a logic rule, write `SCRIPT,script-name` without a target.

Scripts run only while `mitm` is enabled. With no corresponding declaration, a warning is given at load time and the rule never matches. It likewise does not match if the script is missing, throws, times out, or does not answer a boolean.

The additional parameter `requires-resolve` means the hostname is resolved first and all addresses are passed to the script as `dnsResult`, as in `SCRIPT,ad-check,REJECT,requires-resolve`.

### RULE-SET

References a rule collection; [rule-providers](../rule-providers/index.md) must be configured.

### AND & OR & NOT

`LOGIC_TYPE,((payload1),(payload2)),Proxy`

*payload1* and *payload2* are a rule type and other payload, such as `DOMAIN,google.com`. Logic rules can nest; `NOT` can contain only one. `MATCH` and `SUB-RULE` cannot appear inside a logic rule. Sub-rules can carry the `no-resolve` and `src` additional parameters, as in `AND,((IP-CIDR,10.0.0.0/8,no-resolve),(NETWORK,TCP)),DIRECT`.

Pay **attention to the parentheses**.

### SUB-RULE

Matches into a [sub-rule](../sub-rule.md); inside the parentheses is one condition. Pay attention to the parentheses.

### MATCH

Matches all requests; no condition needed.

## Built-in policies {#内置策略}

The following names can be used as rule targets without being defined; see [built-in outbounds](../proxies/built-in.md): `DIRECT`, `REJECT`, `REJECT-DROP`, `PASS`, `PASS-RULE`, `COMPATIBLE`, `GLOBAL`, and the REJECT variants `REJECT-NO-DROP`, `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`, `REJECT-200`, `REJECT-VIDEO`. With `mesh.tailscale` enabled there is also `TAILSCALE`.

When `PASS` matches, the current rule is skipped and matching continues downward; matching inside a sub-rule exits the sub-rule. When `PASS-RULE` matches inside a sub-rule, only the current rule is skipped and matching continues with the following rules in the sub-rule; when it matches in the main rules, it is treated as `REJECT`.

REJECT variants reject the connection as `REJECT`, keeping their own names in the chain. `REJECT-DROP` is not one of those variants: the connection hangs silently for 60 seconds before ending, likewise keeping its name in the chain.

When a request read by the MITM engine is matched:

- `REJECT` and `REJECT-NO-DROP` answer with a 404 empty response;
- `REJECT-TINYGIF` / `REJECT-IMG` answer with a GIF;
- `REJECT-DICT` answers `{}`, `REJECT-ARRAY` answers `[]`;
- `REJECT-200` / `REJECT-VIDEO` answer with a 200 empty response;
- `REJECT-DROP` does not answer.

## Additional parameters

Additional parameters are written after the target, separated by commas.

### no-resolve

Supported only on rules about the target IP (such as `IP-CIDR`, `GEOIP`, `IP-ASN`, `RULE-SET`).

Matching a target-IP rule triggers DNS resolution to check whether the domain's target IP matches; `no-resolve` skips the resolution.

If an earlier match already triggered resolution, target-IP rules with `no-resolve` are still matched.

### src

Supported only on rules about the target IP.

Turns target IP matching into source IP matching.

### extended-matching

Used only on `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, and `DOMAIN-WILDCARD` rules.

Besides the target domain, it also matches the name used for dialing and the sniffed name (SNI requires sniffing to be enabled). When the MITM engine routes requests one by one, it also matches the request's `Host` header. A match on any of them counts.

### requires-resolve

Used only on `SCRIPT` rules; see the `SCRIPT` section above.
