# <span class="concord-new-title">dns</span> <span class="concord-new-badge">✦ New in Concord</span> {#dns}

`dns` contains DNS servers, the fake-ip filter, and the server
for particular domains:

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

| Name | Type | Default | Notes |
|---|---|---|---|
| `nameserver` | Server list or single value | Empty | DNS servers |
| `default-nameserver` | Server list or single value | Empty | Default DNS servers |
| `fake-ip-filter` | List or single value | Empty | The fake-ip filter list |
| `nameserver-policy` | Mapping | Empty | Domains to a server or server list |

Server forms are as in Surge's `[General]`: an IP (with optional
port, IPv6 in brackets), `system` / `syslib`, or a URL with
scheme `udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`,
`dhcp` or `rcode`.

The final order of the three list keys (`nameserver`,
`default-nameserver` and `fake-ip-filter`) is: by default this
list first and the profile's corresponding list after it; with
a `#!append` marker in a comment on the key's line, the
profile's list first and this list after it; with `#!replace`,
only this list remains. In the example above, `nameserver`
goes after the profile's `nameserver`.

## hosts {#hosts}

`hosts` maps domains to resolution targets, with one target or
a list of targets as the value:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

| Value | Notes |
|---|---|
| An IP or alias domain, or a list of them | The domain resolves to these targets |
| `server:<DNS server>` | The domain's `nameserver-policy`; server forms as in `dns` |
| `script:<script name>` | Resolved by that `dns` script |
