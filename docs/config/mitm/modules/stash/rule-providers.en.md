# Rule sets {#rule-providers}

Rule sets reference large numbers of rules in bulk and support updates from a remote source. `rule-providers` declares rule sets keyed by name, which are then referenced in `rules` through `RULE-SET`:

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

## behavior {#behavior}

```yaml
    behavior: domain
```

Values: `domain`, `ipcidr`, or `classical`, required. It specifies the shape of the rule-set content and determines how each [`payload`](#payload) item and each remote item is read; it is independent of [`format`](#format), which describes the file format.

Each `classical` item is a rule without a policy, written like a line in `rules` but with the policy column omitted; the outbound after a match is decided by the `RULE-SET` line that references this rule set.

## format {#format}

```yaml
    format: mrs
```

Values: `yaml`, `text`, or `mrs`; when omitted it is `yaml`. Remote content is read according to `format`, while inline content is not parsed as a file format and is interpreted directly according to `behavior`; however, the declaration itself must still satisfy the value restriction above, and `mrs` cannot be used with `behavior: classical`.

## type {#type}

```yaml
    type: inline
```

Values: `inline` or `http`; when omitted it is `http`. `inline` content is written in the same item's `payload`, and `http` content is given by the same item's `url`; an invalid `type`, as well as a declaration missing the required `url` or `payload`, causes the rule set to be ignored.

## payload {#payload}

```yaml
    payload:
      - ads.example.com
      - tracker.example.net
```

Type: list. With `type: inline`, the rule-set content is required and each item is written in the shape given by `behavior`; a missing `payload` causes the entire rule set to be ignored, but an empty list is accepted.

## url {#url}

```yaml
    url: https://cdn.test/remote.mrs
```

Type: string. The content is read according to this item's `format` and interpreted according to `behavior`, with the update interval specified by the same item's [`interval`](#interval). `url` is required when `type` is `http` or omitted; without it the rule set is ignored. `type: inline` does not use `url`.

## interval {#interval}

```yaml
    interval: 86400
```

Type: integer, in seconds. It is meaningful only for remote rule sets; when omitted, the host's default update interval is used, and `0` means no automatic updates.
