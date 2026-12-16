---
description: "Concord MITM Stash overrides (.stoverride): top-level keys, arguments, http, cron, rules, dns and hosts."
---

# <span class="concord-new-title">Stash overrides</span> <span class="concord-new-badge">✦ New in Concord</span> {#stash}

A Stash override is a YAML document. One YAML document can
contain hosts to decrypt, URL and header/body rewrites, scripts,
rules, DNS and hosts, and can contain `arguments` declarations;
argument values are chosen when the override is enabled.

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

The example contains a `select` argument `region` (with
`default` `HK`), the `mitm` host `*.example.com`, a
`url-rewrite` `reject`, the `clean` script attached to API
responses, and one `REJECT` rule. `clean` has
`require-body: true`, and the script itself is given by
`script-providers.clean.url`.

A file with no section-header lines whose top level contains
one of `http`, `script-providers`, `cron`, `rules`, `tiles`,
`dns`, `hosts` takes effect as a Stash override.

## <span class="concord-new-field">Top-level keys</span> {#top-level}

| Name | Type | Default | Notes |
|---|---|---|---|
| `arguments` | Mapping | Empty | Argument declarations; see [Override parameters](arguments.md#arguments) |
| `http` | Mapping | Empty | Hosts, rewrites, mocks and scripts; see [HTTP engine](http.md#http) |
| `cron` | Mapping | Empty | Scheduled scripts; see [Scheduled tasks and script management](cron.md#cron) |
| `rules` | List | Empty | Rule lines; see [Rules and rule sets](rules.md#rules) |
| `rule-providers` | Mapping | Empty | Rule-set declarations; see [Rules and rule sets](rules.md#rule-providers) |
| `script-providers` | Mapping | Empty | Script sources; see [Scheduled tasks and script management](cron.md#script-providers) |
| `dns` | Mapping | Empty | DNS lists; see [DNS service and hosts](dns.md#dns) |
| `hosts` | Mapping | Empty | Domain resolution; see [DNS service and hosts](dns.md#hosts) |

## <span class="concord-new-title">Override parameters</span> {#arguments}

`arguments` contains argument declarations, YAML anchors and
merge keys. [Override parameters](arguments.md)

## <span class="concord-new-title">HTTP engine</span> {#http}

`http` contains hosts, rewrites, mocks and scripts.
[HTTP engine](http.md)

## <span class="concord-new-title">Scheduled tasks and script management</span> {#cron}

`cron` contains scheduled scripts; `script-providers` contains
script sources. [Scheduled tasks and script management](cron.md)

## <span class="concord-new-title">Rules and rule sets</span> {#rules}

`rules` contains rule lines; `rule-providers` contains rule-set
declarations. [Rules and rule sets](rules.md)

## <span class="concord-new-title">DNS service and hosts</span> {#dns}

`dns` contains DNS lists; `hosts` contains domain resolution.
[DNS service and hosts](dns.md)
