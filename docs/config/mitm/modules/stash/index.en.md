---
description: "Concord MITM Stash overrides (.stoverride): top-level keys and descriptions of arguments, http, cron, rules, dns and hosts."
---

# Stash overrides {#stash}

A Stash override file is a YAML document that may combine several top-level keys. Undeclared keys do not override the target configuration; `arguments` declares the fillable parameters of the current override and generates the parameter form, and the body may reference these parameters through `${args.*}`:

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

For a file without section lines of the form `[section]`, as soon as any of the keys `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, or `hosts` appears at the YAML top level, it is parsed as a Stash override. `tiles` is only for the application UI and is ignored by the module.

## Top-level keys {#top-level}

```yaml
arguments:
http:
cron:
rule-providers:
script-providers:
dns:
hosts:
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
tiles: [] # only for the application UI; the module ignores it
```

`rules` takes list form; keys that are not written do not override existing configuration.

- [Override parameters](arguments.md): `arguments` parameter declarations, YAML anchors and merge keys
- HTTP engine: `http` covers MITM hosts, URL/header/body rewriting, mock, and scripts; see [mitm](mitm.md), [force-http-engine](force-http-engine.md), [url-rewrite](url-rewrite.md), [header-rewrite](header-rewrite.md), [body-rewrite](body-rewrite.md), [mock](mock.md), [script](script.md)
- [Scheduled tasks](cron.md): `cron` scheduled scripts
- [Managed scripts](script-providers.md): [`script-providers`](script-providers.md#script-providers) script sources
- [Rules](rules.md): `rules` rule lines
- [Rule sets](rule-providers.md): [`rule-providers`](rule-providers.md#rule-providers) rule-set declarations
- [DNS service](dns.md): `dns` DNS lists
- [Hosts](hosts.md): [`hosts`](hosts.md#hosts) domain resolution
