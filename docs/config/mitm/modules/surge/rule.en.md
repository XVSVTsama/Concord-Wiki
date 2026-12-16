# <span class="concord-new-title">`[Rule]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#rule}

Each line is `type,payload,policy[,options…]`, placed before the
configuration's own rules.

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

`//`, `#`, and `;` after a space at the end of the line are comments.
A payload in double quotes may contain commas. Types and options are
case-insensitive.

Types are `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`,
`DOMAIN-WILDCARD`, `DOMAIN-REGEX`, `IP-CIDR`, `IP-CIDR6`, `SRC-IP`,
`SRC-IP-CIDR`, `DEST-PORT`, `DST-PORT`, `SRC-PORT`, `IN-PORT`,
`PROCESS-NAME`, `PROCESS-PATH`, `GEOIP`, `IP-ASN`, `GEOSITE`,
`NETWORK`, `PROTOCOL`, `URL-REGEX`, `USER-AGENT`, `SCRIPT`, `RULE-SET`,
`DOMAIN-SET`, `AND`, `OR`, and `NOT`.

The payload depends on the type:

- `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-WILDCARD`, and
  `DOMAIN-REGEX` take a domain, suffix, keyword, wildcard pattern, or
  regex, in that order.
- `IP-CIDR`, `IP-CIDR6`, `SRC-IP`, and `SRC-IP-CIDR` take an address
  or CIDR; the prefix length may be omitted.
- `PROCESS-NAME` and `PROCESS-PATH` take a process name or path;
  `GEOIP`, `IP-ASN`, and `GEOSITE` take a country code, ASN number,
  or geosite name.
- `NETWORK` and `PROTOCOL` take `TCP` or `UDP`; `URL-REGEX` and
  `USER-AGENT` take a URL regex or a User-Agent pattern.
- `SCRIPT` takes a `rule` script name; rule set and logic payloads are
  as follows.

Ports are written as a single value (`443`), a range (`80-90`), several
values (`80/443`), or a comparison (`>=8000`, `>8000`, `<=8000`,
`<8000`; `=>` and `=<` mean the same).

Logic rules parenthesize sub-rules:
`AND,((type,payload),(type,payload)),policy`; `NOT` takes one sub-rule.
Inside logic rules, `PROTOCOL,QUIC` matches the same traffic as
`PROTOCOL,UDP`.

Policies:

| Policy | Notes |
|---|---|
| `DIRECT` | Direct connection |
| `REJECT`, `REJECT-NO-DROP` | Reject |
| `REJECT-DROP` | Reject, silently dropping |
| `REJECT-TINYGIF`, `REJECT-IMG` | Reject; MITM HTTP requests are answered with a tiny GIF |
| `REJECT-DICT`, `REJECT-ARRAY` | Reject; MITM HTTP requests are answered with `{}` or `[]` |
| `REJECT-200`, `REJECT-VIDEO` | Reject; MITM HTTP requests are answered with an empty 200 response |
| Any other name | The final outbound is the configuration outbound given for it in `module-policy`; with no such entry, the outbound of the same name |

With no policy written, the final policy is `DIRECT`, and options
may follow the payload directly.

Options follow the policy:

| Option | Notes |
|---|---|
| `no-resolve` | Matching does not trigger DNS resolution |
| `extended-matching` | The domain also matches the SNI and Host header |
| `requires-resolve` | The script can read the resolved address |
| `update-interval=<seconds>` | Update interval for URL rule sets |

`no-resolve` applies to `IP-CIDR`, `IP-CIDR6`, `GEOIP`, `IP-ASN`, and
rule sets; `requires-resolve` applies to `SCRIPT` rules;
`update-interval=<seconds>` applies to URL rule sets.

`RULE-SET` payload forms are as follows; a `DOMAIN-SET` file is one
domain per line:

| Payload form | Notes |
|---|---|
| URL | Remote rule set |
| `LAN`, `SYSTEM` | Built-in sets |
| The name of a `[Ruleset <name>]` section | Inline set declared in this module |
| Relative path | A file given by `attachments` |

A URL rule set may carry the `update-interval=<seconds>` option:
a negative number means no updates; omitted, the update interval is
the host default. A line starting with a URL is likewise a rule-set
rule, with the policy after the URL.

## `[Ruleset <name>]` {#ruleset}

Each line is one policy-less rule, with the same types as `[Rule]`.

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

The reference form is `RULE-SET,<name>,<policy>`, and `no-resolve`
on rules in the set still takes effect. When sections of one name
appear in several modules, the final result is one set containing
the lines from each module.

## `[IP Rewrite]` {#ip-rewrite}

Each line is `address[/prefix] = action`; the prefix length may be
omitted.

```text
[IP Rewrite]
10.0.0.0/8 = reject
```

| Action | Notes |
|---|---|
| `reject` | Reject |
| `drop` | Silent drop |
