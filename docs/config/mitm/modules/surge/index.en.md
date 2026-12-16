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
  argument (default `api.example.com`) ([`#!arguments`](arguments.md#arguments)).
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
([Loon plugins](../loon/index.md), [Quantumult X snippets](../quantumult-x/index.md)).
`[Rewrite]`, `[Argument]`, `[Remote Rule]`, and `[Plugin]` are Loon
sections, and `[rewrite_local]` and its kin are Quantumult X sections;
the content of these sections likewise takes effect.
Display keys, requirement expressions, and the final position order
of the sections: [Modules](../index.md).

| Section | Content | Link |
|---|---|---|
| `#!arguments` | Argument declarations and `{{{name}}}` references | [#!arguments](arguments.md#arguments) |
| `[General]` | Network setting keys such as DNS servers, proxy bypass, and TUN routes | [General](general.md#general) |
| `[Host]` | Targets for domains: IPs, alias domains, DNS servers, or `dns` scripts | [Host](host.md#host) |
| `[Rule]` | Rule lines made of a type, payload, policy, and options | [Rule](rule.md#rule) |
| `[Ruleset <name>]` | Inline sets of policy-less rules | [Ruleset](rule.md#ruleset) |
| `[IP Rewrite]` | `reject` and `drop` actions for addresses or prefixes | [IP Rewrite](rule.md#ip-rewrite) |
| `[URL Rewrite]` | Lines that rewrite URLs, redirect, or reject | [URL Rewrite](rewrite.md#url-rewrite) |
| `[Header Rewrite]` | Request and response header rewrite lines | [Header Rewrite](rewrite.md#header-rewrite) |
| `[Body Rewrite]` | Request and response body rewrite lines | [Body Rewrite](rewrite.md#body-rewrite) |
| `[Map Local]` | Lines returning fixed data when a URL matches | [Map Local](rewrite.md#map-local) |
| `[MITM]` | The `hostname`, `hostname-disabled`, `h2`, `skip-server-cert-verify`, and `client-source-address` keys | [MITM](mitm.md#mitm) |
| `[Script]` | Script lines of the `http-request`, `http-response`, `cron`, `event`, `generic`, `rule`, and `dns` types | [Script](script.md#script) |
