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

Distributes connections among the members of the group, checking health as the `strategy` selects a member.

## Common Fields

See [Common Fields](./index.md).

## strategy

The load balancing strategy. The default is `consistent-hashing`. Available values:

* `round-robin`: assigns requests to different members of the group in turn.
* `consistent-hashing`: requests to the same destination address are assigned to the same member; when that member fails the health check, another is chosen instead (re-hashing with a shifted key at most 5 times, then taking the first available member), so the mapping changes with member health and returns to the original member on recovery.
* `sticky-sessions`: requests from the same source address to the same destination address are assigned to the same member; the mapping cache expires after 10 minutes. With no cache entry, or when the cached member is unavailable, candidates are sampled at random and at most 4 are checked (repeats possible); if none is available, the first member is used and cached, even when other members are available.

!!! note
    When the destination address is a domain name, distribution is based on its registrable domain; for example, `a.b.example.com` uses `example.com`. When the destination is an IP address, the IP address is used.

## hash-key

How the key for the hashing strategy is obtained. It may only be set when `strategy` is `consistent-hashing` or `sticky-sessions`; setting it together with `round-robin` is an error. Available values:

* `in-user`: uses the username from inbound authentication as the key, the same field read by the [`IN-USER`](../rules/inbound-process.md#in-user) rule. It does not change with the destination address, so connections from the same user across multiple domains do not switch members or exit IP addresses midway. Unauthenticated requests fall back to the strategy's original key.
* When omitted, the key is taken from the destination address (`consistent-hashing`) or the source address plus the destination address (`sticky-sessions`).

!!! note ""
    This option only changes which value is hashed, not how a member is chosen after hashing. The `consistent-hashing` mapping changes with member health, while the `sticky-sessions` cache expires after 10 minutes.
