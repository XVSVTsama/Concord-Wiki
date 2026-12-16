---
description: "Concord MITM Surge modules (.sgmodule): sections, keys and rule syntax."
---

# <span class="concord-new-title">Surge modules (.sgmodule)</span> <span class="concord-new-badge">✦ New in Concord</span> {#surge}

A Surge module is sectioned text: `#!` lines declare the name, arguments,
and the like, and under each `[section]` rules, rewrites, and scripts are
written line by line. The following sections are read: `[General]`,
`[Host]`, `[Rule]`, `[IP Rewrite]`, `[URL Rewrite]`, `[Header Rewrite]`,
`[Body Rewrite]`, `[Map Local]`, `[MITM]`, `[Script]`,
`[Ruleset <name>]`.

Other formats' alias keys in the same section are also read by section,
regardless of the recognition result; see [Loon plugins](loon.md) and
[Quantumult X snippets](quantumult-x.md). For display keys, requirement
expressions, and merge order, see [Modules](index.md).

```text
#!name=Example
#!arguments=host:api.example.com,on:true
[General]
always-real-ip = %APPEND% *.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

## `#!arguments` {#arguments}

Declares module arguments: `#!arguments=name:default,…`, comma-separated.

| Form | Notes |
|---|---|
| `name` | No default; the default is the empty string |
| `name:default` | Text argument; the default is what follows the first colon |
| `name:true`, `name:false` | Switch argument |
| `name:"a, b"` | A quoted default may contain commas; the quotes are taken off |

`{{{name}}}` in lines is replaced before the line is read with the value
given in the configuration's `arguments`, or the default when none is given.
Undeclared placeholders are kept as-is. A line may precede its declaration, and multiple `#!arguments` lines add up.

## `[General]` {#general}

Network settings. Only the seven keys below are read; other keys do not
take effect. Values are comma-separated lists; omitting a key leaves the
corresponding configuration list unchanged.

| Name | Type/values | Default | Notes |
|---|---|---|---|
| `force-http-engine-hosts` | host list | unchanged if omitted | Matched plaintext HTTP goes through the HTTP engine; TLS is not decrypted |
| `dns-server` | DNS server list | unchanged if omitted | Plaintext DNS servers |
| `encrypted-dns-server` | DNS server list | unchanged if omitted | Encrypted DNS servers |
| `skip-proxy` | domain list | unchanged if omitted | Proxy bypass list |
| `tun-excluded-routes` | CIDR list | unchanged if omitted | Routes kept out of the TUN |
| `tun-included-routes` | CIDR list | unchanged if omitted | Routes put into the TUN |
| `always-real-ip` | domain list | unchanged if omitted | Fake-ip filter list; matched domains return real IPs |

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

### List markers

A marker at the start of the value decides how the module list combines
with the corresponding configuration list:

| Marker | Position |
|---|---|
| `%INSERT%` | Before the corresponding configuration list |
| `%APPEND%` | After the corresponding configuration list |
| No marker | Replaces the corresponding configuration list |

Two exceptions: `force-http-engine-hosts` and `tun-included-routes` ignore
markers and always append. When another key is written on multiple lines, they
merge in line order: a later `%INSERT%` goes before earlier entries, and a
later unmarked line replaces everything before it.

Host syntax in `force-http-engine-hosts` is as in `[MITM]`'s `hostname`.
`tun-excluded-routes` and `tun-included-routes` are written as CIDRs or
single IPs (read as /32, /128); if one entry cannot be understood, the whole
line does not take effect.

### DNS server forms

Each entry of `dns-server` and `encrypted-dns-server` is written as:

| Form | Notes |
|---|---|
| `223.5.5.5`, `223.5.5.5:5353` | An IP, optionally with a port |
| `[fd7a::1]`, `[fd7a::1]:5353` | IPv6 in square brackets, optionally with a port |
| `system`, `syslib` | System DNS |
| `udp://…`, `tcp://…`, `tls://…`, `https://…`, `http://…`, `quic://…`, `system://…`, `dhcp://…`, `rcode://…` | A URL with that scheme |

If one entry cannot be understood, the whole line does not take effect.
Where the two keys land:

- when both are given, `encrypted-dns-server` becomes `dns.nameserver` and
  `dns-server` becomes `dns.default-nameserver`; entries of `dns-server`
  that are not plaintext IPs or `system` then do not count;
- when only one is given, it becomes `dns.nameserver`.

## `[Host]` {#host}

Domain mappings, one `domain = target` per line. The domain may carry `*`
wildcards.

| Target form | Notes |
|---|---|
| `1.2.3.4`, `1.2.3.4, 5.6.7.8` | IPs, comma-separated |
| `alias.example.com` | Alias domain; may be mixed with IPs |
| `server:<DNS server>` | That domain's `nameserver-policy`; server forms as in `[General]` |
| `script:<script-name>` | Resolved by that `dns` script |

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

