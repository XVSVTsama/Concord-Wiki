# <span class="concord-new-title">Hosts</span> <span class="concord-new-badge">✦ New in Concord</span> {#hosts-page}

## <span class="concord-new-title">`hosts`</span> {#hosts-key}

```yaml
hosts:
  api.example.com: 203.0.113.10
```

`hosts` is a top-level key beside `dns`, see [`hosts`](#hosts).

## <span class="concord-new-field">hosts</span> {#hosts}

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

Type: mapping, domains (wildcards such as `*` allowed) to a target or target list. Omitted: the profile's `hosts` is unchanged.

### <span class="concord-new-title">`api.example.com: 203.0.113.10`</span> {#hosts-ip}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

The domain resolves to these targets, in the profile's `hosts`.

#### <span class="concord-new-title">IP, alias domain and list</span> {#hosts-target-forms}

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

The value is an IP, an alias domain, or a list of them. List order is target order.

### <span class="concord-new-title">`internal.example.com: server:1.1.1.1`</span> {#hosts-server}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

The domain's `nameserver-policy`; server forms as in `dns`.

### <span class="concord-new-title">`internal.example.com: script:clean`</span> {#hosts-script}

```yaml
hosts:
  internal.example.com: script:clean
```

Resolved by that `dns` script; the script name follows `script:`.

### <span class="concord-new-title">List order</span> {#hosts-list-order}

```yaml
hosts:
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
```

With a list value, list order is target order.

### <span class="concord-new-title">`server:` / `script:` prefixes</span> {#hosts-prefix-forms}

```yaml
hosts:
  internal.example.com: server:1.1.1.1
```

`server:` and `script:` are prefixes on a single value, not mixed into a target list.
