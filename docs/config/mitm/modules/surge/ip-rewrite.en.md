# IP Rewrite {#ip-rewrite}

Every line of `[IP Rewrite]` ultimately becomes an ordinary module rule: it chooses `IP-CIDR` or `IP-CIDR6` according to the address family, the `reject` action corresponds to `REJECT`, `drop` corresponds to `REJECT-DROP`, and `no-resolve` is attached automatically. The converted rules sit alongside other module rules before the configuration rules and match in written order; they are merely part of the ordinary rule set, being neither an independent IP-layer pre-hook nor a way to distinguish VIF traffic from proxy-server traffic.

```text
[IP Rewrite]
203.0.113.0/24 = reject
2001:db8::/32 = drop
```

If an address does not specify a prefix length, it is completed to the full bit length as a single host address; the `reflect` action is unsupported and its line is ignored.

## `reject` {#reject}

This action generates a rule whose policy is `REJECT`.

## `drop` {#drop}

This action generates a rule whose policy is `REJECT-DROP`.