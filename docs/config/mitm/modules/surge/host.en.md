# <span class="concord-new-title">Local DNS mapping</span> <span class="concord-new-badge">✦ New in Concord</span> {#host}

Each line is `domain = target`; the domain may carry `*` wildcards.

Omitting this section leaves the configuration's `hosts` and `dns.nameserver-policy` unchanged.

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

### <span class="concord-new-title">Landing places</span>

- IP, alias, and `script:` targets: the configuration's `hosts`
- `server:` targets: the configuration's `dns.nameserver-policy`

### <span class="concord-new-title">Same domain on multiple lines in one landing place</span>

Within one landing place, for the same domain on multiple lines the final entry is the later line's.

### <span class="concord-new-title">Same domain as the configuration</span>

Where the configuration has the same domain, the final entry is the module's.

### <span class="concord-new-title">The two landing places</span>

The two landing places hold their own entries for a domain and do not overwrite each other.

## <span class="concord-new-title">`api.example.com = 1.2.3.4`</span> {#ip-target}

```text
[Host]
api.example.com = 1.2.3.4, 5.6.7.8
```

The target is one or more IPs, comma-separated.

They become that domain's entry value in the configuration's `hosts` in written order.

### <span class="concord-new-title">Wildcard domain</span>

```text
[Host]
*.cdn.example.com = 1.2.3.4
```

The domain may carry `*` wildcards, as in `*.cdn.example.com`.

### <span class="concord-new-title">Later line for the same domain</span>

When a later line for the same domain writes an IP or alias target, the final entry is the later line's target.

## <span class="concord-new-title">`api.example.com = alias.example.com`</span> {#alias-target}

```text
[Host]
api.example.com = alias.example.com, 1.2.3.4
```

The target is an alias domain, which may be mixed with IPs on one line, comma-separated.

Mixed, they become that domain's entry value in the configuration's `hosts` in written order.

### <span class="concord-new-title">Landing place and multiple lines</span>

Alias and IP targets share the `hosts` landing place.

For the same domain on multiple lines, the final entry is the later line's.

## <span class="concord-new-title">`api.example.com = server:223.5.5.5`</span> {#server}

```text
[Host]
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

The target starts with `server:` followed by a single DNS server.

Its forms are the server forms of [`[General]`](general.md#dns-server): an IP, `system`, or a URL of one of those schemes.

### <span class="concord-new-title">Landing place</span>

The entry lands in the configuration's `dns.nameserver-policy`, mapping the domain to that one server.

### <span class="concord-new-title">Same domain on multiple lines</span>

For the same domain on multiple `server:` lines, the final entry is the later line's server.

An IP, alias, or `script:` line for the same domain holds a separate entry in `hosts` and does not overwrite this one.

## <span class="concord-new-title">`api.example.com = script:resolve`</span> {#script-target}

```text
[Host]
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

The target starts with `script:` followed by the name of a [`dns` script](script.md#dns).

### <span class="concord-new-title">Landing place</span>

The entry lands in the configuration's `hosts`, and that domain is resolved by the `dns` script of that name.

### <span class="concord-new-title">Where the script is declared</span>

The script may be declared in this module's `[Script]` section.

It may also be a `dns` script the configuration itself declares.

### <span class="concord-new-title">Same domain on multiple lines</span>

For the same domain on multiple lines, the final entry is the later line's target.

It shares the `hosts` landing place with IP and alias targets.
