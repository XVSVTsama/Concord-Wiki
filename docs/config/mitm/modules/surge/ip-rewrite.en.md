# <span class="concord-new-title">IP Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#ip-rewrite-page}

## <span class="concord-new-title">`[IP Rewrite]`</span> {#ip-rewrite}

```text
[IP Rewrite]
10.0.0.0/8 = reject
192.168.1.10 = drop
```

The prefix length may be omitted, and a single address counts as a host route.

### <span class="concord-new-title">Position</span>

The lines go before the configuration's own rules, together with the `[Rule]` lines as module rules.

### <span class="concord-new-title">Case of actions</span>

Actions are case-insensitive.

### <span class="concord-new-title">Omitted</span>

Omitting this section means no such rules.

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

Silently dropped, corresponding to the `REJECT-DROP` policy.
