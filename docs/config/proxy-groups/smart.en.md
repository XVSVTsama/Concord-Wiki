# Smart {#smart}

```{.yaml linenums="1"}
proxy-groups:
- name: "Auto"
  type: smart
  proxies:
  - East
  - West
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  tolerance: 20
  policy-priority: '^East$:1.5'
```

Selects a route by scoring members on health-check latency and recent real connection performance; a lower score means higher priority.

The group score uses the median of probe latencies as its base and adds a failure penalty that decays according to `interval`; members whose consecutive failures reach `max-failed-times` are temporarily ejected. A manually selected member is likewise pinned until the selection is cancelled or the member is ejected.

`now` in dashboards indicates the member preferentially selected for new sites.

## Common Fields

See [Common Fields](./index.md) for the other common options.

## tolerance

The tolerance for switching members, in milliseconds. The default is `0` and the maximum is `65535`; values above that are treated as `65535`.

When the current member's score does not exceed the best score plus the tolerance, the selection stays unchanged, avoiding frequent switching among members with close scores.

## policy-priority

Overrides the default priority by member name. The configuration consists of several `pattern:factor` pairs separated by semicolons `;`, for example `'^East$:1.5; (?i)jp:0.5'`. Each pair is split at the last unescaped colon; invalid pairs are skipped and a notice is recorded.

### pattern

`pattern` is used to match member names. If it compiles as a regular expression, it is treated as one; otherwise it is matched as an ordinary substring. If a name contains `:`, write it as `\:` in `pattern`; this escaping layer is removed during parsing.

Rules are tried in order, and the first match takes effect; when none matches, the factor is `1`.

### factor

`factor` must be a positive number. Scoring first divides the member's latency by this factor: a factor greater than `1` lowers that member's score and gives it higher priority; a factor less than `1` raises the score and places it further back.