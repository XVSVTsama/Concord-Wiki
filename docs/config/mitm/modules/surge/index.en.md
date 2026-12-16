---
description: "Concord MITM Surge modules (.sgmodule): sections, keys and rule syntax."
---

# <span class="concord-new-title">Surge modules</span> <span class="concord-new-badge">✦ New in Concord</span> {#surge}

A Surge module is a sectioned text file containing rules, rewrites, and scripts.

`#!` lines declare the name, arguments, and the like. Content is written line by line under each `[section]`.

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

### <span class="concord-new-title">`{{{host}}}`</span>

The final content of `{{{host}}}` is the value of the `host` argument, default `api.example.com`.

See [`#!arguments`](arguments.md#arguments).

### <span class="concord-new-title">Position of `[General]`</span>

```text
[General]
always-real-ip = %APPEND% *.example.com
```

The `[General]` list uses `%APPEND%` to follow the corresponding configuration list.

### <span class="concord-new-title">Position of `[Rule]`</span>

```text
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
```

The `[Rule]` rules go before the configuration's own rules.

### <span class="concord-new-title">`[MITM]` and `[Script]`</span>

```text
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

`[MITM]` asks to decrypt `api.example.com`.

The script file is fetched from its URL in the background.

## <span class="concord-new-title">Sections</span>

Sections include:

- `[General]`
- `[Host]`
- `[Rule]`
- `[IP Rewrite]`
- `[URL Rewrite]`
- `[Header Rewrite]`
- `[Body Rewrite]`
- `[Map Local]`
- `[MITM]`
- `[Script]`
- `[Ruleset <name>]`

### <span class="concord-new-title">Alias keys in the same section</span>

Other formats' alias keys in the same section take effect just as this section's own keys do.

See [Loon plugins](../loon/index.md) and [Quantumult X snippets](../quantumult-x/index.md).

### <span class="concord-new-title">Sections of other formats</span>

- `[Rewrite]`
- `[Argument]`
- `[Remote Rule]`
- `[Plugin]`
- `[rewrite_local]`

`[Rewrite]`, `[Argument]`, `[Remote Rule]`, and `[Plugin]` are Loon sections.

`[rewrite_local]` and its kin are Quantumult X sections.

The content of these sections likewise takes effect.

### <span class="concord-new-title">Display keys, requirement expressions and position order</span>

Display keys, requirement expressions, and the final position order of the sections: [Modules](../index.md).

## <span class="concord-new-title">Arguments</span> {#arguments}

`#!arguments` declares arguments; lines refer to an argument as `{{{name}}}`.

See [Arguments](arguments.md#arguments).

## <span class="concord-new-title">General settings</span> {#general}

```text
[General]
dns-server = 223.5.5.5, system
skip-proxy = %INSERT% localhost, *.local
tun-excluded-routes = %APPEND% 192.168.0.0/16
```

`[General]` contains network setting keys such as DNS servers, proxy bypass, and TUN routes.

See [General settings](general.md#general).

## <span class="concord-new-title">Local DNS mapping</span> {#host}

```text
[Host]
api.example.com = 1.2.3.4
api.example.com = alias.example.com
api.example.com = server:223.5.5.5
api.example.com = script:resolve
```

`[Host]` targets for domains are IPs, alias domains, DNS servers, or `dns` scripts.

See [Local DNS mapping](host.md#host).

## <span class="concord-new-title">Rules, rule sets and IP Rewrite</span> {#rule}

`[Rule]` lines are made of a type, payload, policy, and options; see [Rules](rule.md#rule).

`[Ruleset <name>]` is an inline set of policy-less rules; see [Rule sets](rule.md#ruleset).

`[IP Rewrite]` carries `reject` and `drop` actions for addresses or prefixes; see [IP Rewrite](rule.md#ip-rewrite).

## <span class="concord-new-title">URL, header and body rewrite and Map Local</span> {#rewrite}

`[URL Rewrite]` lines rewrite URLs, redirect, or reject; see [URL rewrite](rewrite.md#url-rewrite).

`[Header Rewrite]` lines rewrite request and response headers; see [Header rewrite](rewrite.md#header-rewrite).

`[Body Rewrite]` lines rewrite request and response bodies; see [Body rewrite](rewrite.md#body-rewrite).

`[Map Local]` lines return fixed data when a URL matches; see [Map Local](rewrite.md#map-local).

## <span class="concord-new-title">HTTPS decryption</span> {#mitm}

- `hostname`
- `hostname-disabled`
- `h2`
- `skip-server-cert-verify`
- `client-source-address`

`[MITM]` contains the keys above.

See [HTTPS decryption](mitm.md#mitm).

## <span class="concord-new-title">Scripts</span> {#script}

- `http-request`
- `http-response`
- `cron`
- `event`
- `generic`
- `rule`
- `dns`

`[Script]` contains script lines of the types above.

See [Scripts](script.md#script).