For the same domain, later lines override earlier ones, and module entries
override configuration entries for the same domain. A line whose target
cannot be understood does not take effect.

## `[Rule]` {#rule}

Routing rules, one `type,payload,policy[,options…]` per line, placed
before the configuration's own rules.

```text
[Rule]
DOMAIN-SUFFIX,ads.example.com,REJECT
IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
DEST-PORT,>=8000,Proxy
```

`//`, `#`, and `;` comments after a space at the end of the line are
ignored. A payload in double quotes may contain commas. Types and options
are case-insensitive.

### Types

| Kind | Types | Payload |
|---|---|---|
| Domain | `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-WILDCARD`, `DOMAIN-REGEX` | Domain, suffix, keyword, wildcard pattern, or regex |
| IP | `IP-CIDR`, `IP-CIDR6`, `SRC-IP`, `SRC-IP-CIDR` | Address or CIDR; the prefix length may be omitted |
| Port | `DEST-PORT`, `DST-PORT`, `SRC-PORT`, `IN-PORT` | See below |
| Process | `PROCESS-NAME`, `PROCESS-PATH` | Process name or path |
| Geo | `GEOIP`, `IP-ASN`, `GEOSITE` | Country code, ASN number, geosite name |
| Network | `NETWORK`, `PROTOCOL` | `TCP` or `UDP` |
| HTTP | `URL-REGEX`, `USER-AGENT` | URL regex, User-Agent pattern |
| Script | `SCRIPT` | A `rule` script name |
| Rule set | `RULE-SET`, `DOMAIN-SET` | See "Rule set payloads" |
| Logic | `AND`, `OR`, `NOT` | See below |

Ports are written as a single value (`443`), a range (`80-90`), several
values (`80/443`), or a comparison (`>=8000`, `>8000`, `<=8000`, `<8000`;
`=>` and `=<` mean the same).

Logic rules parenthesize sub-rules:
`AND,((type,payload),(type,payload)),policy`; `NOT` takes only one
sub-rule. `PROTOCOL` with `QUIC` is read only inside logic rules, as UDP;
at the top level it does not take effect.

### Policies

| Policy | Notes |
|---|---|
| `DIRECT` | Direct connection |
| `REJECT`, `REJECT-NO-DROP` | Reject |
| `REJECT-DROP` | Reject, silently dropping |
| `REJECT-TINYGIF`, `REJECT-IMG` | Reject; MITM HTTP requests are answered with a tiny GIF |
| `REJECT-DICT`, `REJECT-ARRAY` | Reject; MITM HTTP requests are answered with `{}` or `[]` |
| `REJECT-200`, `REJECT-VIDEO` | Reject; MITM HTTP requests are answered with an empty 200 response |
| Any other name | Mapped through `module-policy` to a configuration outbound; unmapped, taken as an outbound of the same name |

With no policy written, the rule reads as `DIRECT`, and options may follow
the payload directly. Rules that find no outbound are omitted.

### Options

| Option | Notes |
|---|---|
| `no-resolve` | IP rules do not trigger DNS resolution; effective only for `IP-CIDR`, `IP-CIDR6`, `GEOIP`, `IP-ASN`, and rule sets |
| `extended-matching` | The domain also matches the SNI and Host header |
| `pre-matching` | Accepted, no effect |
| `requires-resolve` | Only for `SCRIPT` rules; the script can read the resolved address |
| `update-interval=<seconds>` | Only for URL rule sets; see below |

Other options are ignored.

### Rule set payloads

The payload of `RULE-SET` is a rule set; `DOMAIN-SET` is the same, but the
file is one domain per line:

| Payload form | Notes |
|---|---|
| URL | Remote rule set. May carry the `update-interval=<seconds>` option; a negative number reads as 0, meaning no updates; omitted, the host default applies |
| `LAN`, `SYSTEM` | Built-in sets |
| The name of a `[Ruleset <name>]` section | Inline set declared in this module, matched verbatim |
| Relative path | A file given by `attachments` |

Otherwise the line does not take effect. A URL written at the start of the
line is also read as a rule set, with the policy after it. Module rule sets
become rule providers.

### Types that do not take effect

- `FINAL`, `MATCH`: module rules go before the configuration's rules, and
  the fallback is the configuration's to decide;
- `CELLULAR-RADIO`, `CELLULAR-CARRIER`, `SUBNET`, `DEVICE-NAME`,
  `MAC-ADDRESS`, `HOSTNAME-TYPE`: these depend on the device itself;
- unlisted types.

## `[Ruleset <name>]` {#ruleset}

An inline rule set. Each line is one policy-less rule, with the same types
as `[Rule]`, referenced from `[Rule]` as `RULE-SET,<name>,<policy>`.

```text
[Ruleset Mine]
DOMAIN-SUFFIX,ads.example.com
IP-CIDR,10.0.0.0/8,no-resolve
[Rule]
RULE-SET,Mine,REJECT
```

