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

Distributes connections among the members of the group, skipping members that fail the health check. When all members are unavailable, the first member is used.

## Common Fields

See [Common Fields](./index.md).

## strategy

The load balancing strategy. The default is `consistent-hashing`. Any other value makes configuration loading fail. Available values:

* `round-robin`: assigns requests to different members of the group in turn.
* `consistent-hashing`: requests to the same destination address are assigned to the same member. The mapping stays stable while the member set is unchanged.
* `sticky-sessions`: requests from the same source address to the same destination address are assigned to the same member; the mapping cache expires after 10 minutes.

!!! note
    When the destination address is a domain name, distribution is based on its registrable domain; for example, `a.b.example.com` uses `example.com`. When the destination is an IP address, the IP address is used.

## hash-key

How the key for the hashing strategy is obtained. It only takes effect when `strategy` is `consistent-hashing` or `sticky-sessions`. Available values:

* `in-user`: uses the username from inbound authentication as the key, the same field read by the [`IN-USER`](../rules/index.md#in-user) rule. It does not change with the destination address, so connections from the same user across multiple domains do not switch members or exit IP addresses midway. Unauthenticated requests fall back to the strategy's original key.
* When omitted, the key is taken from the destination address (`consistent-hashing`) or the source address plus the destination address (`sticky-sessions`). Any other value makes configuration loading fail.

!!! warning ""
    `round-robin` does not hash; configuring it together with `hash-key` makes configuration loading fail.

!!! note ""
    This option only changes which value is hashed, not how a member is chosen after hashing. The `consistent-hashing` mapping is permanent, while the `sticky-sessions` cache expires after 10 minutes.
