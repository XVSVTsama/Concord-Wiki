---
description: "Concord MITM Surge modules (.sgmodule): sections, keys and rule syntax."
---

# <span class="concord-new-title">Surge modules (.sgmodule)</span> <span class="concord-new-badge">✦ New in Concord</span> {#surge}

Arguments are declared by `#!arguments=name:default,…`; the default may be omitted,
and is a switch when it is `true`/`false`, otherwise text. `{{{name}}}` in lines is
replaced before the line is read with the value given in `arguments` or the default; undeclared placeholders are kept as-is.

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

The following sections are read: `[General]`, `[Host]`, `[Rule]`, `[IP Rewrite]`,
`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`,
`[MITM]`, `[Script]`, `[Ruleset <name>]`.

- ***`[General]`*** reads only `force-http-engine-hosts` (matched plaintext HTTP
  goes through the HTTP engine, TLS is not decrypted; host syntax as in `hostname`), `dns-server`,
  `encrypted-dns-server`, `skip-proxy`, `tun-excluded-routes`,
  `tun-included-routes`, and `always-real-ip`; other keys do not take effect.
  Values are comma-separated lists. `%INSERT%` goes before the corresponding configuration list,
  `%APPEND%` after it, and unmarked values replace the corresponding configuration list;
  `force-http-engine-hosts` and `tun-included-routes` ignore markers and always append.
  DNS servers are written as an IP (optionally with a port; IPv6 in square brackets), `system`/`syslib`,
  or a URL with the `udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`, `dhcp`, or
  `rcode` scheme; if one entry cannot be understood, the whole line does not take effect.
  When both `dns-server` and `encrypted-dns-server` are given,
  the encrypted one becomes `dns.nameserver` and the plaintext one becomes `dns.default-nameserver`;
  when only one is given, it becomes `dns.nameserver`. `skip-proxy` is the proxy bypass list,
  `always-real-ip` is the fake-ip filter list, and
  `tun-*-routes` are written as CIDRs or single IPs (read as /32, /128).
- ***`[Host]`*** each line is `domain = target`. The target is comma-separated IPs or alias domains,
  or `server:<DNS server>` (that domain's `nameserver-policy`),
  or `script:<script-name>` (resolved by that `dns` script). For the same domain, later lines override earlier ones.
- ***`[Rule]`*** each line is `type,payload,policy[,options…]`; `//`, `#`, and `;` comments
  after a space at the end of the line are ignored, and a payload in double quotes may contain commas.
  Types read: `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-WILDCARD`,
  `DOMAIN-REGEX`, `IP-CIDR`, `IP-CIDR6`, `SRC-IP`, `SRC-IP-CIDR`,
  `DEST-PORT`, `DST-PORT`, `SRC-PORT`, `IN-PORT`, `PROCESS-NAME`,
  `PROCESS-PATH`, `GEOIP`, `IP-ASN`, `GEOSITE`, `NETWORK` (`TCP`/`UDP`),
  `URL-REGEX`, `USER-AGENT`, `SCRIPT`, `RULE-SET`, `DOMAIN-SET`,
  and the logic rules `AND`/`OR`/`NOT` (`AND,((type,payload),(type,payload))`,
  `NOT` takes only one) and `PROTOCOL` (`TCP`/`UDP`; `QUIC` is read only inside logic rules,
  as UDP). IP payloads may omit the prefix length. Ports are written as a single value, `80-90`, `80/443`,
  or `>=8000`, `>8000`, `<=8000`, `<8000`.
  Policies are written as `DIRECT`, `REJECT`, `REJECT-DROP`, `REJECT-NO-DROP`,
  `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`,
  `REJECT-200`, `REJECT-VIDEO`, or a name mapped through `module-policy`.
  Options read: `no-resolve`, `extended-matching` (the domain also matches the SNI and Host header),
  `pre-matching` (accepted, no effect), `requires-resolve` (only for `SCRIPT` rules);
  other options are ignored. `FINAL` and `MATCH` do not take effect;
  `CELLULAR-RADIO`, `CELLULAR-CARRIER`, `SUBNET`, `DEVICE-NAME`,
  `MAC-ADDRESS`, `HOSTNAME-TYPE`, and unlisted types do not take effect.
  The payload of `RULE-SET`/`DOMAIN-SET` is written as a URL (optionally with `update-interval=<seconds>`,
  a negative number read as 0, meaning no updates; `DOMAIN-SET` is one domain per line), a built-in set `LAN`/`SYSTEM`,
  a `[Ruleset <name>]` section name (matched verbatim),
  or a relative path given by `attachments`; otherwise the line does not take effect.
- ***`[Ruleset <name>]`*** each line is one policy-less rule, with the same types as `[Rule]`;
  `no-resolve` is kept. `RULE-SET` and `DOMAIN-SET` inside the section do not take effect.
- ***`[IP Rewrite]`*** each line is `address[/prefix] = reject` or `= drop`,
  read as reject and silent drop respectively. `reflect` and other actions do not take effect.
- ***`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`***
  line syntax as in the `url-rewrite`, `header-rewrite`, `body-rewrite`, and `map-local` of [Rewrite lines](../rewrite.md).
  URL rewrite lines whose replacement contains `{{{GATEWAY_ADDRESS}}}` do not take effect.
- ***`[MITM]`*** reads only `hostname`, `hostname-disabled`, `h2`,
  `skip-server-cert-verify`, and `client-source-address`; other keys do not take effect.
  `%INSERT%` lines of `hostname` go after the configuration `hostname` and
  before other modules' appended lines; `%APPEND%` and unmarked lines follow the configuration lines;
  markers on `hostname-disabled` and `client-source-address` do not affect position.
  `h2` and `skip-server-cert-verify` recognize only `true` (case-insensitive);
  other values do not change the current state. `skip-server-cert-verify` exempts from verification only hosts
  matched by this module's `hostname`; `*` entries do not count, and other entries apply as usual.
  `ca-p12`, `ca-passphrase`, `ca-keystore-name`, `keystore`, `p12`, and
  `passphrase` are managed by the host and are not read.
- ***`[Script]`*** line syntax as in [Scripts](../script.md); types read: `http-request`,
  `http-response`, `cron`, `event`, `generic`, `rule`, `dns`;
  `event` recognizes only `network-changed`, `engine-started`, and `profile-reloaded`;
  other events do not take effect. Lines with `enable=false` or `enabled=false` do not take effect.

`[Proxy]`, `[Proxy Group]`, `[proxy-groups]`, and `[proxies]` do not take effect.
App-specific sections such as `[Panel]`, `[Ponte]`, `[DHCP]`, `[SSID Setting]`, `[MTProto]`,
`[Snell Server]`, `[Replica]`, `[Tiles]`, `[Keystore]`, `[WireGuard]`,
`[WireGuard <name>]`, and `[Tailscale <name>]`, and unlisted sections, do not take effect.
