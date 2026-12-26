# Rule sets {#ruleset}

`RULE-SET` groups several rules under one policy. Its payload may be a remote URL, the built-in `LAN`/`SYSTEM`, an inline section declared by `[Ruleset <name>]`, or an attachment provided in the module's `attachments`; if multiple modules write inline rule sets with the same name, they are combined into the same set.

```text
[Ruleset Streaming]
DOMAIN-SUFFIX,netflix.com
DOMAIN-SUFFIX,netflix.net
IP-CIDR,203.0.113.0/24,no-resolve

[Rule]
RULE-SET,Streaming,StreamingProxy
RULE-SET,https://example.com/streaming.list,Proxy
RULE-SET,LAN,DIRECT
```

## Source order {#sources}

When resolving a rule-set payload, recognition follows this priority order: first whether it is a URL, then whether it equals the built-in `SYSTEM` or `LAN`, next whether a same-named `[Ruleset <name>]` inline section exists, and only last searching among the module attachments.

## Rule-set files {#file}

An external rule-set file writes only one rule per line and carries no policy; it may contain comments and can also write options at the end of a line:

```text
# 注释
DOMAIN-SUFFIX,example.com
IP-CIDR,203.0.113.0/24,no-resolve
IP-ASN,13335
```

`FINAL` or `MATCH` is not allowed in rule-set files. Lines that cannot be parsed are ignored, and a warning is recorded at the same time.

## Options {#options}

- `no-resolve`: no rule in the set triggers DNS resolution when matching.
- `update-interval=<seconds>`: configures the re-download period of a URL rule set; the key name is case-sensitive. When omitted, the host default is used; writing 0 or a negative number disables automatic updates.
- `extended-matching` can be written on a line, but it has no effect on rule sets; domain rules inside the set do not check SNI or Host because of it.

```text
RULE-SET,https://example.com/social.list,Proxy,no-resolve,update-interval=43200
```

The `[Ruleset <name>]` inline section follows the rule syntax of `[Rule]`, except that each line does not need a policy.