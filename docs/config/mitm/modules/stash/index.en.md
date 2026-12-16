---
description: "Concord MITM Stash overrides (.stoverride): top-level keys, arguments, http, cron, rules, dns and hosts."
---

# <span class="concord-new-title">Stash overrides</span> <span class="concord-new-badge">✦ New in Concord</span> {#stash}

One YAML document may carry all the top-level keys below, with `arguments` values chosen when the override is enabled:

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

A file without section-header lines takes effect as a Stash override when its top level contains one of `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts`.

## <span class="concord-new-field">`arguments` / `http` / `cron` / `rule-providers` / `script-providers` / `dns` / `hosts` / `rules`</span> {#top-level}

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
```

`rules` is a list; every key defaults to empty.

- [Override parameters](arguments.md): `arguments` declarations, YAML anchors and merge keys
- HTTP engine: `http` holds hosts, rewrites, mock and scripts, see [mitm](mitm.md), [force-http-engine](force-http-engine.md), [url-rewrite](url-rewrite.md), [header-rewrite](header-rewrite.md), [body-rewrite](body-rewrite.md), [mock](mock.md), [script](script.md)
- [Scheduled tasks](cron.md): `cron` scheduled scripts
- [Script management](script-providers.md): [`script-providers`](script-providers.md#script-providers) script sources
- [Rules](rules.md): `rules` rule lines
- [Rule sets](rule-providers.md): [`rule-providers`](rule-providers.md#rule-providers) rule-set declarations
- [DNS service](dns.md): `dns` DNS lists
- [Hosts](hosts.md): [`hosts`](hosts.md#hosts) domain resolution
