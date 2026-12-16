# <span class="concord-new-title">Local DNS mapping (`[Host]`)</span> <span class="concord-new-badge">✦ New in Concord</span> {#host}

Each line is `domain = target`; the domain may carry `*`
wildcards. Omitting this section leaves the configuration's
`hosts` and `dns.nameserver-policy` unchanged.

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

IP, alias, and `script:` targets land in the configuration's
`hosts`; `server:` targets land in `dns.nameserver-policy`.
Within one landing place, for the same domain on multiple
lines the final entry is the later line's, and where the
configuration has the same domain the final entry is the
module's. The two landing places hold their own entries for
a domain and do not overwrite each other.

## <span class="concord-new-title">`domain = <IP>`</span> {#ip-target}

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
```

The target is one or more IPs, comma-separated, becoming
that domain's entry value in the configuration's `hosts` in
written order. The domain may carry `*` wildcards, as in
`*.cdn.example.com`. When a later line for the same domain
writes an IP or alias target, the final entry is the later
line's target.

## <span class="concord-new-title">`domain = <alias domain>`</span> {#alias-target}

```text
[Host]
api.example.com = alias.example.com, 1.2.3.4
```

The target is an alias domain, which may be mixed with IPs
on one line, comma-separated; mixed, they become that
domain's entry value in the configuration's `hosts` in
written order. Alias and IP targets share the `hosts`
landing place, so for the same domain on multiple lines the
final entry is the later line's.

## <span class="concord-new-title">`domain = server:<DNS server>`</span> {#server}

```text
[Host]
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

The target starts with `server:` followed by a single DNS
server, in the server forms of
[`[General]`](general.md#dns-server): an IP, `system`, or a
URL of one of those schemes. The entry lands in the
configuration's `dns.nameserver-policy`, mapping the domain
to that one server. For the same domain on multiple
`server:` lines the final entry is the later line's server;
an IP, alias, or `script:` line for the same domain holds a
separate entry in `hosts` and does not overwrite this one.

## <span class="concord-new-title">`domain = script:<script-name>`</span> {#script-target}

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

The target starts with `script:` followed by the name of a
[`dns` script](script.md#dns). The entry lands in the
configuration's `hosts`, and that domain is resolved by the
`dns` script of that name. The script may be declared in
this module's `[Script]` section or be a `dns` script the
configuration itself declares. For the same domain on
multiple lines the final entry is the later line's target,
sharing the `hosts` landing place with IP and alias targets.
