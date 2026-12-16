# <span class="concord-new-title">`[Host]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#host}

Each line is `domain = target`; the domain may carry `*` wildcards.

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

Target forms:

| Target form | Notes |
|---|---|
| `1.2.3.4`, `1.2.3.4, 5.6.7.8` | IPs, comma-separated |
| `alias.example.com` | Alias domain; may be mixed with IPs |
| `server:<DNS server>` | That domain's `nameserver-policy`; server forms as in `[General]` |
| `script:<script-name>` | Resolved by that `dns` script |

For the same domain, the final entry is the later line's; where the
configuration has the same domain, the final entry is the module's.
