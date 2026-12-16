# <span class="concord-new-title">IP Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#ip-rewrite-page}

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

The prefix length may be omitted, a single address counting as a host route, and the action is case-insensitive; lines come before the configuration's own rules as module rules together with `[Rule]` lines, and omitting this section means no such rules.

## <span class="concord-new-title">reject</span> {#ip-rewrite-reject}

```text
[IP Rewrite]
10.0.0.0/8 = reject
10.1.0.0/8 = REJECT
```

Reject, corresponding to the `REJECT` policy.

## <span class="concord-new-title">drop</span> {#ip-rewrite-drop}

```text
[IP Rewrite]
192.168.1.10 = drop
```

Silently drop, corresponding to the `REJECT-DROP` policy.
