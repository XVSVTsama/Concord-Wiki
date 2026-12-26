# Load-balance

```{.yaml linenums="1"}
proxy-groups:
- name: "load-balance"
  type: load-balance
  proxies:
  - ss1
  - ss2
  - vmess1
  url: 'https://www.gstatic.com/generate_204'
  interval: 300
  # lazy: true
  # strategy: consistent-hashing
  # hash-key: in-user
```

Distributes connections among the members of the group. Before selecting a member, the health of candidates is checked according to `strategy`.

## Common Fields

See [Common Fields](./index.md) for the other common options.

## strategy

The distribution strategy. The default is `consistent-hashing`. The following values are supported:

* `round-robin`: cycles through available members in order, starting from the position after the last selected member and skipping members that fail health checks; if no member is available, member 1 is used.
* `consistent-hashing`: requests with the same key go to a fixed member. When the member corresponding to a target is unhealthy, the key is incremented and the mapping recalculated, up to 5 attempts; if there is still no available result, the first available member is taken, and if none is available, member 1 is used. Changes in member health change the mapping, but after recovery the original member is used again.
* `sticky-sessions`: uses the source IP and destination address as the key; connections from the same source IP to the same destination use the member in the cache. A cache entry expires 10 minutes after it is written, and a hit does not extend its lifetime. When there is no cache entry, or the cached member is unhealthy, candidates are sampled at random and checked, at most 4 candidates (candidates may repeat). If none of these candidates is healthy, member 1 of the group is used and written to the cache instead, even if other members are available.

!!! note
    The distribution basis is not the full hostname: when the destination is a domain, its registrable domain is used (for example, `a.b.example.com` uses `example.com`); when the destination is an IP, that IP is used directly. The port does not participate in the key calculation.

## hash-key

The field used by hashing strategies to compute the key. It can be set when `strategy` is `consistent-hashing` or `sticky-sessions`; appearing together with `round-robin` causes loading to fail. Currently the only supported value is:

* `in-user`: uses the username from inbound authentication as the key, the same field read by the [`IN-USER`](../rules/index.md#in-user) rule. This way the same user accessing different domains does not switch members or exit IPs midway. Connections without a username still use the original key of the strategy.
* When omitted, `consistent-hashing` uses the destination address as the key, and `sticky-sessions` uses the source address plus the destination address.

!!! note ""
    This field only affects the hash input and does not change the member selection rules: `consistent-hashing` still adjusts the mapping according to health, and `sticky-sessions` still caches for 10 minutes.