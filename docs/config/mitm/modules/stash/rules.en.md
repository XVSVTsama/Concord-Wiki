# <span class="concord-new-title">rules</span> <span class="concord-new-badge">✦ New in Concord</span> {#rules}

Each `rules` entry is one rule line, with syntax as in Surge's
`[Rule]`. A rule set declared in `rule-providers` is referenced
as `RULE-SET,<name>,<policy>`:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

## rule-providers {#rule-providers}

`rule-providers` declares rule sets by name, for
[`rules`](#rules) to reference. A rule set's contents are
written inline or given by a URL:

```yaml
rule-providers:
  extra:
    behavior: domain
    type: inline
    payload:
      - ads.example.com
      - tracker.example.net
  remote:
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
    interval: 86400
```

| Name | Values | Default | Notes |
|---|---|---|---|
| `behavior` | `domain` / `ipcidr` / `classical` | Required | The shape of the contents |
| `format` | `yaml` / `text` / `mrs` | `yaml` | The content format |
| `type` | `inline` / `http` | `http` | The source |
| `payload` | List | — | The contents with `type: inline`; see below |
| `url` | String | — | Required with `type: http` or `type` omitted |
| `interval` | Integer (seconds) | — | The update interval |

With `type: inline`, each `payload` entry is, by `behavior`:

| `behavior` | Each entry |
|---|---|
| `domain` | One domain |
| `ipcidr` | One CIDR |
| `classical` | One policy-less rule |
