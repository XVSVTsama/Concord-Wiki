---
description: "Concord's Surge module syntax and common section reference."
---

# Surge modules {#surge}

Surge modules write sections and keys in INI style; once loaded, their contents merge into the same-named sections of the configuration. Sections that depend on ordering, such as rules, rewrites and scripts, execute in the order they appear in the module file.

```text
#!name=Example
#!arguments=host:api.example.com
[General]
dns-server = system
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = *.example.com
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
```

## Module header {#module-header}

`#!name` is used to name the module. To declare substitutable parameters, write `#!arguments`, then insert values in the module body through `{{{name}}}`; if a parameter is not passed in, the default from its declaration is used.

## Supported sections {#sections}

| Section | Purpose |
| --- | --- |
| `[General]` | Global settings such as DNS, proxy bypass and virtual interfaces |
| `[Host]` | DNS mappings maintained locally |
| `[Rule]` | Traffic routing rules |
| `[Ruleset <name>]` | Rule sets defined within the section |
| `[IP Rewrite]` | Mapped to `IP-CIDR`/`IP-CIDR6` rules with `REJECT` or `REJECT-DROP` |
| `[URL Rewrite]` | Rewrite URLs, return redirects or reject requests |
| `[Header Rewrite]` | Rewrite HTTP request or response headers |
| `[Body Rewrite]` | Rewrite HTTP request or response bodies |
| `[Map Local]` | Return a locally simulated response directly |
| `[MITM]` | Provide HTTPS decryption |
| `[Script]` | Declare JavaScript scripts and their trigger methods |

Unrecognized sections are only recorded as unrecognized items for display; they do not enter the effective configuration and do not change behavior. In Surge modules, `#!tag` is not written to metadata; classification is provided by display fields such as `#!category`, and neither participates in matching. HTTP-related processing covers only traffic passing through the HTTP engine; to process HTTPS, decryption must first be enabled for that host in `[MITM]`.

## Directory {#directory}

- [Arguments](arguments.md#arguments)
- [General settings](general.md#general)
- [Local DNS mapping](host.md#host)
- [Rules](rule.md#rule)
- [Rule sets](ruleset.md#ruleset)
- [IP Rewrite](ip-rewrite.md#ip-rewrite)
- [URL Rewrite](url-rewrite.md#url-rewrite)
- [Header Rewrite](header-rewrite.md#header-rewrite)
- [Body Rewrite](body-rewrite.md#body-rewrite)
- [Map Local](map-local.md#map-local)
- [HTTPS decryption](mitm.md#mitm)
- [Scripts](script.md#script)