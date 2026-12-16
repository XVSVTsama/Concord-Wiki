# <span class="concord-new-title">Local DNS mapping</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#host}

```text
[Host]
api.example.com = 1.2.3.4
*.cdn.example.com = server:https://dns.example.com/dns-query
```

IP, alias and `script:` targets go into the configuration `hosts` and `server:` targets into the configuration `dns.nameserver-policy`, the two destinations each holding their own entry for a domain without overwriting each other; within one destination repeated lines for a domain leave the later line's entry, against the configuration the module entry wins, and omitting this section leaves both lists unchanged.

## <span class="concord-new-title">`api.example.com = 1.2.3.4`</span> {#ip-target}

```text
api.example.com = 1.2.3.4, 5.6.7.8
*.cdn.example.com = 1.2.3.4
```

The target is one or more IPs, becoming in written order the entry value for that domain in the configuration `hosts`.

## <span class="concord-new-title">`api.example.com = alias.example.com`</span> {#alias-target}

```text
api.example.com = alias.example.com, 1.2.3.4
```

The target is an alias domain, which may be mixed with IPs on one line, becoming in written order the entry value for that domain in the configuration `hosts`.

## <span class="concord-new-title">`api.example.com = server:223.5.5.5`</span> {#server}

```text
*.cdn.example.com = server:https://dns.example.com/dns-query
api.example.com = server:223.5.5.5
```

The target is a single DNS server (written as the server items of [`[General]`](general.md#dns-server), including IPs, `system` and scheme URLs), the entry going into the configuration `dns.nameserver-policy` with that domain mapped to this one server.

## <span class="concord-new-title">`api.example.com = script:resolve`</span> {#script-target}

```text
api.example.com = script:resolve
[Script]
resolve = type=dns,script-path=https://cdn.test/resolve.js
```

The target is the name of a [`dns` script](script.md#dns), the entry going into the configuration `hosts` with that domain answered by the `dns` script of the same name; the script may be declared in this module's `[Script]` section or be a `dns` script declared by the configuration itself.
