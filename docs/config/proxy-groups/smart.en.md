# <span class="concord-new-title">Smart</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#smart}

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

Automatically selects a member based on health check latency and recent real connection performance. Each member has a score, and a lower score means higher priority.

The `now` shown in dashboards is the preferred member for new sites.

## Common Fields

See [Common Fields](./index.md).

## <span class="concord-new-field">tolerance</span>

The tolerance for switching nodes, in milliseconds. The default is `0` and the maximum is `65535`; values above that are treated as `65535`.

While the current member's score is within the best score plus the tolerance, no switch occurs. This avoids frequent hopping between members with similar performance.

## <span class="concord-new-field">policy-priority</span>

Adjusts priority by member name. It consists of `pattern:factor` pairs separated by `;`, for example `'^East$:1.5; (?i)jp:0.5'`.

* `pattern` is matched against the member name: as a regular expression if it compiles as one, otherwise as a substring. If the name contains `:`, write it as `\:` in `pattern`.
* Members are matched against the rules in order, and the first matching rule takes effect; when no rule matches, the factor is `1`.
* `factor` is a positive number; the member's latency is divided by `factor` before scoring. A `factor` greater than `1` gives the member higher priority, and a `factor` below `1` gives it lower priority.
* Malformed pairs (missing `:`, a `factor` that is not a positive number, and so on) are skipped, and the remaining pairs take effect as usual.