`no-resolve` is kept. `RULE-SET` and `DOMAIN-SET` inside the section do not
take effect, and neither do `FINAL`, `MATCH`, or the device types. When
sections of one name appear in several modules, their lines merge into one
set.

## `[IP Rewrite]` {#ip-rewrite}

Reject by destination address, one `address[/prefix] = action` per line:

| Action | Notes |
|---|---|
| `reject` | Reject |
| `drop` | Silent drop |

`reflect` and other actions do not take effect. The prefix length may be
omitted.

## `[URL Rewrite]` {#url-rewrite}

URL rewrite lines, with the syntax of `url-rewrite` in
[Rewrite lines](../rewrite.md#url-rewrite).

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

Lines whose replacement contains `{{{GATEWAY_ADDRESS}}}` do not take
effect.

## `[Header Rewrite]` {#header-rewrite}

Request/response header rewrite lines, with the syntax of `header-rewrite`
in [Rewrite lines](../rewrite.md#header-rewrite).

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## `[Body Rewrite]` {#body-rewrite}

Request/response body rewrite lines, with the syntax of `body-rewrite` in
[Rewrite lines](../rewrite.md#body-rewrite).

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

## `[Map Local]` {#map-local}

Answer directly with local data, with the syntax of `map-local` in
[Rewrite lines](../rewrite.md#map-local).

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
```

When the data is a file, data written as a URL is fetched in the background,
and data written as a relative path goes through the `attachments` mapping;
lines with no mapping do not take effect.

## `[MITM]` {#mitm}

HTTPS decryption settings. Only the five keys below are read; other keys do
not take effect.

| Name | Type/values | Default | Notes |
|---|---|---|---|
| `hostname` | host list | unchanged if omitted | Hosts this module asks to decrypt |
| `hostname-disabled` | host list | unchanged if omitted | Entries taken out of the merged `hostname` |
| `h2` | `true` | current state unchanged | Offer HTTP/2 to clients |
| `skip-server-cert-verify` | `true` | current state unchanged | Do not verify upstream server certificates for hosts matched by this module's `hostname` |
| `client-source-address` | address/CIDR list | unchanged if omitted | Decrypt only for clients from these sources |

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

Host syntax in `hostname` is as in the configuration's `hostname`; see
[MITM](../index.md). Position follows the marker:

| Marker | Position |
|---|---|
| `%INSERT%` | After the configuration `hostname`, before other modules' appended lines |
| `%APPEND%` or no marker | After the configuration `hostname` and all `%INSERT%` lines |

Markers on `hostname-disabled` and `client-source-address` do not affect
position; both follow the corresponding configuration lists. An empty
`client-source-address` value does not count.

`h2` and `skip-server-cert-verify` recognize only `true`
(case-insensitive); other values do not change the current state and do not
turn off what the configuration or an earlier module turned on.
`skip-server-cert-verify` exempts from verification only hosts matched by
this module's `hostname`: exclusion entries do not count, `*` entries do not
count, and other entries apply as usual.

The CA is managed by the host; these keys are not read: `ca-p12`,
`ca-passphrase`, `ca-keystore-name`, `keystore`, `p12`, `passphrase`.

## `[Script]` {#script}

Script lines, with the syntax of [Scripts](../script.md).

| Type | Notes |
|---|---|
| `http-request`, `http-response` | Before the request is sent or after the response returns, when `pattern` matches |
| `cron` | Runs on the `cronexp` schedule |
| `event` | When an event happens; see below |
| `generic` | Run manually by the host |
| `rule` | Answers whether it matches when referenced by a `SCRIPT` rule |
| `dns` | Answers resolution when referenced by `[Host]`'s `script:` |

`event` recognizes only `network-changed`, `engine-started`, and
`profile-reloaded`; other events do not take effect. Lines with
`enable=false` or `enabled=false` do not take effect.

A `script-path` written as a URL is fetched in the background; written as a
relative path it goes through the `attachments` mapping, and lines with no
mapping do not take effect.

## Sections that are not read {#not-read}

| Section | Notes |
|---|---|
| `[Proxy]`, `[Proxy Group]`, `[proxy-groups]`, `[proxies]` | A module may not change proxies or proxy groups |
| `[Panel]`, `[Ponte]`, `[DHCP]`, `[SSID Setting]`, `[MTProto]`, `[Snell Server]`, `[Replica]`, `[Tiles]`, `[Keystore]`, `[WireGuard]`, `[WireGuard <name>]`, `[Tailscale <name>]` | App-specific features |
| Unlisted sections | Do not take effect |

`[Rewrite]`, `[Argument]`, `[Remote Rule]`, and `[Plugin]` are Loon
sections, and `[rewrite_local]` and its kin are Quantumult X sections; they
are read by section and make the file be recognized as that format. See each
format page.
