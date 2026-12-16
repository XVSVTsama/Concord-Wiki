---
description: "Concord routing rules: rules, matching order, all rule types and modifiers, and built-in policies."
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

If a request is UDP and the matched outbound does not support UDP, matching continues downward.


- [Domain and IP Rules](./domain-ip.md)
- [Inbound and Process Rules](./inbound-process.md)
- [HTTP and Logic Rules](./http-logic.md)

### RULE-SET

References a rule collection; [rule-providers](../rule-providers/index.md) must be configured.


## Built-in policies {#内置策略}

The following names can be used as rule targets without being defined; see [built-in outbounds](../proxies/built-in.md): `DIRECT`, `REJECT`, `REJECT-DROP`, `PASS`, `PASS-RULE`, `COMPATIBLE`, `GLOBAL`, and the REJECT variants. With `mesh.tailscale` enabled there is also `TAILSCALE`.

When `PASS` matches, the current rule is skipped and matching continues downward; matching inside a sub-rule exits the sub-rule. When `PASS-RULE` matches inside a sub-rule, only the current rule is skipped and matching continues with the following rules in the sub-rule; when it matches in the main rules, it is treated as `REJECT`.

REJECT variants reject the connection as `REJECT`, keeping their own names in the chain; the answers below are given only when MITM routes request by request, and an ordinary connection gets EOF at once. `REJECT-DROP` is not one of those variants: an ordinary TCP connection hangs silently for 60 seconds before ending, MITM request-by-request routing drops it at once, and it likewise keeps its name in the chain.

#### REJECT / REJECT-NO-DROP

Under MITM request-by-request routing, `REJECT` and `REJECT-NO-DROP` answer with a 404 empty response.

#### REJECT-TINYGIF / REJECT-IMG

Under MITM request-by-request routing, `REJECT-TINYGIF` / `REJECT-IMG` answer with a GIF.

#### REJECT-DICT / REJECT-ARRAY

Under MITM request-by-request routing, `REJECT-DICT` answers `{}`, `REJECT-ARRAY` answers `[]`.

#### REJECT-200 / REJECT-VIDEO

Under MITM request-by-request routing, `REJECT-200` / `REJECT-VIDEO` answer with a 200 empty response.

#### REJECT-DROP

`REJECT-DROP` does not answer: an ordinary TCP connection hangs silently for 60 seconds, and MITM request-by-request routing drops it at once.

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

Used only on `SCRIPT` rules; see [SCRIPT](./http-logic.md#script).
