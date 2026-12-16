---
description: "Concord MITM Surge modules (.sgmodule): sections, keys and rule syntax."
---

# <span class="concord-new-title">Surge modules</span> <span class="concord-new-badge">✦ New in Concord</span> {#surge}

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

`{{{host}}}` is the value of the parameter `host` (default `api.example.com`, see [`#!arguments`](arguments.md#arguments)); the `[General]` list follows the corresponding configuration list via `%APPEND%`, `[Rule]` rules come before the configuration's own rules, `[MITM]` requires decrypting `api.example.com`, and the script file is fetched from its URL in the background.

## <span class="concord-new-title">Sections</span>

Sections: `[General]`, `[Host]`, `[Rule]`, `[IP Rewrite]`, `[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`, `[MITM]`, `[Script]`, `[Ruleset <name>]`; alias keys of other formats in the same section take effect like this section's keys, and Loon's `[Rewrite]`, `[Argument]`, `[Remote Rule]`, `[Plugin]` and Quantumult X's `[rewrite_local]` and similar sections likewise take effect (see [Loon plugins](../loon/index.md), [Quantumult X snippets](../quantumult-x/index.md)); display keys, requirement expressions and the final position order of the sections are in [Modules](../index.md).

## <span class="concord-new-title">Arguments</span> {#arguments}

See [Arguments](arguments.md#arguments).

## <span class="concord-new-title">General settings</span> {#general}

`[General]` holds network setting keys such as DNS servers, proxy bypass and TUN routes, see [General settings](general.md#general).

## <span class="concord-new-title">Local DNS mapping</span> {#host}

`[Host]` targets are the IP, alias domain, DNS server or `dns` script for a domain, see [Local DNS mapping](host.md#host).

## <span class="concord-new-title">Rules</span> {#rule}

See [Rules](rule.md#rule).

## <span class="concord-new-title">Rule sets</span> {#ruleset}

`[Ruleset <name>]` is an inline set of policy-less rules, see [Rule sets](ruleset.md#ruleset).

## <span class="concord-new-title">IP Rewrite</span> {#ip-rewrite}

`[IP Rewrite]` holds `reject` and `drop` actions for addresses or prefixes, see [IP Rewrite](ip-rewrite.md#ip-rewrite).

## <span class="concord-new-title">URL Rewrite</span> {#url-rewrite}

`[URL Rewrite]` holds URL rewrite, redirect and reject action lines, see [URL Rewrite](url-rewrite.md#url-rewrite).

## <span class="concord-new-title">Header Rewrite</span> {#header-rewrite}

`[Header Rewrite]` holds request and response header rewrite lines, see [Header Rewrite](header-rewrite.md#header-rewrite).

## <span class="concord-new-title">Body Rewrite</span> {#body-rewrite}

`[Body Rewrite]` holds request and response body rewrite lines, see [Body Rewrite](body-rewrite.md#body-rewrite).

## <span class="concord-new-title">Map Local</span> {#map-local}

`[Map Local]` holds lines returning fixed data when a URL matches, see [Map Local](map-local.md#map-local).

## <span class="concord-new-title">HTTPS decryption</span> {#mitm}

Keys: `hostname`, `hostname-disabled`, `h2`, `skip-server-cert-verify`, `client-source-address`, see [HTTPS decryption](mitm.md#mitm).

## <span class="concord-new-title">Scripts</span> {#script}

Types: `http-request`, `http-response`, `cron`, `event`, `generic`, `rule`, `dns`, see [Scripts](script.md#script).
