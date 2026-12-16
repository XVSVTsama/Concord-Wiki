# <span class="concord-new-title">Rule sets</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#rule-providers}

`rule-providers` declares rule sets by name for [`rules`](rules.md#rules) to reference, with contents written inline or given by URL:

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

## <span class="concord-new-field">behavior</span> {#behavior}

```yaml
    behavior: domain
```

Values: `domain`, `ipcidr`, `classical`, required; it declares the contents' form, deciding how each [`payload`](#payload) item and remote item is read, beside [`format`](#format), which governs the file format.

Each `classical` item is a policy-less rule written like a `rules` line without its policy, the outbound on a match being decided by the referencing `RULE-SET` line's policy.

## <span class="concord-new-field">format</span> {#format}

```yaml
    format: mrs
```

Values: `yaml`, `text`, `mrs`, omitted meaning `yaml`; it applies equally to remote contents from `url` and inline contents, and with `behavior: classical` the format is `yaml` or `text`.

## <span class="concord-new-field">type</span> {#type}

```yaml
    type: inline
```

Values: `inline`, `http`, omitted meaning `http`; `inline` contents are written in the item's `payload`, `http` contents given by its `url`.

## <span class="concord-new-field">payload</span> {#payload}

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

Type: list; the rule-set contents under `type: inline`, each item in the `behavior` form, omitted meaning the set has no inline contents.

## <span class="concord-new-field">url</span> {#url}

```yaml
    url: https://cdn.test/remote.mrs
```

Type: string; contents are read per `format` and interpreted per `behavior`, the update interval given by the item's [`interval`](#interval), required under `type: http` or omitted `type`, and omitted meaning the set has no remote contents.

## <span class="concord-new-field">interval</span> {#interval}

```yaml
    interval: 86400
```

Type: integer (seconds), acting only on remote contents; omitted, the update interval is the host default, and `0` means no updates.
