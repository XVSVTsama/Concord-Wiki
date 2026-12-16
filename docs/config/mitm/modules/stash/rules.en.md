# <span class="concord-new-title">Rules and rule sets</span> <span class="concord-new-badge">✦ New in Concord</span> {#rules}

Each `rules` entry is one rule line, with syntax as in Surge's
`[Rule]`: the form is `type,payload,policy[,options…]`, placed
before the profile's own rules and matched in list order.
A rule set declared in `rule-providers` is referenced as
`RULE-SET,<name>,<policy>`:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Type: list, each entry one rule string. Omitted: no rules join.

The policy `DIRECT` is a direct connection, `REJECT` and its
kin are rejections, and any other name is an outbound in the
profile. The `RULE-SET` payload is the name of a rule set
declared in [`rule-providers`](#rule-providers), and its
policy decides the outbound for connections matching that set.

## <span class="concord-new-field">Rule set providers (rule-providers)</span> {#rule-providers}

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

### <span class="concord-new-field">Content form (behavior)</span> {#behavior}

Values: `domain`, `ipcidr`, `classical`; required.

```yaml
    behavior: domain
```

`behavior` declares the shape of the rule set's contents,
inside each rule-set declaration, and decides how each entry
of [`payload`](#payload) and of the remote contents is read:
`domain` entries are domains, `ipcidr` entries CIDRs, and
`classical` entries policy-less rule lines. It sits beside
[`format`](#format): `behavior` is the content shape,
`format` the file format.

### <span class="concord-new-field">Content format (format)</span> {#format}

Values: `yaml`, `text`, `mrs`. Omitted: `yaml`.

```yaml
    format: mrs
```

`format` is the format of the rule set's contents, for the
remote contents from `url` and the inline contents alike.
With `behavior: classical` the format is `yaml` or `text`.

### <span class="concord-new-field">Source type (type)</span> {#type}

Values: `inline`, `http`. Omitted: `http`.

```yaml
    type: inline
```

`type` decides where the contents come from: with `inline`
they are written in the same entry's `payload`; with `http`
(including omitted) they are given by the same entry's `url`.

### <span class="concord-new-field">Inline content (payload)</span> {#payload}

Type: list. Omitted: a `type: inline` rule set has no inline contents.

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

`payload` is the rule set's contents with `type: inline`;
each entry is, by `behavior`:

| `behavior` | Each entry |
|---|---|
| `domain` | One domain |
| `ipcidr` | One CIDR |
| `classical` | One policy-less rule |

A `classical` entry is written as a `rules` line without a
policy, as in `DOMAIN,x.test`; the outbound for a match is
decided by the policy of the referencing `RULE-SET` line.

### <span class="concord-new-field">Remote rule set URL (url)</span> {#url}

Type: string. Omitted: a rule set with `type: http` or `type` omitted has no remote contents.

```yaml
    url: https://cdn.test/remote.mrs
```

`url` is the remote rule set's address, beside `behavior`
and `format`: the contents are read by `format` and
interpreted by `behavior`. The update interval is the same
entry's [`interval`](#interval).

### <span class="concord-new-field">Update interval (interval)</span> {#interval}

Type: integer (seconds). Omitted: the host's default update interval; `0` means no updates.

```yaml
    interval: 86400
```

`interval` is the update interval of a `url` rule set, in the
same declaration; it acts on the remote contents only.
