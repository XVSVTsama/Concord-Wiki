# <span class="concord-new-title">Hosts</span> <span class="concord-new-badge">✦ Introduced in Concord</span> {#hosts-page}

`hosts` is a top-level key beside `dns`, mapping domains (`*` wildcards allowed) to resolution targets; omitted, the profile's `hosts` is unchanged:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

## <span class="concord-new-field">hosts</span> {#hosts}

A value is an IP, an alias domain, or a list of them in target order, landing in the profile's `hosts`.

### <span class="concord-new-title">`server:1.1.1.1`</span> {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

The domain's `nameserver-policy`, with server forms as in `dns`; `server:` goes in a single value, never mixed with a target list.

### <span class="concord-new-title">`script:clean`</span> {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

Resolved by that `dns` script, named after `script:`; likewise a single value only.
