# <span class="concord-new-title">[General]</span> aliases and differences <span class="concord-new-badge">✦ New in Concord</span> {#general-aliases}

The keys in `[General]` are as in Surge, with the aliases below; each
alias has the same meaning as the key it points to:

| Alias | Same as |
|---|---|
| `doh-server`, `doh3-server`, `doq-server` | `encrypted-dns-server` |
| `bypass-tun` | `tun-excluded-routes` |
| `include-tun` | `tun-included-routes` |
| `real-ip` | `always-real-ip` |

The differences from Surge are:

- A list without an `%INSERT%`/`%APPEND%` marker sits after the
  corresponding configuration list.
- When `dns-server` and encrypted DNS are both given, both are in
  `dns.nameserver`.
- `h3://…` is the form for an HTTP/3 DoH server.
