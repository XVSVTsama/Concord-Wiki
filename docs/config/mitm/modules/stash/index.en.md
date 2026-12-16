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
| `arguments` | Mapping | Empty | Argument declarations; see [`arguments`](arguments.md#arguments) |
| `http` | Mapping | Empty | Hosts, rewrites, mocks and scripts; see [`http`](http.md#http) |
| `cron` | Mapping | Empty | Scheduled scripts; see [`cron`](cron.md#cron) |
| `rules` | List | Empty | Rule lines; see [`rules`](rules.md#rules) |
| `rule-providers` | Mapping | Empty | Rule-set declarations; see [`rule-providers`](rules.md#rule-providers) |
| `script-providers` | Mapping | Empty | Script sources; see [`script-providers`](cron.md#script-providers) |
| `dns` | Mapping | Empty | DNS lists; see [`dns`](dns.md#dns) |
| `hosts` | Mapping | Empty | Domain resolution; see [`hosts`](dns.md#hosts) |

| Name | Contents | Link |
|---|---|---|
| `arguments` | Argument declarations, YAML anchors and merge keys | [`arguments`](arguments.md) |
| `http` | Hosts, rewrites, mocks and scripts | [`http`](http.md) |
| `cron` | Scheduled scripts and script sources | [`cron`](cron.md) |
| `rules` | Rule lines and rule-set declarations | [`rules`](rules.md) |
| `dns` | DNS lists and domain resolution | [`dns`](dns.md) |
