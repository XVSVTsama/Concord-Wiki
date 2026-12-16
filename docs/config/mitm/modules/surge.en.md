---
description: "Concord MITM Surge modules (.sgmodule): sections, keys and rule syntax."
---

# <span class="concord-new-title">Surge modules (.sgmodule)</span> <span class="concord-new-badge">✦ New in Concord</span> {#surge}

A Surge module is a sectioned text file containing rules, rewrites, and
scripts. `#!` lines declare the name, arguments, and the like; content is
written line by line under each `[section]`. Example:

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

- The final content of `{{{host}}}` is the value of the `host`
  argument (default `api.example.com`) ([`#!arguments`](#arguments)).
- The `[General]` list uses `%APPEND%` to follow the corresponding
  configuration list.
- The `[Rule]` rules go before the configuration's own rules.
- `[MITM]` asks to decrypt `api.example.com`; the script file is fetched
  from its URL in the background.

Sections include `[General]`, `[Host]`, `[Rule]`, `[IP Rewrite]`,
`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`,
`[MITM]`, `[Script]`, and `[Ruleset <name>]`.
Other formats' alias keys in the same section take effect just as
this section's own keys do
([Loon plugins](loon.md), [Quantumult X snippets](quantumult-x.md)).
`[Rewrite]`, `[Argument]`, `[Remote Rule]`, and `[Plugin]` are Loon
sections, and `[rewrite_local]` and its kin are Quantumult X sections;
the content of these sections likewise takes effect.
Display keys, requirement expressions, and the final position order
of the sections: [Modules](index.md).

## `#!arguments` {#arguments}

`#!arguments` declares arguments; lines refer to an argument as
`{{{name}}}`.

```text
#!arguments=host:api.example.com,on:true,note:"a, b"
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The form is `#!arguments=name:default,…`, comma-separated:

| Form | Notes |
|---|---|
| `name` | The default content is the empty string |
| `name:default` | Text argument; the default content is what follows the first colon |
| `name:true`, `name:false` | Switch argument |
| `name:"a, b"` | The default may contain commas; the final content has no outer quotes |

The final content of `{{{name}}}` in each line is the value given in
the configuration's `arguments`, or the default when none is given.
An undeclared placeholder remains `{{{name}}}` verbatim in the final
line. A referring line may precede its declaration, and the
arguments declared on multiple `#!arguments` lines take effect
together.

## `[General]` {#general}

This section contains network setting keys such as DNS servers, proxy
bypass, and TUN routes. Omitting a key leaves the corresponding
configuration list unchanged.

```text
[General]
always-real-ip = %APPEND% *.example.com
skip-proxy = %INSERT% localhost, *.local
dns-server = 223.5.5.5, system
```

The keys are as follows; values are comma-separated lists:

| Key (value type) | Notes |
|---|---|
| `force-http-engine-hosts` (host list) | Matched plaintext HTTP goes through the HTTP engine; TLS is not decrypted |
| `dns-server` (DNS server list) | Plaintext DNS servers |
| `encrypted-dns-server` (DNS server list) | Encrypted DNS servers |
| `skip-proxy` (domain list) | Proxy bypass list |
| `tun-excluded-routes` (CIDR list) | Routes kept out of the TUN |
| `tun-included-routes` (CIDR list) | Routes put into the TUN |
| `always-real-ip` (domain list) | Fake-ip filter list; matched domains return real IPs |

The marker at the start of the value and the position of the module list
relative to the corresponding configuration list:

| Marker | Position |
|---|---|
| `%INSERT%` | Before the corresponding configuration list |
| `%APPEND%` | After the corresponding configuration list |
| No marker | Replaces the corresponding configuration list |

`force-http-engine-hosts` and `tun-included-routes` entries always
follow the corresponding configuration list, regardless of marker.
For other keys written on multiple lines, a later `%INSERT%` line's
entries go before earlier entries, and with a later unmarked line
the final list is that line's entries.

Host syntax in `force-http-engine-hosts` is as in `[MITM]`'s `hostname`.
`tun-excluded-routes` and `tun-included-routes` are written as CIDRs
or single IPs.

Each entry of `dns-server` and `encrypted-dns-server` has these forms:

| Form | Notes |
|---|---|
| `223.5.5.5`, `223.5.5.5:5353` | An IP, optionally with a port |
| `[fd7a::1]`, `[fd7a::1]:5353` | IPv6 in square brackets, optionally with a port |
| `system`, `syslib` | System DNS |
| `udp://…`, `tcp://…`, `tls://…`, `https://…`, `http://…`, `quic://…`, `system://…`, `dhcp://…`, `rcode://…` | A URL with that scheme |

Where the two keys land:

- when both are given, the final `dns.nameserver` holds the
  `encrypted-dns-server` servers, and the `dns-server` entries in
  `dns.default-nameserver` are plaintext IPs and `system`;
- when only one is given, the final `dns.nameserver` holds that
  key's servers.

## `[Host]` {#host}

Each line is `domain = target`; the domain may carry `*` wildcards.

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

Target forms:

| Target form | Notes |
|---|---|
| `1.2.3.4`, `1.2.3.4, 5.6.7.8` | IPs, comma-separated |
| `alias.example.com` | Alias domain; may be mixed with IPs |
| `server:<DNS server>` | That domain's `nameserver-policy`; server forms as in `[General]` |
| `script:<script-name>` | Resolved by that `dns` script |

For the same domain, the final entry is the later line's; where the
configuration has the same domain, the final entry is the module's.

## `[Rule]` {#rule}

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

## `[URL Rewrite]` {#url-rewrite}

The syntax is that of `url-rewrite` in
[Rewrite lines](../rewrite.md#url-rewrite).

```text
[URL Rewrite]
^https://ads\.example\.com/ _ reject
```

## `[Header Rewrite]` {#header-rewrite}

The syntax is that of `header-rewrite` in
[Rewrite lines](../rewrite.md#header-rewrite).

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
```

## `[Body Rewrite]` {#body-rewrite}

The syntax is that of `body-rewrite` in
[Rewrite lines](../rewrite.md#body-rewrite).

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
```

## `[Map Local]` {#map-local}

The syntax is that of `map-local` in
[Rewrite lines](../rewrite.md#map-local).

```text
[Map Local]
^https://api\.example\.com/ping data-type=json data={"ok":true}
```

When the data is a file, its content comes from the URL (fetched
in the background) or from the file a relative path corresponds to
in `attachments`.

## `[MITM]` {#mitm}

`hostname` names the HTTPS hosts to decrypt. Omitting a key leaves the
corresponding configuration setting unchanged.

```text
[MITM]
hostname = %APPEND% *.example.com, -ads.example.com
skip-server-cert-verify = true
```

The keys are as follows:

| Key (value type) | Notes |
|---|---|
| `hostname` (host list) | Hosts this module asks to decrypt |
| `hostname-disabled` (host list) | These entries are absent from the final `hostname` |
| `h2` (`true`) | Offer HTTP/2 to clients |
| `skip-server-cert-verify` (`true`) | Upstream server certificates are not verified for hosts matched by this module's `hostname` |
| `client-source-address` (address/CIDR list) | Decrypt only for clients from these sources |

Host syntax in `hostname` is as in the configuration's `hostname`
([MITM](../index.md)). The marker and the position of `hostname` in
the final list:

| Marker | Position |
|---|---|
| `%INSERT%` | After the configuration `hostname`, before other modules' appended lines |
| `%APPEND%` or no marker | After the configuration `hostname` and all `%INSERT%` lines |

`hostname-disabled` and `client-source-address` follow the
corresponding configuration lists regardless of marker.

The value of `h2` and `skip-server-cert-verify` is `true`
(case-insensitive). `skip-server-cert-verify` applies to hosts matched
by entries of this module's `hostname` other than exclusion entries
and `*` entries.

## `[Script]` {#script}

The syntax is that of [Scripts](../script.md).

```text
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

Types:

| Type | Notes |
|---|---|
| `http-request`, `http-response` | Before the request is sent or after the response returns, when `pattern` matches |
| `cron` | Runs on the `cronexp` schedule |
| `event` | Runs when an event happens |
| `generic` | Run manually by the host |
| `rule` | Answers whether it matches when referenced by a `SCRIPT` rule |
| `dns` | Answers resolution when referenced by `[Host]`'s `script:` |

`event` values are `network-changed`, `engine-started`, and
`profile-reloaded`. With `enable=false` or `enabled=false`, the
script does not run.

A `script-path` written as a URL is fetched in the background;
written as a relative path, the script file is the corresponding
file in `attachments`.
