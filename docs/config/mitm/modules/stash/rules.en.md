# <span class="concord-new-title">Rules and rule sets</span> <span class="concord-new-badge">✦ New in Concord</span> {#rules}

## <span class="concord-new-title">Rule-line form</span> {#rule-line-form}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

Each `rules` entry is one rule line, with syntax as in Surge's `[Rule]`. The form is `type,payload,policy[,options…]`.

## <span class="concord-new-title">Position and order</span> {#rules-position-order}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

The rules are placed before the profile's own rules and matched in list order.

## <span class="concord-new-title">`RULE-SET,<name>,<policy>`</span> {#rule-set-reference}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

A rule set declared in `rule-providers` is referenced in this form:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

Type: list, each entry one rule string. Omitted: no rules join.

Any other policy name is an outbound in the profile.

## <span class="concord-new-title">DIRECT</span> {#direct}

```yaml
rules:
  - DOMAIN-SUFFIX,example.com,DIRECT
```

`DIRECT` is a direct connection.

## <span class="concord-new-title">REJECT</span> {#reject}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`REJECT` and its kin are rejections.

## <span class="concord-new-title">RULE-SET</span> {#rule-set}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

The `RULE-SET` payload is the name of a rule set declared in [`rule-providers`](#rule-providers).

### <span class="concord-new-title">Policy</span> {#rule-set-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

Its policy decides the outbound for connections matching that set.

## <span class="concord-new-field">rule-providers</span> {#rule-providers}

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

### <span class="concord-new-field">behavior</span> {#behavior}

Values: `domain`, `ipcidr`, `classical`; required.

```yaml
    behavior: domain
```

`behavior` declares the shape of the rule set's contents, inside each rule-set declaration, and decides how each entry of [`payload`](#payload) and of the remote contents is read.

#### <span class="concord-new-title">Division with `format`</span> {#behavior-vs-format}

```yaml
    behavior: domain
    format: mrs
```

It sits beside [`format`](#format): `behavior` is the content shape, `format` the file format.

#### <span class="concord-new-title">domain</span> {#behavior-domain}

```yaml
    behavior: domain
    type: inline
    payload:
      - ads.example.com
```

Each entry is one domain.

#### <span class="concord-new-title">ipcidr</span> {#behavior-ipcidr}

```yaml
    behavior: ipcidr
    type: inline
    payload:
      - 203.0.113.0/24
```

Each entry is one CIDR.

#### <span class="concord-new-title">classical</span> {#behavior-classical}

```yaml
    behavior: classical
    type: inline
    payload:
      - DOMAIN,x.test
```

Each entry is one policy-less rule, written as a `rules` line without a policy.

##### <span class="concord-new-title">Policy of the referencing line</span> {#behavior-classical-policy}

```yaml
rules:
  - RULE-SET,extra,DIRECT
```

The outbound for a match is decided by the policy of the referencing `RULE-SET` line.

### <span class="concord-new-field">format</span> {#format}

Values: `yaml`, `text`, `mrs`. Omitted: `yaml`.

```yaml
    format: mrs
```

`format` is the format of the rule set's contents.

#### <span class="concord-new-title">Remote and inline</span> {#format-remote-inline}

```yaml
    format: mrs
    url: https://cdn.test/remote.mrs
```

It applies to the remote contents from `url` and the inline contents alike.

#### <span class="concord-new-title">yaml</span> {#format-yaml}

```yaml
    format: yaml
```

The content format is `yaml`. With `behavior: classical` the format is `yaml` or `text`.

#### <span class="concord-new-title">text</span> {#format-text}

```yaml
    format: text
```

The content format is `text`. With `behavior: classical` the format is `yaml` or `text`.

#### <span class="concord-new-title">mrs</span> {#format-mrs}

```yaml
    format: mrs
```

The content format is `mrs`.

### <span class="concord-new-field">type</span> {#type}

Values: `inline`, `http`. Omitted: `http`.

```yaml
    type: inline
```

`type` decides where the contents come from.

#### <span class="concord-new-title">inline</span> {#type-inline}

```yaml
    type: inline
    payload:
      - ads.example.com
```

The contents are written in the same entry's `payload`.

#### <span class="concord-new-title">http</span> {#type-http}

```yaml
    type: http
    url: https://cdn.test/remote.mrs
```

The contents are given by the same entry's `url`; omitting `type` is the same as `http`.

### <span class="concord-new-field">payload</span> {#payload}

Type: list. Omitted: a `type: inline` rule set has no inline contents.

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

`payload` is the rule set's contents with `type: inline`; the shape of each entry by `behavior` is in the sections under [`behavior`](#behavior).

### <span class="concord-new-field">url</span> {#url}

Type: string. Omitted: a rule set with `type: http` or `type` omitted has no remote contents.

```yaml
    url: https://cdn.test/remote.mrs
```

`url` is the remote rule set's address, beside `behavior` and `format`.

#### <span class="concord-new-title">How contents are read</span> {#rule-provider-url-reading}

```yaml
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
```

The contents are read by `format` and interpreted by `behavior`.

#### <span class="concord-new-title">`interval`</span> {#rule-provider-url-interval}

```yaml
    url: https://cdn.test/remote.mrs
    interval: 86400
```

The update interval is the same entry's [`interval`](#interval). Required with `type: http` or `type` omitted.

### <span class="concord-new-field">interval</span> {#interval}

Type: integer (seconds). Omitted: the host's default update interval; `0` means no updates.

```yaml
    interval: 86400
```

`interval` is the update interval of a `url` rule set, in the same declaration.

#### <span class="concord-new-title">What it acts on</span> {#interval-target}

```yaml
    url: https://cdn.test/remote.mrs
    interval: 86400
```

It acts on the remote contents only.